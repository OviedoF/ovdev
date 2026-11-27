import type { Metadata } from 'next'
import BlogIndex from '@/components/blog/blog-index'
import JsonLd from '@/components/json-ld'
import { getAllPosts } from '@/lib/blog'
import { pageMeta, breadcrumbJsonLd } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Blog sobre sitios web, apps y sistemas para negocios',
  description: 'Guías y respuestas para quien va a contratar un sitio web, una app o un sistema: costos, qué pedir, herramientas y cómo trabajar con un desarrollador. Escrito sin tecnicismos.',
  path: '/blog',
})

export default function BlogPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Inicio', path: '/' }, { name: 'Notas', path: '/blog' }])} />
      <BlogIndex posts={getAllPosts()} />
    </>
  )
}
