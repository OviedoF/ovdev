'use client'

import { useRef } from 'react'
import { useTranslation } from '@/lib/i18n'
import { gsap, useGSAP } from '@/lib/gsap'
import TransitionLink from '@/components/transition-link'
import ActionButton from '@/components/brand/action-button'
import { ContactButton } from '@/components/contact-fab'
import { RevealWords, RevealBlock } from './reveal'

const SKILLS = ['home.outro.skill1', 'home.outro.skill2', 'home.outro.skill3'] as const

/**
 * Cierre de la home: el nombre bien grande sobre una regla, qué hago como lista con reglas,
 * y a la derecha la bio corta con el botón de contacto que "aterriza" acá desde la esquina.
 */
export default function HomeOutro() {
  const { t } = useTranslation()
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>('[data-outro-rule]').forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          { scaleX: 1, duration: 1.2, ease: 'power3.inOut', scrollTrigger: { trigger: rule, start: 'top 90%', toggleActions: 'play none none none' } },
        )
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} data-pattern="none" className="px-6 md:px-12 lg:px-20 pt-24 md:pt-40 pb-16 md:pb-24">
      <div className="max-w-[1200px] mx-auto">
        <span data-outro-rule aria-hidden className="block h-px bg-t-border origin-left will-change-transform" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-12 pt-10 md:pt-14">
          {/* ---- Nombre, ubicación y qué hago ---- */}
          <div className="md:col-span-6">
            <h2 className="text-[clamp(2.6rem,7vw,6rem)] font-black tracking-[-0.04em] leading-[0.92] text-t-text">
              <RevealWords text={t('home.outro.name')} />
            </h2>
            <RevealBlock delay={0.15}>
              <p className="mt-5 text-base md:text-lg text-t-text-secondary">{t('home.outro.location')}</p>

              <ul className="mt-10 md:mt-14 max-w-[440px] border-t border-t-border-light/60">
                {SKILLS.map((key, i) => {
                  const label = t(key).replace(/^\./, '')
                  const link = i === SKILLS.length - 1
                  return (
                    <li key={key} className="flex items-baseline gap-4 py-3 border-b border-t-border-light/60">
                      <span aria-hidden className="font-mono text-[11px] text-t-text-tertiary">&mdash;</span>
                      {link ? (
                        <TransitionLink href="/mantenimiento" className="text-lg md:text-xl font-semibold text-t-accent hover:underline underline-offset-4">
                          {label}
                        </TransitionLink>
                      ) : (
                        <span className="text-lg md:text-xl font-semibold text-t-text">{label}</span>
                      )}
                    </li>
                  )
                })}
              </ul>
            </RevealBlock>
          </div>

          {/* ---- Bio corta y contacto ---- */}
          <RevealBlock delay={0.1} className="md:col-span-6 md:col-start-7 md:pt-3">
            <p className="text-[clamp(1.35rem,2.4vw,2rem)] font-medium tracking-[-0.015em] leading-[1.25] text-t-text">{t('home.outro.1')}</p>
            <div className="mt-8 space-y-5 text-base md:text-lg leading-relaxed text-t-text-secondary max-w-[56ch]">
              <p>{t('home.outro.2')}</p>
              <p>{t('home.outro.3')}</p>
            </div>

            <div className="mt-10 pt-6 border-t border-t-border-light/60 flex flex-wrap items-center gap-5">
              {/* Acá "aterriza" el botón flotante de contacto (ver contact-fab.tsx) */}
              <span data-fab-slot className="inline-flex invisible">
                <ContactButton />
              </span>
              <ActionButton href="/about" variant="outline">
                {t('home.outro.cta')}
              </ActionButton>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  )
}
