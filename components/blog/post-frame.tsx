'use client'

import { type ReactNode } from 'react'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import TransitionLink from '@/components/transition-link'
import { ContactButton } from '@/components/contact-fab'
import { RevealWords, RevealBlock } from '@/components/home/reveal'
import { useTranslation } from '@/lib/i18n'
import { useDate } from './blog-index'
import type { PostMeta } from '@/lib/blog'

/**
 * Marco de una nota: cabecera con fecha, título y resumen; el cuerpo (Markdown ya renderizado
 * en el servidor) en una columna de lectura; otras notas y el cierre con contacto.
 */
export default function PostFrame({ post, others, children }: { post: PostMeta; others: PostMeta[]; children: ReactNode }) {
  const { t } = useTranslation()
  const fmt = useDate()

  return (
    <main className="min-h-screen">
      <Navigation />

      <article className="px-6 md:px-12 lg:px-20 pt-32 md:pt-40 pb-16 md:pb-24">
        <div className="max-w-[1200px] mx-auto">
          <RevealBlock y={10}>
            <TransitionLink href="/blog" className="inline-flex items-baseline gap-3 font-mono text-[11px] text-t-text-tertiary hover:text-t-accent transition-colors">
              <span aria-hidden>&larr;</span>
              {t('blog.back')}
            </TransitionLink>
          </RevealBlock>

          <header className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-6">
            <p className="md:col-span-3 flex items-baseline gap-4 font-mono text-[11px] text-t-text-tertiary md:pt-4">
              <span aria-hidden>&mdash;</span>
              <span>
                <time dateTime={post.date}>{fmt(post.date)}</time>
                <span className="block mt-1">
                  {post.readingMinutes} {t('blog.read')}
                </span>
              </span>
            </p>
            <div className="md:col-span-9 md:col-start-4">
              <h1 className="text-[clamp(2.2rem,5.5vw,4.5rem)] font-black leading-[0.98] tracking-[-0.035em] text-t-text max-w-[20ch]">
                <RevealWords text={post.title} onScroll={false} delay={0.1} />
              </h1>
              <RevealBlock delay={0.4}>
                <p className="mt-6 text-lg md:text-xl text-t-text-secondary leading-relaxed max-w-[60ch]">{post.description}</p>
              </RevealBlock>
            </div>
          </header>

          <RevealBlock delay={0.5} className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-12 gap-x-8">
            <span aria-hidden className="md:col-span-12 block h-px bg-t-border" />
            <div className="md:col-span-8 md:col-start-4 pt-10 md:pt-14 prose-ov">{children}</div>
          </RevealBlock>
        </div>
      </article>

      {others.length > 0 && (
        <section className="px-6 md:px-12 lg:px-20 py-16 md:py-24">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-8">
            <h2 className="md:col-span-3 text-[clamp(1.5rem,3vw,2.4rem)] font-bold tracking-[-0.03em] leading-[1.02] text-t-text">{t('blog.more')}</h2>
            <ul className="md:col-span-8 md:col-start-4 border-t border-t-border-light/70">
              {others.map((p) => (
                <li key={p.slug} className="border-b border-t-border-light/70">
                  <TransitionLink href={`/blog/${p.slug}`} className="group flex items-baseline gap-4 py-5 md:py-6">
                    <span aria-hidden className="font-mono text-[11px] text-t-text-tertiary transition-transform duration-300 group-hover:translate-x-1">&mdash;</span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-lg md:text-2xl font-bold tracking-[-0.02em] leading-tight text-t-text group-hover:text-t-accent transition-colors">{p.title}</span>
                      <span className="block mt-1.5 font-mono text-[11px] text-t-text-tertiary">{fmt(p.date)}</span>
                    </span>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="px-6 md:px-12 lg:px-20 pt-16 md:pt-24 pb-16 md:pb-24">
        <div className="max-w-[1200px] mx-auto">
          <span aria-hidden className="block h-px bg-t-border" />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-8 pt-10 md:pt-14">
            <h2 className="md:col-span-6 text-[clamp(2.2rem,5.5vw,4.5rem)] font-black leading-[0.95] tracking-[-0.04em] text-t-text">
              <RevealWords text={t('blog.cta.title')} />
            </h2>
            <RevealBlock className="md:col-span-6 md:col-start-7 md:pt-3">
              <p className="text-lg md:text-xl text-t-text-secondary leading-relaxed max-w-[48ch]">{t('blog.cta.desc')}</p>
              <div className="mt-8">
                <span data-fab-slot className="inline-flex invisible">
                  <ContactButton />
                </span>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
