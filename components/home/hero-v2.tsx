'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ArrowDown } from 'lucide-react'
import { useTranslation } from '@/lib/i18n'
import { useTheme, themes } from '@/lib/theme'
import { gsap, useGSAP, EASE_OUT } from '@/lib/gsap'
import { scrollTo } from '@/components/smooth-scroll'
import TransitionLink from '@/components/transition-link'
import ThemeVideo from '@/components/theme-video'
import AsciiVisual, { type AsciiScene } from '@/components/home/ascii-visual'

const SERVICES: { key: AsciiScene; n: string }[] = [
  { key: 'web', n: '01' },
  { key: 'mobile', n: '02' },
  { key: 'seo', n: '03' },
  { key: 'brand', n: '04' },
]

const CYCLE_MS = 4200
const CHAR_MS = 0.045

/** Reloj de Buenos Aires, en monoespaciada. */
function LocalTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('es-AR', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/Argentina/Buenos_Aires' })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 15000)
    return () => clearInterval(id)
  }, [])
  return <span className="tabular-nums">{time || '--:--'}</span>
}

/**
 * Hero: titular gigante con la palabra del servicio que se "tipea", lista numerada de
 * servicios (auto-cicla, se detiene al pasar el mouse), ilustración en caracteres que
 * cambia con el servicio, y fila de datos duros al pie.
 */
export default function HomeHeroV2() {
  const { t, locale } = useTranslation()
  const { theme } = useTheme()
  const current = themes.find((th) => th.code === theme)
  const ref = useRef<HTMLElement>(null)
  const wordRef = useRef<HTMLSpanElement>(null)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const introDone = useRef(false)

  const words = SERVICES.map((s) => t(`home.v2.word.${s.key}`))

  // Auto-ciclo de servicios
  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setActive((i) => (i + 1) % SERVICES.length), CYCLE_MS)
    return () => clearInterval(id)
  }, [paused])

  // Intro
  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: EASE_OUT }, delay: 0.25 })
      tl.fromTo('[data-meta]', { y: -10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08 })
        .fromTo('[data-line] > span', { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.12 }, 0.1)
        .fromTo('[data-item]', { x: -14, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, stagger: 0.07 }, 0.6)
        .fromTo('[data-desc], [data-ctas]', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 }, 0.9)
        .fromTo('[data-visual]', { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 1.2 }, 0.5)
        .fromTo('[data-stat]', { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.06 }, 1.1)
        .call(() => {
          introDone.current = true
        })
      gsap.to('[data-arrow]', { y: 5, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: -1 })

      // Parallax suave al scrollear
      gsap.to('[data-hero-inner]', {
        yPercent: -8,
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: ref }
  )

  // Tipeo de la palabra del servicio: borra la anterior y escribe la nueva
  useGSAP(
    () => {
      const el = wordRef.current!
      const next = words[active]
      const prev = el.textContent ?? ''
      const state = { n: prev.length }
      const tl = gsap.timeline()
      if (prev) {
        tl.to(state, {
          n: 0,
          duration: Math.min(0.5, prev.length * CHAR_MS * 0.6),
          ease: 'none',
          onUpdate: () => (el.textContent = prev.slice(0, Math.round(state.n))),
        })
      }
      tl.to(state, {
        n: next.length,
        duration: next.length * CHAR_MS,
        ease: 'none',
        onUpdate: () => (el.textContent = next.slice(0, Math.round(state.n))),
      })
      return () => {
        tl.kill()
      }
    },
    { dependencies: [active, locale], scope: ref }
  )

  const svc = SERVICES[active]

  return (
    <section ref={ref} data-pattern="none" className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden px-6 md:px-10 lg:px-14 pt-[calc(var(--nav-h)+2.5rem)] pb-10">
      {/* GIF del tema, apenas, detrás de la ilustración */}
      {current && (
        <div aria-hidden className="absolute inset-y-0 right-0 w-[60%] pointer-events-none opacity-[0.1] hidden md:block">
          <ThemeVideo theme={current} posterWidth={1280} className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, var(--t-bg) 0%, transparent 50%), linear-gradient(to bottom, var(--t-bg) 0%, transparent 35%, transparent 70%, var(--t-bg) 100%)' }} />
        </div>
      )}

      <div data-hero-inner className="relative w-full max-w-[1400px] mx-auto">
        {/* Meta */}
        <div className="flex flex-wrap items-center justify-between gap-y-2 font-mono text-[11px] tracking-[0.16em] uppercase text-t-text-tertiary">
          <span data-meta className="inline-flex items-center gap-2">
            <span className="relative inline-flex w-2 h-2">
              <span className="absolute inset-0 rounded-full bg-t-accent animate-ping opacity-60" />
              <span className="relative rounded-full w-2 h-2 bg-t-accent" />
            </span>
            {t('home.v2.meta.available')}
          </span>
          <span data-meta className="hidden sm:inline">
            {t('home.v2.meta.city')} · <LocalTime />
          </span>
          <span data-meta>{t('home.v2.meta.base')}</span>
        </div>

        {/* Titular */}
        <h1 className="mt-6 md:mt-8 font-black uppercase leading-[0.9] tracking-[-0.04em] text-[clamp(2.9rem,9.2vw,8.6rem)]">
          <div data-line className="overflow-hidden pb-[0.06em]">
            <span className="block">{t('home.v2.h1.a')}</span>
          </div>
          <div data-line className="overflow-hidden pb-[0.08em]">
            <span className="block">
              <span className="text-t-text-tertiary/60">{t('home.v2.h1.b')} </span>
              <span className="relative inline-block whitespace-nowrap">
                <span ref={wordRef} className="text-t-accent" />
                <span aria-hidden className="inline-block w-[0.08em] h-[0.8em] align-[-0.08em] ml-[0.05em] bg-t-accent animate-[hero-caret_1s_steps(1)_infinite]" />
              </span>
              <span className="sr-only">{words[active]}</span>
            </span>
          </div>
        </h1>

        {/* Cuerpo: lista + ilustración */}
        <div className="mt-6 md:mt-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-stretch">
          <div className="md:col-span-5 lg:col-span-4 flex flex-col">
            <ul className="flex flex-col" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
              {SERVICES.map((s, i) => {
                const on = i === active
                return (
                  <li key={s.key} data-item>
                    <button
                      type="button"
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => setActive(i)}
                      aria-pressed={on}
                      className={`group w-full flex items-baseline gap-4 py-2.5 text-left border-t border-t-border-light/60 transition-colors ${
                        on ? 'text-t-text' : 'text-t-text-tertiary hover:text-t-text-secondary'
                      }`}
                    >
                      <span className="font-mono text-[11px] tracking-[0.16em]">/{s.n}</span>
                      <span className="text-[1.05rem] md:text-[1.15rem] font-semibold tracking-tight">{t(`home.v2.svc.${s.key}`)}</span>
                      <span
                        className={`ml-auto w-1.5 h-1.5 rounded-full bg-t-accent transition-opacity duration-300 ${on ? 'opacity-100' : 'opacity-0'}`}
                      />
                    </button>
                    {/* Barra de progreso del ciclo */}
                    <div className="h-px bg-t-border-light/40">
                      <div
                        key={`${s.key}-${on}-${paused}`}
                        className="h-full bg-t-accent"
                        style={on && !paused ? { animation: `hero-progress ${CYCLE_MS}ms linear forwards` } : { width: on ? '100%' : '0%' }}
                      />
                    </div>
                  </li>
                )
              })}
            </ul>

            <p data-desc key={svc.key} className="mt-5 text-[15px] md:text-base leading-relaxed text-t-text-secondary max-w-[40ch] animate-[hero-fade_.5s_ease-out]">
              {t(`home.v2.desc.${svc.key}`)}
            </p>

            <div data-ctas className="mt-6 flex flex-wrap items-center gap-3">
              <TransitionLink
                href="/contact"
                className="group inline-flex items-center gap-2 pl-5 pr-4 h-12 rounded-full bg-t-btn-bg text-t-btn-text text-sm font-semibold tracking-wide transition-transform duration-300 hover:-translate-y-0.5"
              >
                {t('home.v2.cta.primary')}
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
              </TransitionLink>
              <TransitionLink
                href="/work"
                className="inline-flex items-center h-12 px-5 rounded-full border border-t-border text-sm font-semibold tracking-wide text-t-text hover:bg-t-card transition-colors"
              >
                {t('home.v2.cta.secondary')}
              </TransitionLink>
            </div>
          </div>

          <div data-visual className="md:col-span-7 lg:col-span-8 relative min-h-[280px] md:min-h-[320px]">
            {/* esquinas tipo visor */}
            {['top-0 left-0 border-t border-l', 'top-0 right-0 border-t border-r', 'bottom-0 left-0 border-b border-l', 'bottom-0 right-0 border-b border-r'].map((c) => (
              <span key={c} aria-hidden className={`absolute w-4 h-4 border-t-border-light ${c}`} />
            ))}
            <span className="absolute top-3 left-4 font-mono text-[10px] tracking-[0.18em] uppercase text-t-text-tertiary">
              /{svc.n} — {t(`home.v2.svc.${svc.key}`)}
            </span>
            <span className="absolute top-3 right-4 font-mono text-[10px] tracking-[0.18em] uppercase text-t-text-tertiary">{t('home.v2.visual.tag')}</span>
            <div className="absolute inset-x-3 top-9 bottom-3">
              <AsciiVisual scene={svc.key} />
            </div>
          </div>
        </div>

        {/* Datos duros */}
        <div className="mt-8 md:mt-10 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-5 border-t border-t-border-light/60 pt-5">
          {(['base', 'exp', 'reply', 'care'] as const).map((k, i) => (
            <div key={k} data-stat>
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-t-text-tertiary">
                0{i} — {t(`home.v2.stat.${k}.label`)}
              </p>
              <p className="mt-1.5 text-sm md:text-[15px] font-medium text-t-text">{t(`home.v2.stat.${k}.value`)}</p>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => scrollTo('#story')}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 text-t-text-tertiary hover:text-t-accent transition-colors hidden md:inline-flex"
        aria-label={t('home.hero.scroll')}
        title={t('home.hero.scroll')}
      >
        <ArrowDown data-arrow className="w-4 h-4" strokeWidth={1.5} />
      </button>
    </section>
  )
}
