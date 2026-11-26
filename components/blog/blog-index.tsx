'use client'

import { useRef } from 'react'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import TransitionLink from '@/components/transition-link'
import { RevealWords, RevealBlock } from '@/components/home/reveal'
import { useTranslation } from '@/lib/i18n'
import { gsap, useGSAP, EASE_OUT } from '@/lib/gsap'
import type { PostMeta } from '@/lib/blog'

const INTL: Record<string, string> = { es: 'es-AR', en: 'en-US', pt: 'pt-BR', fr: 'fr-FR', it: 'it-IT', de: 'de-DE', ja: 'ja-JP', zh: 'zh-CN' }

/** Fecha corta en el idioma de la interfaz. */
export function useDate() {
  const { locale } = useTranslation()
  return (iso: string) => new Intl.DateTimeFormat(INTL[locale] ?? 'es-AR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso))
}

/**
 * Índice del blog: cada nota es una fila con regla, fecha y lectura en mono a la izquierda,
 * título grande y resumen a la derecha.
 */
export default function BlogIndex({ posts }: { posts: PostMeta[] }) {
  const { t, locale } = useTranslation()
  const ref = useRef<HTMLElement>(null)
  const fmt = useDate()

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>('[data-row]').forEach((row, i) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 88%', once: true }, delay: i < 3 ? 0.5 + i * 0.08 : 0 })
        tl.fromTo(row.querySelector('[data-rule]'), { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power3.inOut' }).fromTo(
          row.querySelectorAll('[data-body]'),
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE_OUT, stagger: 0.08 },
          '-=0.7',
        )
      })
      gsap.fromTo('[data-end]', { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power3.inOut', scrollTrigger: { trigger: '[data-end]', start: 'top 95%', once: true } })
    },
    { scope: ref },
  )

  return (
    <main ref={ref} className="min-h-screen">
      <Navigation />

      <section className="px-6 md:px-12 lg:px-20 pt-32 md:pt-40 pb-20 md:pb-32">
        <div className="max-w-[1200px] mx-auto">
          <h1 className="text-[clamp(2.8rem,8vw,7rem)] font-black leading-[0.92] tracking-[-0.04em] text-t-text">
            <RevealWords text={t('blog.title')} onScroll={false} delay={0.1} />
          </h1>
          <RevealBlock delay={0.4}>
            <p className="mt-8 text-lg md:text-xl text-t-text-secondary leading-relaxed max-w-[52ch]">{t('blog.intro')}</p>
            {locale !== 'es' && <p className="mt-3 text-[15px] text-t-text-tertiary">{t('blog.lang')}</p>}
          </RevealBlock>

          <div className="mt-14 md:mt-20">
            {posts.map((p) => (
              <article key={p.slug} data-row className="group/row relative">
                <span data-rule aria-hidden className="absolute inset-x-0 top-0 h-px bg-t-border-light/70 origin-left will-change-transform" />
                <span aria-hidden className="pointer-events-none absolute -inset-x-4 md:-inset-x-6 inset-y-0 rounded-2xl bg-t-card opacity-0 group-hover/row:opacity-70 transition-opacity duration-500 -z-10" />
                <TransitionLink href={`/blog/${p.slug}`} className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-3 py-8 md:py-12">
                  <p data-body className="md:col-span-3 flex items-baseline gap-4 font-mono text-[11px] text-t-text-tertiary md:pt-3">
                    <span aria-hidden>&mdash;</span>
                    <span>
                      <time dateTime={p.date}>{fmt(p.date)}</time>
                      <span className="block mt-1">{p.readingMinutes} {t('blog.read')}</span>
                    </span>
                  </p>
                  <div data-body className="md:col-span-8 md:col-start-4">
                    <h2 className="text-[clamp(1.6rem,3.2vw,2.75rem)] font-bold tracking-[-0.025em] leading-[1.05] text-t-text transition-[color,transform] duration-500 ease-out group-hover/row:text-t-accent group-hover/row:translate-x-1 max-w-[22ch]">
                      {p.title}
                    </h2>
                    <p className="mt-4 text-base md:text-lg text-t-text-secondary leading-relaxed max-w-[60ch]">{p.description}</p>
                  </div>
                </TransitionLink>
              </article>
            ))}
            <span data-end aria-hidden className="block h-px bg-t-border-light/70 origin-left will-change-transform" />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
