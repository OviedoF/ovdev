'use client'

import { useTranslation } from '@/lib/i18n'

/**
 * Cinta de palabras entre el hero y "Qué hacemos": dos filas que corren en sentidos
 * opuestos. La de arriba en negro sólido, la de abajo en contorno (mismo recurso que
 * las palabras inactivas de la sección siguiente). CSS puro: se pausa al hover y con
 * prefers-reduced-motion.
 */
export default function HomeMarquee() {
  const { t } = useTranslation()
  const words = t('home.marquee.words')
    .split('|')
    .map((w) => w.trim())
    .filter(Boolean)
  const half = Math.ceil(words.length / 2)
  const rows = [words.slice(0, half), words.slice(half)]

  return (
    <section aria-label={t('home.marquee.label')} data-pattern="none" className="relative py-10 md:py-14 border-y border-t-border-light/60 overflow-hidden select-none">
      {rows.map((row, r) => (
        <Row key={r} words={row} reverse={r === 1} outline={r === 1} />
      ))}
      {/* difuminado en los bordes para que las palabras entren y salgan suave */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-40" style={{ background: 'linear-gradient(to right, var(--t-bg), transparent)' }} />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-40" style={{ background: 'linear-gradient(to left, var(--t-bg), transparent)' }} />
    </section>
  )
}

function Row({ words, reverse, outline }: { words: string[]; reverse: boolean; outline: boolean }) {
  // Dos copias seguidas: la animación mueve el 50% y el bucle es invisible
  const track = [...words, ...words]
  return (
    <div className={`group flex w-max ${reverse ? 'mt-3 md:mt-4' : ''}`} style={{ animation: `marquee ${words.length * 4.5}s linear infinite ${reverse ? 'reverse' : ''}` }}>
      {track.map((w, i) => (
        <span key={i} aria-hidden={i >= words.length} className="flex items-center shrink-0">
          <span
            className="font-black uppercase leading-none tracking-[-0.04em] text-[clamp(2.4rem,6.4vw,6.4rem)] whitespace-nowrap"
            style={outline ? { WebkitTextStroke: '1px var(--t-text)', color: 'transparent' } : undefined}
          >
            {w}
          </span>
          <span aria-hidden className="mx-5 md:mx-8 w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-t-accent shrink-0" />
        </span>
      ))}
    </div>
  )
}
