import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import PostFrame from '@/components/blog/post-frame'
import { getAllPosts, getPost, getPostSlugs } from '@/lib/blog'
import JsonLd from '@/components/json-ld'
import { pageMeta, blogPostingJsonLd, breadcrumbJsonLd } from '@/lib/seo'

type Params = { slug: string }

export function generateStaticParams(): Params[] {
  return getPostSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return { title: 'Nota no encontrada', robots: { index: false } }
  return pageMeta({ title: post.title, description: post.description, path: `/blog/${post.slug}`, type: 'article', publishedTime: post.date, image: `/blog/${post.slug}/opengraph-image` })
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()
  const { content, ...meta } = post
  const others = getAllPosts()
    .filter((p) => p.slug !== slug)
    .slice(0, 3)

  return (
    <>
      <JsonLd data={blogPostingJsonLd(meta)} />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Inicio', path: '/' }, { name: 'Notas', path: '/blog' }, { name: meta.title, path: `/blog/${meta.slug}` }])} />
      <PostFrame post={meta} others={others}>
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
      </PostFrame>
    </>
  )
}
