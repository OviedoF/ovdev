'use client'

import { useRef } from 'react'
import { useTranslation } from '@/lib/i18n'
import { gsap, ScrollTrigger, useGSAP, EASE_OUT } from '@/lib/gsap'
import ActionButton from '@/components/brand/action-button'
import RuledList from '@/components/home/ruled-list'
import AsciiVisual from '@/components/home/ascii-visual'

/** Cada línea de la charla: quién habla, su texto y cuánto scroll (vh) tarda en tipearse. */
type Line = { side: 'you' | 'me'; key: string; vh: number }

const LINES: Line[] = [
  { side: 'you', key: 'home.dialog.1', vh: 46 },
  { side: 'me', key: 'home.dialog.2', vh: 64 },
  { side: 'you', key: 'home.dialog.3', vh: 22 },
  { side: 'me', key: 'home.dialog.4', vh: 24 },
]
const PAUSE_VH = 10 // respiro entre líneas
const FOOT_VH = 22 // entran los puntos y el CTA
const HOLD_VH = 16
const TOTAL_VH = LINES.reduce((a, l) => a + l.vh + PAUSE_VH, 0) + FOOT_VH + HOLD_VH

const POINTS = ['home.dialog.point.1', 'home.dialog.point.2', 'home.dialog.point.3']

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
 * Una charla típica: la sección se fija y la conversación se tipea con el scroll, línea por
 * línea, con el cursor de la casa. A la derecha, un chat en ASCII donde los globos se van
 * escribiendo en sincronía con el texto. Al final entran los puntos y el CTA.
 */
export default function HomeDialog() {
  const { t } = useTranslation()
  const ref = useRef<HTMLElement>(null)
  /** Progreso de la charla (0..1); lo lee la escena ASCII del chat. */
  const chat = useRef(0)

  useGSAP(
    () => {
      const el = ref.current!
      const pinned = el.querySelector<HTMLElement>('[data-pinned]')!
      const rows = gsap.utils.toArray<HTMLElement>('[data-row]', el)
      const caret = el.querySelector<HTMLElement>('[data-caret]')!
      const foot = el.querySelector<HTMLElement>('[data-foot]')!
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      gsap.set(rows, { autoAlpha: 0, y: 14 })
      gsap.set(foot, { autoAlpha: 0, y: 16 })
      gsap.set(caret, { autoAlpha: 0 })

      // Fuera de pantalla, el bloque fijo se oculta para no gastar capas
      ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => gsap.set(pinned, { autoAlpha: self.isActive ? 1 : 0 }),
      })

      /** Pone el cursor al final del texto ya escrito de una línea. */
      const placeCaret = (textEl: HTMLElement) => {
        const range = document.createRange()
        range.selectNodeContents(textEl)
        const rects = range.getClientRects()
        const r = rects.length ? rects[rects.length - 1] : textEl.getBoundingClientRect()
        const p = pinned.getBoundingClientRect()
        gsap.set(caret, { x: r.right - p.left + 2, y: r.top - p.top, height: r.height || parseFloat(getComputedStyle(textEl).lineHeight) })
      }

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom bottom',
          scrub: reduced ? false : 0.4,
        },
      })

      rows.forEach((row, i) => {
        const line = LINES[i]
        const textEl = row.querySelector<HTMLElement>('[data-text]')!
        const full = textEl.dataset.full ?? ''
        const typed = { n: 0 }
        tl.addLabel(`line${i}`)
          .to(row, { autoAlpha: 1, y: 0, duration: 4, ease: 'power2.out' })
          .set(caret, { autoAlpha: 1 }, '<')
          .to(
            typed,
            {
              n: full.length,
              duration: line.vh - 4,
              onUpdate: () => {
                textEl.textContent = full.slice(0, Math.round(typed.n))
                placeCaret(textEl)
              },
            },
          )
          .to({}, { duration: PAUSE_VH })
        // el globo del chat ASCII se escribe a la par del texto
        tl.to(chat, { current: (i + 1) / LINES.length, duration: line.vh }, `line${i}`)
      })
      tl.to(caret, { autoAlpha: 0, duration: 3 })
        .to(foot, { autoAlpha: 1, y: 0, duration: FOOT_VH - 3, ease: 'power2.out' })
        .to({}, { duration: HOLD_VH })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} data-pattern="none" className="relative" style={{ height: `${TOTAL_VH + 100}vh` }}>
      <div data-pinned className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="relative h-full max-w-[1440px] mx-auto px-6 md:px-8 lg:px-12 pt-[calc(var(--nav-h)+28px)] pb-8 grid md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* ---- Charla tipeada ---- */}
          <div className="md:col-span-6 lg:col-span-6">
            <ol className="flex flex-col gap-5 md:gap-6">
              {LINES.map((line) => {
                const me = line.side === 'me'
                return (
                  <li key={line.key} data-row>
                    <p className={`leading-[1.3] tracking-[-0.015em] text-[clamp(1.1rem,1.9vw,1.7rem)] min-h-[1.3em] ${me ? 'font-semibold text-t-text' : 'font-normal text-t-text-secondary'}`}>
                      <span data-text data-full={t(line.key)} />
                    </p>
                  </li>
                )
              })}
            </ol>

            {/* Pie: puntos y CTA, al final de la charla */}
            <div data-foot className="mt-8 md:mt-10">
              <RuledList items={POINTS.map((k) => t(k))} />
              <div className="mt-5">
                <ActionButton href="/contact" variant="solid">
                  {t('home.dialog.cta')}
                </ActionButton>
              </div>
            </div>
          </div>

          {/* ---- Panel ASCII: el proyecto toma forma mientras hablamos ---- */}
          <div className="hidden md:block md:col-span-6 relative h-[64svh] min-h-[380px]">
            <Corners />
            <div className="absolute inset-3">
              <AsciiVisual scene="chat" progress={chat} />
            </div>
          </div>

          {/* Cursor de tipeo */}
          <span data-caret aria-hidden className="pointer-events-none absolute left-0 top-0 w-[2px] bg-t-accent animate-[hero-caret_1s_steps(1)_infinite]" />
        </div>
      </div>
    </section>
  )
}
