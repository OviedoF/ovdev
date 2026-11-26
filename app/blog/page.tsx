import type { Metadata } from 'next'
import BlogIndex from '@/components/blog/blog-index'
import JsonLd from '@/components/json-ld'
import { getAllPosts } from '@/lib/blog'
import { pageMeta, breadcrumbJsonLd } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Notas',
  description: 'Lo que aprendo haciendo webs, apps y sistemas para negocios. Escrito para quien va a contratar, no para programadores.',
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
