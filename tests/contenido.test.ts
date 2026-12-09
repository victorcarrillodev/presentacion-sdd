import { describe, expect, test } from 'bun:test'
import {
  DIAGRAMS,
  MODULES,
  REPO_URL,
  SOCIAL_URLS,
  TOOLS,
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
const MAX_WORDS = 95
const MAX_TITLE_CHARS = 85

const GENERIC_TITLE =
  /^¿?\s*(qué es|que es|introducci[oó]n|agenda|resumen|conclusiones?|ejemplo|contenido|tema)\b/i

const slidesOf = (file: string): Slide[] => parseSlides(read(file))
const allSlides = (): Slide[] => MODULES.flatMap((m) => slidesOf(m.file))
const isReferences = (s: Slide) => /^referencias$/i.test(headingOf(s) ?? '')

function citedIds(): Set<string> {
  const ids = new Set<string>()
  for (const s of allSlides()) {
    for (const m of s.body.matchAll(/<SourceTag\b[^>]*\bid\s*=\s*["'](S\d+)["']/g)) ids.add(m[1])
  }
  return ids
}

function sourceStatuses(): Map<string, string> {
  const map = new Map<string, string>()
  for (const line of read('specs/002-rediseno-profesional/sources.md').split(/\r?\n/)) {
    const m = line.match(/^\|\s*(S\d+)\s*\|.*\|\s*([\wáéíóú]+)\s*\|\s*$/i)
    if (m) map.set(m[1], m[2].toLowerCase())
  }
  return map
}

describe('T-01 · Secuencia lineal y títulos (Spec 003 · RF-01, RF-02)', () => {
  test('ninguna diapositiva usa un título genérico y todos caben en 2 líneas', () => {
    for (const s of allSlides()) {
      if (s.frontmatter.layout === 'cover' || s.frontmatter.layout === 'act-divider' || isReferences(s)) continue
      const title = headingOf(s)
      expect(title).toBeDefined()
      expect(GENERIC_TITLE.test(title!)).toBe(false)
      expect(title!.length).toBeLessThanOrEqual(MAX_TITLE_CHARS)
    }
  })

  test('cubre Glosario, Markdown, Modo Plan y 1 slide dedicada por cada tipo de SDD', () => {
    const apertura = read('pages/00-apertura-glosario.md').toLowerCase()
    const fundamentos = read('pages/01-fundamentos-sdd.md')
    const fundLower = fundamentos.toLowerCase()

    expect(apertura).toContain('glosario')
    expect(fundLower).toContain('markdown')
    expect(fundLower).toContain('modo plan')
    expect(fundLower).toContain('agents.md')

    const fundSlides = slidesOf('pages/01-fundamentos-sdd.md')
    const hasSpecFirstSlide = fundSlides.some((s) => /spec-first/i.test(headingOf(s) ?? '') && s.body.includes('```'))
    const hasSpecAnchoredSlide = fundSlides.some((s) => /spec-anchored/i.test(headingOf(s) ?? '') && s.body.includes('```'))
    const hasSpecAsSourceSlide = fundSlides.some((s) => /spec-as-source/i.test(headingOf(s) ?? '') && s.body.includes('```'))
    expect(hasSpecFirstSlide).toBe(true)
    expect(hasSpecAnchoredSlide).toBe(true)
    expect(hasSpecAsSourceSlide).toBe(true)
  })

  test('la práctica study-links cubre los 8 pasos incluyendo clarificación, validación e iteración', () => {
    const practica = read('pages/03-practica-study-links.md').toLowerCase()
    for (const term of ['study-links', 'constitution', 'spec', 'clarificaci', 'plan', 'tasks', 'validaci', 'iteraci', 'ears']) {
      expect(practica).toContain(term)
    }
    expect(read('pages/03-practica-study-links.md')).toContain('<RutaStudyLinks')
  })

  test('incluye Siguiente nivel (Skills, Subagentes, MCPs) y ToolsShowcase con las 9 herramientas', () => {
    const nextLevel = read('pages/04-siguiente-nivel.md').toLowerCase()
    for (const term of ['skills', 'subagentes', 'mcps']) expect(nextLevel).toContain(term)

    const cierre = read('pages/05-herramientas-cierre.md')
    expect(cierre).toContain('<ToolsShowcase')

    const showcase = read('components/ToolsShowcase.vue')
    for (const tool of TOOLS) expect(showcase).toContain(tool)
  })
})

describe('T-01 · Rigor y fuentes verificadas (RF-04)', () => {
  test('hay citas <SourceTag id="Sn" /> y todas están verificadas en sources.md', () => {
    const ids = citedIds()
    expect(ids.size).toBeGreaterThanOrEqual(5)
    const statuses = sourceStatuses()
    for (const id of ids) expect(statuses.get(id)).toBe('verificada')
  })

  test('la diapositiva de referencias lista exactamente las fuentes verificadas', () => {
    const refs = allSlides().filter(isReferences)
    expect(refs.length).toBe(1)
    const listed = new Set(refs[0].body.match(/\bS\d+\b/g) ?? [])
    const verified = [...sourceStatuses()].filter(([, status]) => status === 'verificada').map(([id]) => id)
    expect([...listed].sort()).toEqual(verified.sort())
  })
})

describe('T-01 · Tiempos, notas y densidad (RF-04)', () => {
  test('cada diapositiva incluye notas con Tiempo y cada módulo suma lo planificado (180 min)', () => {
    let total = 0
    for (const mod of MODULES) {
      const slides = slidesOf(mod.file)
      let modTotal = 0
      for (const s of slides) {
        const m = minutesOf(s)
        expect(m).toBeGreaterThan(0)
        modTotal += m
      }
      expect(modTotal).toBe(mod.minutes)
      total += modTotal
    }
    expect(total).toBe(180)
  })

  test('respeta límites de densidad (código ≤ 15 líneas, viñetas ≤ 7, palabras ≤ 95)', () => {
    for (const s of allSlides()) {
      for (const block of codeBlocks(s.body)) {
        expect(block.trimEnd().split(/\r?\n/).length).toBeLessThanOrEqual(MAX_CODE_LINES)
      }
      expect(bulletCount(s)).toBeLessThanOrEqual(MAX_BULLETS)
      if (!isReferences(s)) expect(visibleWords(s)).toBeLessThanOrEqual(MAX_WORDS)
    }
  })
})

describe('T-01 · Perfil, QR y diagramas (RF-03, RF-04)', () => {
  test('apertura y cierre incluyen perfil y QR; pausa incluye QR; 6 diagramas integrados', () => {
    const apertura = read('pages/00-apertura-glosario.md')
    const pausa = read('pages/02-pausa.md')
    const cierre = read('pages/05-herramientas-cierre.md')
    expect(apertura).toContain('<ProfileCard')
    expect(apertura).toContain('<QrRepo')
    expect(pausa).toContain('<QrRepo')
    expect(cierre).toContain('<ProfileCard')
    expect(cierre).toContain('<QrRepo')

    const profile = read('components/ProfileCard.vue')
    for (const url of SOCIAL_URLS) expect(profile).toContain(url)
    expect(read('components/QrRepo.vue')).toContain(REPO_URL)
    expect(has('public/qr-repo.svg')).toBe(true)

    const allPages = MODULES.map((m) => read(m.file)).join('\n')
    for (const d of DIAGRAMS) expect(allPages).toContain(`<${d}`)
  })
})
