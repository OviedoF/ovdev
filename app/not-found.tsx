'use client'

import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import ActionButton from '@/components/brand/action-button'
import TransitionLink from '@/components/transition-link'
import { RevealWords, RevealBlock } from '@/components/home/reveal'
import { useTranslation } from '@/lib/i18n'

/** 404 en el lenguaje del sitio: título grande, una línea y dos salidas. */
export default function NotFound() {
  const { t } = useTranslation()
  return (
    <main className="min-h-screen flex flex-col">
      <Navigation />
      <section className="flex-1 px-6 md:px-12 lg:px-20 pt-32 md:pt-40 pb-20 md:pb-32 flex items-center">
        <div className="max-w-[1200px] w-full mx-auto">
          <p className="font-mono text-[11px] text-t-text-tertiary">&mdash; 404</p>
          <h1 className="mt-6 text-[clamp(2.8rem,8vw,7rem)] font-black leading-[0.92] tracking-[-0.04em] text-t-text max-w-[14ch]">
            <RevealWords text={t('notfound.title')} onScroll={false} delay={0.1} />
          </h1>
          <RevealBlock delay={0.4}>
            <p className="mt-8 text-lg md:text-xl text-t-text-secondary leading-relaxed max-w-[48ch]">{t('notfound.desc')}</p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <ActionButton href="/" variant="solid">
                {t('notfound.home')}
              </ActionButton>
              <TransitionLink href="/contact" className="inline-flex items-baseline gap-3 text-[15px] font-semibold text-t-text hover:text-t-accent transition-colors">
                <span aria-hidden className="font-mono text-[11px] text-t-text-tertiary">&mdash;</span>
                {t('notfound.contact')}
              </TransitionLink>
            </div>
          </RevealBlock>
        </div>
      </section>
      <Footer />
    </main>
  )
}
