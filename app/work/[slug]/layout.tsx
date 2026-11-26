import type { Metadata } from 'next'
import { projects } from '@/lib/projects'
import { pageMeta } from '@/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return { title: 'Proyecto no encontrado', robots: { index: false } }
  return pageMeta({
    title: `${project.title}: ${project.subtitle}`,
    description: project.description.slice(0, 160),
    path: `/work/${project.slug}`,
    image: project.image || undefined,
  })
}

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  return children
}
