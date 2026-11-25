'use client'

import { useRef, useState } from 'react'
import { useTranslation } from '@/lib/i18n'
import { gsap, ScrollTrigger, useGSAP, EASE_OUT } from '@/lib/gsap'
import AsciiVisual, { type AsciiScene } from '@/components/home/ascii-visual'
import ActionButton from '@/components/brand/action-button'

const KEYS: AsciiScene[] = ['web', 'mobile', 'seo', 'brand']
/** Alto de scroll por servicio (vh) mientras la sección está fijada. */
const STEP_VH = 85

function Corners() {
  return (
    <>
      {['top-0 left-0 border-t border-l', 'top-0 right-0 border-t border-r', 'bottom-0 left-0 border-b border-l', 'bottom-0 right-0 border-b border-r'].map((c) => (
        <span key={c} aria-hidden className={`absolute w-4 h-4 border-t-border-light ${c}`} />
      ))}
    </>
  )
}

/**
 * Qué hacemos: cuatro palabras gigantes apiladas (Webs / Móvil / SEO / Marca).
 * En desktop la sección se fija y el scroll va "encendiendo" cada palabra; a la derecha,
 * el dibujo ASCII cambia de escena y aparece la descripción con los entregables.
 * En mobile cada servicio es un bloque: palabra, dibujo y texto.
 */
export default function HomeServices() {
  const { t } = useTranslation()
  const ref = useRef<HTMLElement>(null)
  const [scrollIdx, setScrollIdx] = useState(0)
  const [hoverIdx, setHoverIdx] = useState<number | null>(null)
  const active = hoverIdx ?? scrollIdx
  const key = KEYS[active]

  useGSAP(
    () => {
      const el = ref.current!
      const pinned = el.querySelector<HTMLElement>('[data-pinned]')
      if (!pinned) return

      // Entrada: eyebrow, frase y palabras suben con el "skew reveal" de la casa
      gsap.fromTo(
        '[data-reveal]',
        { yPercent: 110, skewY: 6, opacity: 0 },
        {
          yPercent: 0,
          skewY: 0,
          opacity: 1,
          duration: 1,
          ease: EASE_OUT,
          stagger: 0.07,
          scrollTrigger: { trigger: el, start: 'top 70%', toggleActions: 'play none none none' },
        },
      )
      gsap.fromTo(
        '[data-panel]',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: EASE_OUT, delay: 0.3, scrollTrigger: { trigger: el, start: 'top 70%', toggleActions: 'play none none none' } },
      )

      // Progreso: qué servicio está activo según cuánto se scrolleó la sección
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const i = Math.min(KEYS.length - 1, Math.floor(self.progress * KEYS.length))
          setScrollIdx((prev) => (prev === i ? prev : i))
        },
      })
      // Línea de progreso vertical y parallax leve del dibujo
      gsap.fromTo('[data-progress]', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.4 } })
      gsap.fromTo(
        '[data-visual]',
        { y: 36 },
        { y: -36, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.6 } },
      )
      // Fuera de pantalla, el bloque fijo se oculta para no gastar capas
      ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => gsap.set(pinned, { autoAlpha: self.isActive ? 1 : 0 }),
      })
    },
    { scope: ref },
  )

  const items = (k: AsciiScene) =>
    t(`home.svc.items.${k}`)
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean)

  return (
    <section id="services" ref={ref} data-pattern="none" className="relative">
      {/* ================= Desktop: sección fijada ================= */}
      <div className="hidden md:block" style={{ height: `${KEYS.length * STEP_VH + 30}vh` }}>
        <div data-pinned className="sticky top-0 h-[100svh] overflow-hidden">
          <div className="relative h-full max-w-[1440px] mx-auto px-8 lg:px-12 pt-[calc(var(--nav-h)+24px)] pb-10 flex flex-col">
            {/* Cabecera */}
            <div className="flex items-end justify-between gap-8 border-b border-t-border-light/60 pb-5">
              <p className="overflow-hidden">
                <span data-reveal className="block font-mono text-[11px] tracking-[0.2em] uppercase text-t-text-tertiary">
                  /02 — {t('home.svc.eyebrow')}
                </span>
              </p>
              <p className="overflow-hidden max-w-[44ch] text-right">
                <span data-reveal className="block text-[15px] lg:text-base leading-snug text-t-text-secondary">
                  {t('home.svc.title')}
                </span>
              </p>
            </div>

            <div className="relative flex-1 grid grid-cols-12 gap-8 lg:gap-12 items-stretch pt-6">
              {/* Palabras gigantes */}
              <ul className="col-span-7 lg:col-span-7 flex flex-col justify-center gap-1 lg:gap-2 select-none" onMouseLeave={() => setHoverIdx(null)}>
                {KEYS.map((k, i) => {
                  const on = i === active
                  return (
                    <li key={k} className="overflow-hidden">
                      <button
                        type="button"
                        data-reveal
                        onMouseEnter={() => setHoverIdx(i)}
                        onFocus={() => setHoverIdx(i)}
                        onBlur={() => setHoverIdx(null)}
                        onClick={() => {
                          const top = ref.current!.getBoundingClientRect().top + window.scrollY
                          const step = (ref.current!.offsetHeight - window.innerHeight) / KEYS.length
                          window.scrollTo({ top: top + step * i + 8, behavior: 'smooth' })
                        }}
                        className="group relative flex items-start gap-4 lg:gap-6 text-left w-full"
                        aria-pressed={on}
                      >
                        <span
                          className={`mt-[0.45em] font-mono text-[11px] lg:text-xs tracking-[0.18em] transition-colors duration-300 ${on ? 'text-t-accent' : 'text-t-text-tertiary/60'}`}
                        >
                          /0{i + 1}
                        </span>
                        <span
                          className="block font-black uppercase leading-[0.92] tracking-[-0.045em] text-[clamp(3.4rem,8.6vw,9rem)] transition-[color,transform] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]"
                          style={{
                            WebkitTextStroke: '1px var(--t-border-light)',
                            color: on ? 'var(--t-text)' : 'transparent',
                            transform: on ? 'translateX(0.08em)' : 'translateX(0)',
                          }}
                        >
                          {t(`home.svc.word.${k}`)}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>

              {/* Línea de progreso */}
              <div aria-hidden className="absolute left-[58.333%] top-6 bottom-0 w-px bg-t-border-light/50 -translate-x-1/2 hidden lg:block">
                <span data-progress className="absolute inset-0 bg-t-text origin-top" />
              </div>

              {/* Dibujo + descripción */}
              <div data-panel className="col-span-5 flex flex-col gap-5 justify-center">
                <div data-visual className="relative h-[42svh] min-h-[260px]">
                  <Corners />
                  <span className="absolute top-3 left-4 font-mono text-[10px] tracking-[0.18em] uppercase text-t-text-tertiary">
                    /0{active + 1} — {t(`home.v2.svc.${key}`)}
                  </span>
                  <div className="absolute inset-x-3 top-9 bottom-3">
                    <AsciiVisual scene={key} />
                  </div>
                </div>

                <div key={key} className="animate-[hero-fade_.5s_ease-out]">
                  <p className="text-[15px] lg:text-[17px] leading-relaxed text-t-text-secondary max-w-[46ch]">{t(`home.v2.desc.${key}`)}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {items(key).map((it) => (
                      <li key={it} className="px-3 py-1.5 rounded-full border border-t-border-light/70 text-[12px] lg:text-[13px] font-medium text-t-text">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Pie */}
            <div className="flex items-center justify-between gap-6 pt-6 border-t border-t-border-light/60">
              <p className="text-sm text-t-text-tertiary max-w-[52ch]">{t('home.svc.foot')}</p>
              <ActionButton href="/contact" variant="outline">
                {t('home.svc.cta')}
              </ActionButton>
            </div>
          </div>
        </div>
      </div>

      {/* ================= Mobile: bloques apilados ================= */}
      <div className="md:hidden px-6 pt-20 pb-16">
        <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-t-text-tertiary">/02 — {t('home.svc.eyebrow')}</p>
        <p className="mt-3 text-base leading-snug text-t-text-secondary">{t('home.svc.title')}</p>
        <ul className="mt-10 space-y-14">
          {KEYS.map((k, i) => (
            <li key={k} data-m-item>
              <p className="font-mono text-[11px] tracking-[0.18em] text-t-accent">/0{i + 1}</p>
              <h3 className="mt-1 font-black uppercase leading-[0.92] tracking-[-0.045em] text-[clamp(3rem,16vw,5rem)]">{t(`home.svc.word.${k}`)}</h3>
              <div className="relative mt-5 h-[240px]">
                <Corners />
                <div className="absolute inset-x-3 top-3 bottom-3">
                  <AsciiVisual scene={k} />
                </div>
              </div>
              <p className="mt-5 text-[15px] leading-relaxed text-t-text-secondary">{t(`home.v2.desc.${k}`)}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items(k).map((it) => (
                  <li key={it} className="px-3 py-1.5 rounded-full border border-t-border-light/70 text-[12px] font-medium text-t-text">
                    {it}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className="mt-14">
          <ActionButton href="/contact" variant="outline">
            {t('home.svc.cta')}
          </ActionButton>
        </div>
      </div>
    </section>
  )
}
