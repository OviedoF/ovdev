import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

/**
 * Notas del blog: archivos Markdown en `content/blog/<slug>.md` con metadatos arriba
 * (title, description, date, tags). Solo se lee en el servidor.
 */

export type PostMeta = {
  slug: string
  title: string
  description: string
  /** ISO, p. ej. 2026-11-26 */
  date: string
  tags: string[]
  /** Minutos de lectura, estimados a 200 palabras por minuto */
  readingMinutes: number
}

export type Post = PostMeta & { content: string }

const DIR = path.join(process.cwd(), 'content', 'blog')

function read(slug: string): Post | null {
  const file = path.join(DIR, `${slug}.md`)
  if (!fs.existsSync(file)) return null
  let data: Record<string, unknown>
  let content: string
  try {
    ;({ data, content } = matter(fs.readFileSync(file, 'utf8')))
  } catch (err) {
    // Metadatos mal formados: se avisa en consola y la nota se omite, sin tirar abajo el índice
    console.error(`[blog] ${slug}.md: metadatos inválidos`, err instanceof Error ? err.message : err)
    return null
  }
  if (!(data.date instanceof Date) && isNaN(Date.parse(String(data.date ?? '')))) {
    console.error(`[blog] ${slug}.md: la fecha "${String(data.date)}" no es válida`)
    return null
  }
  const words = content.trim().split(/\s+/).length
  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ''),
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? ''),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    readingMinutes: Math.max(1, Math.round(words / 200)),
    content,
  }
}

export function getPostSlugs(): string[] {
  if (!fs.existsSync(DIR)) return []
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .map((f) => f.replace(/\.md$/, ''))
}

export function getPost(slug: string): Post | null {
  return read(slug)
}

/** Todas las notas, de la más nueva a la más vieja, sin el cuerpo. */
export function getAllPosts(): PostMeta[] {
  return getPostSlugs()
    .map((s) => read(s))
    .filter((p): p is Post => !!p)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map(({ content: _content, ...meta }) => meta)
}
