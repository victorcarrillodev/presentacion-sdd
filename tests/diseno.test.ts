import { describe, expect, test } from 'bun:test'
import { contrast, has, listFiles, parseTokens, presentationFiles, read } from './helpers'

const REQUIRED_TOKENS = ['bg', 'surface', 'text', 'muted', 'accent', 'accent-2'] as const

function tokens() {
  return parseTokens(read('styles/tokens.css'))
}

describe('T-02 · Tokens de diseño (RF-01, RNF-06)', () => {
  test('tokens.css define la paleta de la spec: grafito, esmeralda y rosa', () => {
    const t = tokens()
    for (const name of REQUIRED_TOKENS) expect(t[name]).toBeDefined()
    expect(t['bg'].toLowerCase()).toBe('#111418')
    expect(t['accent'].toLowerCase()).toBe('#10b981')
    expect(t['accent-2'].toLowerCase()).toBe('#f472b6')
  })

  test('tokens.css define las tres familias tipográficas', () => {
    const t = tokens()
    expect(t['font-title']).toContain('Space Grotesk')
    expect(t['font-body']).toContain('Inter')
    expect(t['font-mono']).toContain('JetBrains Mono')
  })

  test('no hay colores literales fuera de tokens.css (un solo lugar para el tema)', () => {
    expect(has('styles/tokens.css')).toBe(true)
    const files = presentationFiles().filter((f) => f !== 'styles/tokens.css' && !f.startsWith('pages/'))
    expect(files.length).toBeGreaterThan(0)

    const literal = /(?<![&\w])#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/
    for (const file of files) {
      const content = read(file)
      expect(literal.test(content)).toBe(false)
    }
  })

  test('los estilos base usan los tokens, definen .slide-kicker y texto base legible (>= 1.05rem)', () => {
    const base = read('styles/base.css')
    expect(base).toContain('var(--accent)')
    expect(base).toContain('var(--bg)')
    expect(base).toContain('.slide-kicker')
    const bodySize = base.match(/\.slidev-layout\s+p[\s\S]*?font-size:\s*([\d.]+)rem/)?.[1]
    expect(Number(bodySize)).toBeGreaterThanOrEqual(1.05)
  })
})

describe('T-02 · Contraste WCAG AA (RNF-04)', () => {
  test('el texto principal y el secundario son legibles sobre fondo y tarjetas', () => {
    const t = tokens()
    expect(contrast(t['text'], t['bg'])).toBeGreaterThanOrEqual(4.5)
    expect(contrast(t['text'], t['surface'])).toBeGreaterThanOrEqual(4.5)
    expect(contrast(t['muted'], t['bg'])).toBeGreaterThanOrEqual(4.5)
    expect(contrast(t['muted'], t['surface'])).toBeGreaterThanOrEqual(4.5)
  })

  test('los acentos son legibles como texto sobre fondo y tarjetas', () => {
    const t = tokens()
    for (const accent of ['accent', 'accent-2']) {
      expect(contrast(t[accent], t['bg'])).toBeGreaterThanOrEqual(4.5)
      expect(contrast(t[accent], t['surface'])).toBeGreaterThanOrEqual(4.5)
    }
  })
})

describe('T-02 · Funcionamiento sin conexión (RNF-03)', () => {
  test('ningún recurso (fuente, imagen, script, hoja de estilo) se carga desde internet', () => {
    const files = presentationFiles()
    expect(files.length).toBeGreaterThan(0)
    expect(has('styles/tokens.css')).toBe(true)

    const remote: RegExp[] = [
      /\bsrc\s*=\s*["']https?:/i,
      /url\(\s*["']?https?:/i,
      /@import\s+(?:url\(\s*)?["']?https?:/i,
      /!\[[^\]]*\]\(\s*https?:/i,
      /<link\b[^>]*href\s*=\s*["']https?:/i,
      /<script\b[^>]*src\s*=\s*["']https?:/i,
    ]
    for (const file of files) {
      const content = read(file)
      for (const pattern of remote) expect(pattern.test(content)).toBe(false)
    }
  })

  test('slides.md declara las 3 fuentes como locales (desactiva Google Fonts)', () => {
    const headmatter = read('slides.md').split(/^---\s*$/m)[1] ?? ''
    const local = headmatter.match(/^\s*local\s*:\s*(.+)$/m)?.[1] ?? ''
    for (const font of ['Space Grotesk', 'Inter', 'JetBrains Mono']) expect(local).toContain(font)
  })

  test('las fuentes se empaquetan desde @fontsource, no desde un CDN', () => {
    const pkg = JSON.parse(read('package.json')) as { dependencies?: Record<string, string> }
    const deps = Object.keys(pkg.dependencies ?? {})
    for (const name of ['space-grotesk', 'inter', 'jetbrains-mono']) {
      expect(deps).toContain(`@fontsource/${name}`)
    }
    const entry = read('styles/index.ts')
    for (const name of ['space-grotesk', 'inter', 'jetbrains-mono']) {
      expect(entry).toContain(`@fontsource/${name}`)
    }
    expect(listFiles('styles', ['.css', '.ts']).length).toBeGreaterThan(0)
  })
})
