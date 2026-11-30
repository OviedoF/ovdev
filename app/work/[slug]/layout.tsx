import type { Metadata } from 'next'
import { projects } from '@/lib/projects'
import { pageMeta, projectJsonLd, breadcrumbJsonLd } from '@/lib/seo'
import JsonLd from '@/components/json-ld'

/** Recorta a `max` caracteres sin partir palabras: termina en la última frase completa o, si no hay, en el último espacio con "…". */
function clip(text: string, max: number) {
  if (text.length <= max) return text
  const cut = text.slice(0, max)
  const sentence = cut.lastIndexOf('. ')
  if (sentence > max * 0.6) return cut.slice(0, sentence + 1)
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '') + '…'
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return { title: 'Proyecto no encontrado', robots: { index: false } }
  return pageMeta({
    title: `${project.title}: ${project.subtitle}`,
    description: clip(project.description, 158),
    path: `/work/${project.slug}`,
    image: project.image || undefined,
  })
}

export default async function ProjectLayout({ children, params }: { children: React.ReactNode; params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return children
  return (
    <>
      <JsonLd data={projectJsonLd(project)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Inicio', path: '/' },
          { name: 'Trabajos', path: '/work' },
          { name: project.title, path: `/work/${project.slug}` },
        ])}
      />
      {children}
    </>
  )
}
