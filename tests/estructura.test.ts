import { describe, expect, test } from 'bun:test'
import { statSync } from 'node:fs'
import {
  DIAGRAMS,
  ILLUSTRATIONS,
  LAYOUTS,
  MAX_ILLUSTRATION_BYTES,
  MODULES,
  abs,
  has,
  listFiles,
  read,
} from './helpers'

const IMAGE_EXTS = ['png', 'webp', 'jpg', 'jpeg', 'svg']

function findIllustration(name: string): string | undefined {
  return IMAGE_EXTS.map((ext) => `public/illustrations/${name}.${ext}`).find(has)
}

describe('T-01 · Estructura de la presentación (spec 003)', () => {
  test('los 6 módulos existen y slides.md los importa en el orden de la narrativa', () => {
    const entry = read('slides.md')
    let lastIndex = -1
    for (const mod of MODULES) {
      expect(has(mod.file)).toBe(true)
      const idx = entry.indexOf(`./${mod.file}`)
      expect(idx).toBeGreaterThan(lastIndex)
      lastIndex = idx
    }
  })

  test('existen los 4 layouts del tema propio', () => {
    for (const layout of LAYOUTS) expect(has(`layouts/${layout}.vue`)).toBe(true)
  })

  test('existen los 6 diagramas SVG a medida (RF-04)', () => {
    for (const d of DIAGRAMS) expect(has(`components/diagrams/${d}.vue`)).toBe(true)
  })

  test('existen los componentes base, SourceTag y ToolsShowcase', () => {
    for (const c of ['ProfileCard', 'QrRepo', 'CalloutBox', 'SourceTag', 'ToolsShowcase']) {
      expect(has(`components/${c}.vue`)).toBe(true)
    }
    expect(has('global-bottom.vue')).toBe(true)
  })

  test('existen las 14 ilustraciones (RF-03)', () => {
    for (const name of ILLUSTRATIONS) expect(findIllustration(name)).toBeDefined()
  })

  test('cada ilustración pesa ≤ 400 KB (RNF-05)', () => {
    for (const name of ILLUSTRATIONS) {
      const file = findIllustration(name)
      expect(file).toBeDefined()
      expect(statSync(abs(file!)).size).toBeLessThanOrEqual(MAX_ILLUSTRATION_BYTES)
    }
  })

  test('cada ilustración tiene texto alternativo registrado (RNF-04)', () => {
    const alt = JSON.parse(read('public/illustrations/alt.json')) as Record<string, string>
    for (const name of ILLUSTRATIONS) {
      expect(typeof alt[name]).toBe('string')
      expect(alt[name].trim().length).toBeGreaterThanOrEqual(10)
    }
  })

  test('toda imagen incrustada en páginas, layouts y componentes declara alt (RNF-04)', () => {
    for (const mod of MODULES) expect(has(mod.file)).toBe(true)

    const files = [
      ...listFiles('pages', ['.md']),
      ...listFiles('layouts', ['.vue']),
      ...listFiles('components', ['.vue']),
    ]
    expect(files.length).toBeGreaterThan(0)

    for (const file of files) {
      const content = read(file)
      for (const tag of content.match(/<img\b[^>]*>/gi) ?? []) {
        expect(/\s:?alt\s*=\s*["'][^"']+["']/.test(tag)).toBe(true)
      }
      for (const md of content.match(/!\[[^\]]*\]\([^)]*\)/g) ?? []) {
        expect(/!\[[^\]]+\]/.test(md)).toBe(true)
      }
    }
  })
})
