import { describe, expect, test } from 'bun:test'
import {
  ACTS,
  DIAGRAMS,
  MODULES,
  REPO_URL,
  SOCIAL_URLS,
  bulletCount,
  codeBlocks,
  has,
  headingOf,
  minutesOf,
  parseSlides,
  read,
  stripCodeFences,
  visibleWords,
  type Slide,
} from './helpers'

const MAX_BULLETS = 7
const MAX_CODE_LINES = 15
const MAX_WORDS = 90
const MAX_TITLE_CHARS = 80

/** Títulos genéricos prohibidos por RF-02: deben ser afirmaciones, no etiquetas. */
const GENERIC_TITLE =
  /^¿?\s*(qué es|que es|introducci[oó]n|agenda|resumen|conclusiones?|ejemplo|contenido|tema)\b/i

const slidesOf = (file: string): Slide[] => parseSlides(read(file))
const allSlides = (): Slide[] => MODULES.flatMap((m) => slidesOf(m.file))
const isReferences = (s: Slide) => /^referencias$/i.test(headingOf(s) ?? '')

/** Citas con la forma <SourceTag id="S1" /> en todas las páginas. */
function citedIds(): Set<string> {
  const ids = new Set<string>()
  for (const s of allSlides()) {
    for (const m of s.body.matchAll(/<SourceTag\b[^>]*\bid\s*=\s*["'](S\d+)["']/g)) ids.add(m[1])
  }
  return ids
}

/** Filas de sources.md: `| S1 | fuente | afirmación | verificada |` (estado = última columna). */
function sourceStatuses(): Map<string, string> {
  const map = new Map<string, string>()
  for (const line of read('specs/002-rediseno-profesional/sources.md').split(/\r?\n/)) {
    const m = line.match(/^\|\s*(S\d+)\s*\|.*\|\s*([\wáéíóú]+)\s*\|\s*$/i)
    if (m) map.set(m[1], m[2].toLowerCase())
  }
  return map
}

describe('T-03 · Narrativa en 4 actos (RF-02)', () => {
  test('hay exactamente 4 separadores de acto, uno por acto', () => {
    const dividers = MODULES.flatMap((m) => slidesOf(m.file).filter((s) => s.frontmatter.layout === 'act-divider'))
    expect(dividers.length).toBe(4)
  })

  test('cada acto abre con su separador y en el orden Problema → Fallo → Método → Prueba', () => {
    for (const act of ACTS) {
      const first = slidesOf(act.file)[0]
      expect(first.frontmatter.layout).toBe('act-divider')
      expect(headingOf(first)?.toLowerCase()).toContain(act.name.toLowerCase())
    }
  })

  test('ninguna diapositiva usa un título genérico y todos caben en 2 líneas', () => {
    for (const s of allSlides()) {
      if (s.frontmatter.layout === 'cover' || s.frontmatter.layout === 'act-divider' || isReferences(s)) continue
      const title = headingOf(s)
      expect(title).toBeDefined()
      expect(GENERIC_TITLE.test(title!)).toBe(false)
      expect(title!.length).toBeLessThanOrEqual(MAX_TITLE_CHARS)
    }
  })
})

describe('T-03 · Rigor y fuentes (RF-03)', () => {
  test('hay citas <SourceTag id="Sn" /> en la presentación', () => {
    expect(citedIds().size).toBeGreaterThanOrEqual(5)
  })

  test('toda cita corresponde a una fuente verificada en sources.md', () => {
    const statuses = sourceStatuses()
    for (const id of citedIds()) expect(statuses.get(id)).toBe('verificada')
  })

  test('la diapositiva de referencias lista exactamente las fuentes verificadas', () => {
    const refs = allSlides().filter(isReferences)
    expect(refs.length).toBe(1)
    const listed = new Set(refs[0].body.match(/\bS\d+\b/g) ?? [])

    const verified = [...sourceStatuses()].filter(([, status]) => status === 'verificada').map(([id]) => id)
    expect(verified.length).toBeGreaterThan(0)
    expect([...listed].sort()).toEqual(verified.sort())
    for (const id of citedIds()) expect(listed.has(id)).toBe(true)
  })

  test('toda cifra (%) o referencia a un estudio lleva cita en su diapositiva', () => {
    for (const s of allSlides()) {
      if (isReferences(s)) continue
      const visible = stripCodeFences(s.body).replace(/<!--[\s\S]*?-->/g, '')
      if (/\d\s?%|\bestudios?\b|\bencuestas?\b/i.test(visible)) {
        expect(/<SourceTag\b/.test(s.body)).toBe(true)
      }
    }
  })
})

describe('T-03 · Tiempos y notas del orador (RF-06)', () => {
  test('cada diapositiva incluye notas con "Tiempo: N min"', () => {
    for (const mod of MODULES) {
      for (const s of slidesOf(mod.file)) expect(minutesOf(s)).toBeGreaterThan(0)
    }
  })

  test('cada módulo suma los minutos del plan', () => {
    for (const mod of MODULES) {
      const total = slidesOf(mod.file).reduce((acc, s) => acc + minutesOf(s), 0)
      expect(total).toBe(mod.minutes)
    }
  })

  test('el taller completo suma 180 minutos (85 + 5 + 80 + 10)', () => {
    const total = allSlides().reduce((acc, s) => acc + minutesOf(s), 0)
    expect(total).toBe(180)
  })
})

describe('T-03 · Densidad visual (RF-07)', () => {
  test('ningún bloque de código supera 15 líneas', () => {
    for (const s of allSlides()) {
      for (const block of codeBlocks(s.body)) {
        expect(block.trimEnd().split(/\r?\n/).length).toBeLessThanOrEqual(MAX_CODE_LINES)
      }
    }
  })

  test('ninguna diapositiva supera 7 viñetas', () => {
    for (const s of allSlides()) expect(bulletCount(s)).toBeLessThanOrEqual(MAX_BULLETS)
  })

  test('el texto visible por diapositiva es breve (≤ 90 palabras, salvo referencias)', () => {
    for (const s of allSlides()) {
      if (isReferences(s)) continue
      expect(visibleWords(s)).toBeLessThanOrEqual(MAX_WORDS)
    }
  })
})

describe('T-03 · Perfil, QR y práctica (RF-01, RF-06)', () => {
  test('apertura y cierre incluyen perfil y QR; la pausa incluye QR', () => {
    const apertura = read('pages/00-apertura.md')
    const pausa = read('pages/04-pausa.md')
    const cierre = read('pages/06-cierre-referencias.md')
    expect(apertura).toContain('<ProfileCard')
    expect(apertura).toContain('<QrRepo')
    expect(pausa).toContain('<QrRepo')
    expect(cierre).toContain('<ProfileCard')
    expect(cierre).toContain('<QrRepo')
  })

  test('el perfil muestra las 4 redes y el QR apunta al repositorio', () => {
    const profile = read('components/ProfileCard.vue')
    for (const url of SOCIAL_URLS) expect(profile).toContain(url)
    expect(read('components/QrRepo.vue')).toContain(REPO_URL)
    expect(has('public/qr-repo.svg')).toBe(true)
  })

  test('la práctica conserva el recorrido de study-links con EARS', () => {
    const practica = read('pages/05-acto-4-prueba.md')
    expect(practica.toLowerCase()).toContain('study-links')
    expect(practica).toContain('EARS')
    for (const step of ['constitución', 'plan', 'tareas']) {
      expect(practica.toLowerCase()).toContain(step)
    }
    expect(practica).toContain('<RutaStudyLinks')
  })

  test('los 6 diagramas a medida están integrados en las páginas', () => {
    const pages = MODULES.map((m) => read(m.file)).join('\n')
    for (const d of DIAGRAMS) expect(pages).toContain(`<${d}`)
  })
})
