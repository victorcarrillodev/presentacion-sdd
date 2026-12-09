import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

export const ROOT = process.cwd()

/** Módulos de la spec 002 (plan §4). `minutes` suma 180. */
export const MODULES = [
  { file: 'pages/00-apertura.md', minutes: 10 },
  { file: 'pages/01-acto-1-problema.md', minutes: 15 },
  { file: 'pages/02-acto-2-fallo.md', minutes: 20 },
  { file: 'pages/03-acto-3-metodo.md', minutes: 40 },
  { file: 'pages/04-pausa.md', minutes: 5 },
  { file: 'pages/05-acto-4-prueba.md', minutes: 80 },
  { file: 'pages/06-cierre-referencias.md', minutes: 10 },
] as const

/** Los 4 actos, en orden narrativo: Problema → Fallo → Método → Prueba. */
export const ACTS = [
  { file: 'pages/01-acto-1-problema.md', name: 'Problema' },
  { file: 'pages/02-acto-2-fallo.md', name: 'Fallo' },
  { file: 'pages/03-acto-3-metodo.md', name: 'Método' },
  { file: 'pages/05-acto-4-prueba.md', name: 'Prueba' },
] as const

export const LAYOUTS = ['cover', 'statement', 'act-divider', 'diagram'] as const

export const DIAGRAMS = [
  'CicloSdd',
  'FlujoClasico',
  'VibeVsSdd',
  'TresTiposSdd',
  'MapaArtefactos',
  'RutaStudyLinks',
] as const

export const ILLUSTRATIONS = [
  'portada',
  'acto-1-problema',
  'acto-2-fallo',
  'acto-3-metodo',
  'acto-4-prueba',
  'metafora-contrato',
  'metafora-memoria',
  'metafora-tareas',
  'cierre',
] as const

export const REPO_URL = 'https://github.com/victorcarrillodev/presentacion-sdd'

export const SOCIAL_URLS = [
  'https://github.com/victorcarrillodev',
  'https://x.com/victor_car_dev',
  'https://www.instagram.com/victorcarrillo079/',
  'https://www.facebook.com/manuel.carrillo.rojas',
] as const

export const MAX_ILLUSTRATION_BYTES = 400 * 1024

// ---------------------------------------------------------------- archivos

export const abs = (p: string) => join(ROOT, p)
export const has = (p: string) => existsSync(abs(p))

/** Lee un archivo y falla con un mensaje claro si no existe. */
export function read(p: string): string {
  if (!has(p)) throw new Error(`Falta el archivo requerido: ${p}`)
  return readFileSync(abs(p), 'utf8')
}

/** Lista recursivamente (rutas relativas a la raíz) los archivos con alguna de las extensiones. */
export function listFiles(dir: string, exts: string[]): string[] {
  if (!has(dir)) return []
  const out: string[] = []
  const walk = (d: string) => {
    for (const name of readdirSync(d)) {
      const full = join(d, name)
      if (statSync(full).isDirectory()) walk(full)
      else if (exts.some((e) => name.endsWith(e))) out.push(relative(ROOT, full))
    }
  }
  walk(abs(dir))
  return out
}

/** Archivos de presentación: tema, layouts, componentes, páginas y portada global. */
export function presentationFiles(): string[] {
  const files = [
    ...listFiles('pages', ['.md']),
    ...listFiles('layouts', ['.vue']),
    ...listFiles('components', ['.vue']),
    ...listFiles('styles', ['.css', '.ts']),
  ]
  for (const extra of ['slides.md', 'global-bottom.vue']) if (has(extra)) files.push(extra)
  return files
}

// ---------------------------------------------------------------- slides

export interface Slide {
  frontmatter: Record<string, string>
  body: string
}

const YAML_LINE = /^(?:[A-Za-z_][\w-]*:(?:\s.*)?|\s+.*|-\s.*)$/

function looksLikeYaml(segment: string): boolean {
  const lines = segment.split(/\r?\n/).filter((l) => l.trim() !== '')
  return lines.length > 0 && /^[A-Za-z_][\w-]*:/.test(lines[0]) && lines.every((l) => YAML_LINE.test(l))
}

function splitSegments(markdown: string): string[] {
  const segments: string[] = []
  let current: string[] = []
  let inFence = false
  for (const line of markdown.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence
    if (!inFence && line.trim() === '---') {
      segments.push(current.join('\n'))
      current = []
    } else {
      current.push(line)
    }
  }
  segments.push(current.join('\n'))
  return segments
}

function parseFrontmatter(yaml: string): Record<string, string> {
  const out: Record<string, string> = {}
  for (const line of yaml.split(/\r?\n/)) {
    const m = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/)
    if (m) out[m[1]] = m[2].trim()
  }
  return out
}

/** Divide un archivo de páginas de Slidev en diapositivas (con su frontmatter). */
export function parseSlides(markdown: string): Slide[] {
  const segs = splitSegments(markdown)
  const slides: Slide[] = []
  let i = segs[0]?.trim() === '' ? 1 : 0
  while (i < segs.length) {
    if (looksLikeYaml(segs[i]) && i + 1 < segs.length) {
      slides.push({ frontmatter: parseFrontmatter(segs[i]), body: segs[i + 1] })
      i += 2
    } else {
      slides.push({ frontmatter: {}, body: segs[i] })
      i += 1
    }
  }
  return slides.filter((s) => s.body.trim() !== '' || Object.keys(s.frontmatter).length > 0)
}

export function stripCodeFences(text: string): string {
  return text.replace(/(```|~~~)[^\n]*\n[\s\S]*?\1/g, '')
}

export function codeBlocks(text: string): string[] {
  return [...text.matchAll(/(?:```|~~~)[^\n]*\n([\s\S]*?)(?:```|~~~)/g)].map((m) => m[1])
}

export function comments(text: string): string[] {
  return [...stripCodeFences(text).matchAll(/<!--([\s\S]*?)-->/g)].map((m) => m[1])
}

/** Suma los minutos declarados como `Tiempo: N min` en las notas del orador. */
export function minutesOf(slide: Slide): number {
  return comments(slide.body)
    .flatMap((c) => [...c.matchAll(/Tiempo:\s*(\d+)\s*min/gi)])
    .reduce((acc, m) => acc + Number(m[1]), 0)
}

export function headingOf(slide: Slide): string | undefined {
  return stripCodeFences(slide.body).match(/^#\s+(.+)$/m)?.[1].trim()
}

export function bulletCount(slide: Slide): number {
  const visible = stripCodeFences(slide.body).replace(/<!--[\s\S]*?-->/g, '')
  return visible.split(/\r?\n/).filter((l) => /^\s*([-*+]|\d+\.)\s+/.test(l)).length
}

/** Palabras visibles (sin notas, código, etiquetas HTML/Vue ni sintaxis Markdown). */
export function visibleWords(slide: Slide): number {
  const text = stripCodeFences(slide.body)
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`|\-[\]()]/g, ' ')
  return (text.match(/\S+/g) ?? []).length
}

// ---------------------------------------------------------------- color

export function parseTokens(css: string): Record<string, string> {
  const tokens: Record<string, string> = {}
  for (const m of css.matchAll(/--([\w-]+)\s*:\s*([^;}]+);/g)) tokens[m[1]] = m[2].trim()
  return tokens
}

function luminance(hex: string): number {
  const h = hex.replace('#', '')
  const full = h.length === 3 ? [...h].map((c) => c + c).join('') : h
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255)
  const f = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}

/** Relación de contraste WCAG 2.x entre dos colores hexadecimales. */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
