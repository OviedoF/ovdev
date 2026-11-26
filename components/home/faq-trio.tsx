'use client'

import { useRef } from 'react'
import { useTranslation } from '@/lib/i18n'
import { gsap, useGSAP, EASE_OUT } from '@/lib/gsap'
import ActionButton from '@/components/brand/action-button'
import { RevealWords } from './reveal'

/**
 * "¿Cuánto cuesta? / ¿Y después? / ¿Y si no me quiero ocupar?" como una lista con reglas,
 * en el mismo lenguaje que el resto de la home: número en monoespaciada, la pregunta grande
 * a la izquierda y la respuesta a la derecha. La última fila cierra con el plan mensual.
 */
export default function HomeFaqTrio() {
  const { t } = useTranslation()
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const rows = gsap.utils.toArray<HTMLElement>('[data-faq-row]')
      rows.forEach((row, i) => {
        const rule = row.querySelector('[data-faq-rule]')
        const body = row.querySelectorAll('[data-faq-body]')
        const tl = gsap.timeline({
          scrollTrigger: { trigger: row, start: 'top 85%', toggleActions: 'play none none none' },
          delay: i * 0.08,
        })
        tl.fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power3.inOut' }).fromTo(
          body,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.9, ease: EASE_OUT, stagger: 0.08 },
          '-=0.7',
        )
      })
      // la regla de cierre
      gsap.fromTo(
        '[data-faq-end]',
        { scaleX: 0 },
        { scaleX: 1, duration: 1.1, ease: 'power3.inOut', scrollTrigger: { trigger: '[data-faq-end]', start: 'top 92%', toggleActions: 'play none none none' } },
      )
    },
    { scope: ref },
  )

  const rows = [1, 2, 3] as const

  return (
    <section ref={ref} data-pattern="cross" className="px-6 md:px-12 lg:px-20 py-24 md:py-40">
      <div className="max-w-[1200px] mx-auto">
        <p className="text-xs uppercase tracking-widest text-t-text-tertiary mb-10 md:mb-14">
          <RevealWords text={t('home.faq.label')} />
        </p>

        <dl>
          {rows.map((n) => {
            const last = n === rows.length
            return (
              <div
                key={n}
                data-faq-row
                className="group/row relative grid md:grid-cols-12 gap-x-8 gap-y-4 py-8 md:py-12 transition-colors duration-500"
              >
                {/* regla superior, se dibuja de izquierda a derecha */}
                <span data-faq-rule aria-hidden className="absolute inset-x-0 top-0 h-px bg-t-border-light/70 origin-left will-change-transform" />
                {/* hover: la fila se ilumina apenas, sangrando un poco hacia afuera */}
                <span aria-hidden className="pointer-events-none absolute -inset-x-4 md:-inset-x-6 inset-y-0 rounded-2xl bg-t-card opacity-0 group-hover/row:opacity-70 transition-opacity duration-500 -z-10" />

                <dt data-faq-body className="md:col-span-5">
                  <h3 className="text-[clamp(1.6rem,3.2vw,2.75rem)] font-bold tracking-[-0.025em] leading-[1.02] text-t-text transition-transform duration-500 ease-out group-hover/row:translate-x-1">
                    {t(`home.faq.${n}.title`)}
                  </h3>
                </dt>

                <dd data-faq-body className="md:col-span-6 md:col-start-7 md:pt-2">
                  <p className="text-base md:text-lg text-t-text-secondary leading-relaxed max-w-[56ch]">{t(`home.faq.${n}.desc`)}</p>

                  {last && (
                    <div className="mt-7 md:mt-8 flex items-center justify-between gap-5 flex-wrap">
                      <span className="flex items-baseline gap-3">
                        <span aria-hidden className="font-mono text-[11px] text-t-text-tertiary">—</span>
                        <span className="text-[clamp(1.25rem,2vw,1.6rem)] font-black tracking-[-0.03em] text-t-accent">{t('home.faq.3.price')}</span>
                      </span>
                      <ActionButton href="/mantenimiento" variant="outline">
                        {t('home.faq.3.cta')}
                      </ActionButton>
                    </div>
                  )}
                </dd>
              </div>
            )
          })}
        </dl>
        <span data-faq-end aria-hidden className="block h-px bg-t-border-light/70 origin-left will-change-transform" />
      </div>
    </section>
  )
}
