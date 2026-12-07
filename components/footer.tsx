'use client'

import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import TransitionLink from '@/components/transition-link'
import { Wordmark } from '@/components/brand/logo'
import { useTranslation } from '@/lib/i18n'
import { gsap, useGSAP, EASE_OUT } from '@/lib/gsap'
import { EMAIL, TEMPLATES_URL, waLink } from '@/lib/site'

const WORKANA_URL = 'https://www.workana.com/freelancer/d5784bf7cfedad314d2ca39fe1f24fa7'

/**
 * Pie en dos franjas con reglas, en el lenguaje del resto de la home: marca y descripción a la
 * izquierda, dos listas con guion a la derecha (páginas y contacto real). Abajo, disponibilidad,
 * copyright y volver arriba. Sin íconos en cajitas ni enlaces vacíos.
 */
export function Footer() {
  const { t } = useTranslation()
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 90%', toggleActions: 'play none none none' } })
      tl.fromTo('[data-foot-rule]', { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power3.inOut', stagger: 0.15 }).fromTo(
        '[data-foot-body]',
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.8, ease: EASE_OUT, stagger: 0.08 },
        '-=0.8',
      )
    },
    { scope: ref },
  )

  const pages = [
    { label: t('nav.home'), href: '/' },
    { label: t('nav.about'), href: '/about' },
    { label: t('nav.work'), href: '/work' },
    { label: t('nav.blog'), href: '/blog' },
    { label: t('home.outro.skill3').replace(/^\./, ''), href: '/mantenimiento' },
    { label: t('nav.contact'), href: '/contact' },
  ]
  // Landings por rubro: sin un link interno, Google solo las encuentra por el sitemap
  const niches = [
    { label: t('footer.niche.dental'), href: '/odontologos' },
    { label: t('footer.niche.legal'), href: '/estudios-juridicos' },
  ]
  const contact = [
    { label: 'Email', href: `mailto:${EMAIL}`, external: false },
    { label: 'WhatsApp', href: waLink(t('contact.wa.prefill')), external: true },
    { label: t('footer.templates'), href: TEMPLATES_URL, external: true },
    { label: 'Workana', href: WORKANA_URL, external: true },
  ]

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer ref={ref} data-pattern="none" className="px-6 md:px-12 lg:px-20 pt-12 md:pt-16 pb-24 md:pb-10">
      <div className="max-w-[1200px] mx-auto">
        <span data-foot-rule aria-hidden className="block h-px bg-t-border origin-left will-change-transform" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-10 py-10 md:py-14">
          <div data-foot-body className="md:col-span-6">
            <Wordmark />
            <p className="mt-5 text-base md:text-lg text-t-text-secondary leading-relaxed max-w-[38ch]">{t('footer.portfolio')}</p>
          </div>

          <nav data-foot-body aria-label={t('footer.navigate')} className="md:col-span-3 md:col-start-7">
            <p className="text-xs uppercase tracking-widest text-t-text-tertiary mb-3">{t('footer.navigate')}</p>
            <ul className="border-t border-t-border-light/60">
              {pages.map((p) => (
                <li key={p.href} className="border-b border-t-border-light/60">
                  <TransitionLink href={p.href} className="group flex items-baseline gap-4 py-2.5 text-[15px] md:text-base text-t-text hover:text-t-accent transition-colors">
                    <span aria-hidden className="font-mono text-[11px] text-t-text-tertiary transition-transform duration-300 group-hover:translate-x-1">&mdash;</span>
                    <span className="capitalize">{p.label.toLowerCase()}</span>
                  </TransitionLink>
                </li>
              ))}
            </ul>

            <p className="text-xs uppercase tracking-widest text-t-text-tertiary mt-8 mb-3">{t('footer.niches')}</p>
            <ul className="border-t border-t-border-light/60">
              {niches.map((p) => (
                <li key={p.href} className="border-b border-t-border-light/60">
                  <TransitionLink href={p.href} className="group flex items-baseline gap-4 py-2.5 text-[15px] md:text-base text-t-text hover:text-t-accent transition-colors">
                    <span aria-hidden className="font-mono text-[11px] text-t-text-tertiary transition-transform duration-300 group-hover:translate-x-1">&mdash;</span>
                    <span>{p.label}</span>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div data-foot-body className="md:col-span-3">
            <p className="text-xs uppercase tracking-widest text-t-text-tertiary mb-3">{t('footer.connect')}</p>
            <ul className="border-t border-t-border-light/60">
              {contact.map((c) => (
                <li key={c.label} className="border-b border-t-border-light/60">
                  <a
                    href={c.href}
                    target={c.external ? '_blank' : undefined}
                    rel={c.external ? 'noopener noreferrer' : undefined}
                    className="group flex items-baseline justify-between gap-4 py-2.5 text-[15px] md:text-base text-t-text hover:text-t-accent transition-colors"
                  >
                    <span className="flex items-baseline gap-4">
                      <span aria-hidden className="font-mono text-[11px] text-t-text-tertiary transition-transform duration-300 group-hover:translate-x-1">&mdash;</span>
                      {c.label}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 self-center text-t-text-tertiary transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-t-accent" strokeWidth={2} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <span data-foot-rule aria-hidden className="block h-px bg-t-border-light/70 origin-left will-change-transform" />

        <div data-foot-body className="pt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 font-mono text-[11px] text-t-text-tertiary">
          <span className="flex items-baseline gap-3">
            <span aria-hidden>&mdash;</span>
            {t('footer.available')}
          </span>
          <span>&copy; {new Date().getFullYear()} OV Studio</span>
          <button type="button" onClick={scrollToTop} className="group inline-flex items-center gap-2 hover:text-t-accent transition-colors">
            {t('footer.backtotop')}
            <ArrowUpRight className="w-3.5 h-3.5 -rotate-45 transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={2} />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
