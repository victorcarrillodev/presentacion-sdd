import { describe, expect, test } from 'bun:test'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = process.cwd()

const EXPECTED_MODULES = [
  { file: 'pages/00-apertura-perfil.md', expectedMinutes: 10 },
  { file: 'pages/01-fundamentos-sdd.md', expectedMinutes: 35 },
  { file: 'pages/02-artefactos-ecosistema.md', expectedMinutes: 40 },
  { file: 'pages/03-pausa-preguntas.md', expectedMinutes: 5 },
  { file: 'pages/04-practica-study-links.md', expectedMinutes: 80 },
  { file: 'pages/05-cierre-qa.md', expectedMinutes: 10 },
] as const

function splitSlides(markdown: string): string[] {
  const lines = markdown.split(/\r?\n/)
  const slides: string[] = []
  let current: string[] = []
  let inCodeFence = false
  let inFrontmatter = false

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const trimmed = line.trim()

    if (trimmed.startsWith('```')) {
      inCodeFence = !inCodeFence
      current.push(line)
      continue
    }

    if (!inCodeFence && trimmed === '---') {
      if (i === 0 || (current.every((l) => l.trim() === '') && !inFrontmatter)) {
        inFrontmatter = true
        current.push(line)
        continue
      }
      if (inFrontmatter) {
        inFrontmatter = false
        current.push(line)
        continue
      }
      slides.push(current.join('\n'))
      current = []
      inFrontmatter = true
      continue
    }

    current.push(line)
  }

  if (current.some((l) => l.trim() !== '')) {
    slides.push(current.join('\n'))
  }

  return slides
}

function extractMinutes(markdown: string): number {
  const commentMatches = [...markdown.matchAll(/<!--[\s\S]*?-->/g)]
  let total = 0
  for (const match of commentMatches) {
    const timeMatches = [...match[0].matchAll(/Tiempo:\s*(\d+)\s*min/gi)]
    for (const tm of timeMatches) {
      total += Number(tm[1])
    }
  }
  return total
}

function extractNonMermaidCodeBlocks(markdown: string): string[] {
  const blocks: string[] = []
  let inBlock = false
  let skipBlock = false
  let current: string[] = []

  for (const line of markdown.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!inBlock && trimmed.startsWith('```')) {
      inBlock = true
      skipBlock = trimmed.startsWith('```mermaid')
      current = []
      continue
    }
    if (inBlock && trimmed.startsWith('```')) {
      if (!skipBlock) {
        blocks.push(current.join('\n'))
      }
      inBlock = false
      skipBlock = false
      current = []
      continue
    }
    if (inBlock && !skipBlock) {
      current.push(line)
    }
  }
  return blocks
}

describe('Quality Gates de la presentación SDD (constitution + spec 001)', () => {
  test('existe el QR estático del repositorio y los 3 componentes Vue', () => {
    expect(existsSync(join(ROOT, 'public/qr-repo.svg'))).toBe(true)
    expect(existsSync(join(ROOT, 'components/ProfileCard.vue'))).toBe(true)
    expect(existsSync(join(ROOT, 'components/QrRepo.vue'))).toBe(true)
    expect(existsSync(join(ROOT, 'components/CalloutBox.vue'))).toBe(true)
  })

  test('existen los 6 módulos de diapositivas en pages/ referenciados por slides.md', () => {
    const entry = readFileSync(join(ROOT, 'slides.md'), 'utf8')
    for (const mod of EXPECTED_MODULES) {
      expect(entry).toContain(mod.file)
      expect(existsSync(join(ROOT, mod.file))).toBe(true)
    }
  })

  test('cada módulo tiene notas del orador (<!-- ... -->) en todas sus slides y suma 180 min exactos', () => {
    let totalMinutes = 0

    for (const mod of EXPECTED_MODULES) {
      const fullPath = join(ROOT, mod.file)
      const content = readFileSync(fullPath, 'utf8')
      const slides = splitSlides(content)
      expect(slides.length).toBeGreaterThan(0)

      for (const slide of slides) {
        expect(slide).toMatch(/<!--[\s\S]*?Tiempo:\s*\d+\s*min[\s\S]*?-->/i)
      }

      const modMinutes = extractMinutes(content)
      expect(modMinutes).toBe(mod.expectedMinutes)
      totalMinutes += modMinutes
    }

    expect(totalMinutes).toBe(180)
  })

  test('ningún bloque de código visible supera las 15 líneas (Artículo 2.2)', () => {
    for (const mod of EXPECTED_MODULES) {
      const content = readFileSync(join(ROOT, mod.file), 'utf8')
      for (const block of extractNonMermaidCodeBlocks(content)) {
        const lineCount = block.trimEnd().split(/\r?\n/).length
        expect(lineCount).toBeLessThanOrEqual(15)
      }
    }
  })

  test('RF-01 y RF-04: apertura/cierre incluyen perfil + QR y práctica cubre study-links con EARS', () => {
    const apertura = readFileSync(join(ROOT, 'pages/00-apertura-perfil.md'), 'utf8')
    const cierre = readFileSync(join(ROOT, 'pages/05-cierre-qa.md'), 'utf8')
    const practica = readFileSync(join(ROOT, 'pages/04-practica-study-links.md'), 'utf8')

    expect(apertura).toContain('<ProfileCard')
    expect(apertura).toContain('<QrRepo')
    expect(cierre).toContain('<ProfileCard')
    expect(cierre).toContain('<QrRepo')

    expect(practica.toLowerCase()).toContain('study-links')
    expect(practica).toContain('EARS')
  })
})
