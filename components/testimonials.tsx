'use client'

import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from '@/lib/i18n'
import { gsap, useGSAP, EASE_OUT } from '@/lib/gsap'
import { RevealWords } from '@/components/home/reveal'

/** Perfil público con las calificaciones de donde salen estas citas. */
const WORKANA_URL = 'https://www.workana.com/freelancer/d5784bf7cfedad314d2ca39fe1f24fa7'

/** Reseñas reales de Workana: nombre tal como aparece en el perfil; cita y proyecto van por i18n. */
const REVIEWS = [
  { n: 1, author: 'S. P. M.' },
  { n: 2, author: 'Johann' },
  { n: 3, author: 'I.' },
  { n: 4, author: 'Lucas S.' },
  { n: 5, author: 'F. M.' },
]

/**
 * Opiniones como lista con reglas, en el mismo lenguaje que las preguntas: la cita grande a la
 * izquierda, quién y para qué proyecto a la derecha. Sin estrellas ni avatares; el aval es el
 * enlace al perfil de Workana donde están las calificaciones.
 */
export function Testimonials() {
  const { t } = useTranslation()
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const rows = gsap.utils.toArray<HTMLElement>('[data-review-row]')
      rows.forEach((row, i) => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: row, start: 'top 85%', toggleActions: 'play none none none' },
          delay: i * 0.06,
        })
        tl.fromTo(row.querySelector('[data-review-rule]'), { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power3.inOut' }).fromTo(
          row.querySelectorAll('[data-review-body]'),
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.9, ease: EASE_OUT, stagger: 0.08 },
          '-=0.7',
        )
      })
      gsap.fromTo(
        '[data-review-end]',
        { scaleX: 0 },
        { scaleX: 1, duration: 1.1, ease: 'power3.inOut', scrollTrigger: { trigger: '[data-review-end]', start: 'top 92%', toggleActions: 'play none none none' } },
      )
    },
    { scope: ref },
  )

  return (
    <section ref={ref} data-pattern="diag" className="px-6 md:px-12 lg:px-20 py-24 md:py-40">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex items-end justify-between gap-6 flex-wrap mb-10 md:mb-14">
          <div>
            <p className="text-xs uppercase tracking-widest text-t-text-tertiary mb-4">
              <RevealWords text={t('testimonials.label')} />
            </p>
            <h2 className="text-[clamp(2rem,5vw,4rem)] font-bold tracking-[-0.02em] leading-[1]">
              <RevealWords text={t('testimonials.title')} />
            </h2>
          </div>
          <a
            href={WORKANA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-baseline gap-3 font-mono text-[11px] text-t-text-tertiary hover:text-t-accent transition-colors"
          >
            <span aria-hidden>&mdash;</span>
            <span>
              {t('testimonials.source')}
              <span className="ml-2 inline-flex items-center gap-1 text-t-text group-hover:text-t-accent transition-colors">
                {t('testimonials.source.cta')}
                <ArrowUpRight className="w-3 h-3 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
              </span>
            </span>
          </a>
        </div>

        <ol>
          {REVIEWS.map(({ n, author }) => (
            <li key={n} data-review-row className="group/row relative grid md:grid-cols-12 gap-x-8 gap-y-4 py-8 md:py-12">
              <span data-review-rule aria-hidden className="absolute inset-x-0 top-0 h-px bg-t-border-light/70 origin-left will-change-transform" />
              <span aria-hidden className="pointer-events-none absolute -inset-x-4 md:-inset-x-6 inset-y-0 rounded-2xl bg-t-card opacity-0 group-hover/row:opacity-70 transition-opacity duration-500 -z-10" />

              <blockquote data-review-body className="md:col-span-8">
                <p className="text-[clamp(1.25rem,2.2vw,1.9rem)] font-medium tracking-[-0.015em] leading-[1.25] text-t-text max-w-[34ch]">
                  {t(`reviews.${n}.quote`)}
                </p>
              </blockquote>

              <div data-review-body className="md:col-span-4 md:col-start-9 md:pt-1 flex items-baseline gap-4">
                <span aria-hidden className="font-mono text-[11px] text-t-text-tertiary">&mdash;</span>
                <div>
                  <p className="text-[15px] md:text-base font-semibold text-t-text">{author}</p>
                  <p className="mt-1 text-sm text-t-text-tertiary leading-snug">{t(`reviews.${n}.project`)}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <span data-review-end aria-hidden className="block h-px bg-t-border-light/70 origin-left will-change-transform" />
      </div>
    </section>
  )
}
