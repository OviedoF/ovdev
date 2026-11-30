'use client'

import { useRef, useState } from 'react'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import FAQItem from '@/components/FAQItem'
import TransitionLink from '@/components/transition-link'
import ActionButton from '@/components/brand/action-button'
import { ContactButton } from '@/components/contact-fab'
import { RevealWords, RevealBlock } from '@/components/home/reveal'
import { useTranslation } from '@/lib/i18n'
import { waLink } from '@/lib/site'
import { gsap, ScrollTrigger, useGSAP, EASE_OUT } from '@/lib/gsap'
import JsonLd from '@/components/json-ld'
import { faqJsonLd } from '@/lib/seo'

/* ------------------------------------------------------------------ */
/* Datos                                                               */
/* ------------------------------------------------------------------ */

type PlanId = 'basic' | 'full' | 'visibility' | 'growth'

type Plan = {
  id: PlanId
  price: number
  highlight: boolean
  features: number
  /** Specs del VPS. El tráfico y los data centers se traducen; estos son iguales en todos los idiomas. */
  specs: { cpu: string; ram: string; disk: string }
}

const PLANS: Plan[] = [
  { id: 'basic', price: 30, highlight: false, features: 7, specs: { cpu: '1 vCPU', ram: '2 GB DDR5', disk: '50 GB NVMe' } },
  { id: 'full', price: 50, highlight: true, features: 9, specs: { cpu: '2 vCPU', ram: '4 GB DDR5', disk: '100 GB NVMe' } },
  { id: 'visibility', price: 80, highlight: false, features: 6, specs: { cpu: '4 vCPU', ram: '8 GB DDR5', disk: '200 GB NVMe' } },
  { id: 'growth', price: 130, highlight: false, features: 7, specs: { cpu: '8 vCPU', ram: '16 GB DDR5', disk: '450 GB NVMe' } },
]

const COLS: { id: PlanId; k: 'b' | 'f' | 'v' | 'g' }[] = [
  { id: 'basic', k: 'b' },
  { id: 'full', k: 'f' },
  { id: 'visibility', k: 'v' },
  { id: 'growth', k: 'g' },
]

/** Orden de las filas de la comparativa (los números son las claves `mant.cmp.rN`). */
const COMPARE_ROWS = [1, 2, 3, 13, 4, 15, 5, 6, 7, 14, 17, 10, 8, 9, 16, 11, 12]

/* ------------------------------------------------------------------ */
/* Piezas                                                              */
/* ------------------------------------------------------------------ */

function SectionTitle({ text, className = '' }: { text: string; className?: string }) {
  return (
    <h2 className={`text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-t-text ${className}`}>
      <RevealWords text={text} />
    </h2>
  )
}

/** Celda de la comparativa: `yes` / `no` como signos en mono, el resto como texto. */
function Cell({ value, strong }: { value: string; strong?: boolean }) {
  if (value === 'yes') return <span className="font-mono text-t-accent">&#10003;</span>
  if (value === 'no') return <span className="font-mono text-t-text-tertiary/60">&mdash;</span>
  return <span className={strong ? 'text-t-text font-medium' : 'text-t-text-secondary'}>{value}</span>
}

/** Un plan como columna: nombre, para quién, precio, servidor, qué incluye, tiempos y botón. Separado por reglas, sin caja. */
function PlanColumn({ plan, open, onToggle }: { plan: Plan; open: boolean; onToggle: () => void }) {
  const { t } = useTranslation()
  const name = t(`mant.plan.${plan.id}.name`)
  const wa = waLink(t('mant.wa').replace('{plan}', name))

  const times: [string, string][] = [
    [t('mant.times.down'), t(`mant.plan.${plan.id}.t.down`)],
    [t('mant.times.bug'), t(`mant.plan.${plan.id}.t.bug`)],
    [t('mant.times.tweak'), t(`mant.plan.${plan.id}.t.tweak`)],
  ]

  return (
    <article data-plan className="relative flex flex-col pt-7 pb-2 lg:px-5 first:lg:pl-0 last:lg:pr-0 opacity-0 will-change-transform">
      <span aria-hidden className={`absolute inset-x-0 top-0 h-px ${plan.highlight ? 'bg-t-accent' : 'bg-t-border-light/60'}`} />

      <h3 className={`text-[clamp(1.8rem,2.6vw,2.3rem)] font-bold tracking-[-0.03em] leading-[1.02] ${plan.highlight ? 'text-t-accent' : 'text-t-text'}`}>{name}</h3>
      <p className="mt-3 text-[15px] md:text-base text-t-text-secondary leading-relaxed lg:min-h-[6em]">{t(`mant.plan.${plan.id}.for`)}</p>

      <p className="mt-7 flex items-baseline gap-1.5">
        <span className="text-sm text-t-text-tertiary">USD</span>
        <span className="text-[clamp(3rem,4.5vw,3.6rem)] font-black leading-none tracking-[-0.05em] tabular-nums text-t-text">{plan.price}</span>
        <span className="text-base text-t-text-tertiary">{t('mant.month')}</span>
      </p>

      <p className="mt-7 pt-4 border-t border-t-border-light/60 font-mono text-[12px] text-t-text-secondary leading-relaxed">
        {t('mant.server')}: {plan.specs.cpu} · {plan.specs.ram} · {plan.specs.disk}
        <br />
        {t('mant.specs.unmetered')} · {t('mant.specs.dc')}
      </p>

      {/* Línea corta siempre visible; el detalle completo se despliega con "Más información". */}
      <div className="mt-6 pt-4 border-t border-t-border-light/60 flex-1">
        <ul id={`plan-${plan.id}-features`} className="space-y-2.5">
          {Array.from({ length: plan.features }, (_, i) => i + 1).map((n) => (
            <li key={n} className="flex items-baseline gap-4 text-[15px] leading-relaxed text-t-text">
              <span aria-hidden className="font-mono text-[11px] text-t-text-tertiary">&mdash;</span>
              <span className="min-w-0">
                {t(`mant.plan.${plan.id}.s${n}`)}
                <span
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
                  aria-hidden={!open}
                >
                  <span className="overflow-hidden">
                    <span className="block pt-1 pb-1.5 text-[13px] leading-relaxed text-t-text-secondary">{t(`mant.plan.${plan.id}.f${n}`)}</span>
                  </span>
                </span>
              </span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`plan-${plan.id}-features`}
          className="mt-5 inline-flex items-baseline gap-2 text-sm text-t-text-secondary hover:text-t-accent transition-colors underline-offset-4 hover:underline"
        >
          <span aria-hidden className="font-mono text-[12px]">{open ? '−' : '+'}</span>
          {t(open ? 'mant.less' : 'mant.more')}
        </button>
      </div>

      <dl className="mt-6 pt-4 border-t border-t-border-light/60 space-y-1.5">
        {times.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-4 text-[13px]">
            <dt className="text-t-text-tertiary">{k}</dt>
            <dd className="text-t-text font-medium text-right">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 flex flex-wrap items-center gap-5">
        <ActionButton href={wa} target="_blank" rel="noopener noreferrer" variant={plan.highlight ? 'solid' : 'outline'}>
          {t('mant.cta')}
        </ActionButton>
        <TransitionLink href="/contact" className="text-sm text-t-text-secondary hover:text-t-accent transition-colors underline-offset-4 hover:underline">
          {t('mant.cta.ask')}
        </TransitionLink>
      </div>
    </article>
  )
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function MaintenancePlans() {
  const { t } = useTranslation()
  const ref = useRef<HTMLElement>(null)
  const [detailsOpen, setDetailsOpen] = useState(false)

  /** Abre o cierra el detalle de los cuatro planes juntos, así las columnas quedan parejas. */
  const toggleDetails = () => {
    setDetailsOpen((o) => !o)
    // La página cambia de alto: recalcular los disparadores de scroll cuando termina la transición.
    window.setTimeout(() => ScrollTrigger.refresh(), 350)
  }

  useGSAP(
    () => {
      gsap.fromTo(
        '[data-plan]',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: EASE_OUT, stagger: 0.12, scrollTrigger: { trigger: '[data-plan-grid]', start: 'top 80%', once: true } },
      )
      gsap.fromTo('[data-ladder]', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE_OUT, stagger: 0.09, delay: 0.55 })
      gsap.fromTo('[data-rule]', { scaleX: 0 }, { scaleX: 1, duration: 1, ease: EASE_OUT, stagger: 0.09, delay: 0.5 })

      gsap.utils.toArray<HTMLElement>('[data-row]').forEach((row) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 88%', once: true } })
        tl.fromTo(row.querySelector('[data-row-rule]'), { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'power3.inOut' }).fromTo(
          row.querySelectorAll('[data-body]'),
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.7, ease: EASE_OUT, stagger: 0.06 },
          '-=0.6',
        )
      })
      gsap.utils.toArray<HTMLElement>('[data-tr]').forEach((tr) => {
        gsap.fromTo(tr, { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, duration: 0.5, ease: EASE_OUT, scrollTrigger: { trigger: tr, start: 'top 92%', once: true } })
      })
      gsap.utils.toArray<HTMLElement>('[data-end]').forEach((rule) => {
        gsap.fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power3.inOut', scrollTrigger: { trigger: rule, start: 'top 92%', once: true } })
      })
      ScrollTrigger.refresh()
    },
    { scope: ref },
  )

  const chooseRows: { plan: PlanId; n: number }[] = [
    { plan: 'basic', n: 1 },
    { plan: 'full', n: 2 },
    { plan: 'visibility', n: 4 },
    { plan: 'growth', n: 3 },
  ]

  return (
    <main ref={ref} className="min-h-screen">
      <Navigation />

      {/* ===================== HERO ===================== */}
      <section className="px-6 md:px-12 lg:px-20 pt-32 md:pt-40 pb-16 md:pb-24">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-[1.25fr_0.75fr] gap-12 md:gap-16 items-end">
          <div>
            <h1 className="text-[clamp(2.6rem,6.5vw,5.4rem)] font-black leading-[0.95] tracking-[-0.04em] text-t-text">
              <RevealWords text={t('mant.hero.title')} onScroll={false} delay={0.15} />
            </h1>
            <RevealBlock delay={0.5}>
              <p className="mt-8 text-lg md:text-xl text-t-text-secondary leading-relaxed max-w-[600px]">{t('mant.hero.sub')}</p>
              <p className="mt-5 flex items-baseline gap-3 text-[15px] text-t-text-secondary max-w-[520px]">
                <span aria-hidden className="font-mono text-[11px] text-t-text-tertiary">&mdash;</span>
                {t('mant.hero.note')}
              </p>
            </RevealBlock>
          </div>

          {/* Escalera de precios */}
          <dl className="w-full md:max-w-[400px] md:ml-auto md:pt-6">
            {PLANS.map((p) => (
              <div key={p.id} className="relative py-3.5 md:py-4">
                <span data-rule aria-hidden className="absolute left-0 top-0 w-full h-px bg-t-border-light/60 origin-left" />
                <div data-ladder className="flex items-baseline justify-between gap-6 opacity-0 invisible">
                  <dt className={`flex items-baseline gap-4 text-[15px] md:text-base font-semibold ${p.highlight ? 'text-t-accent' : 'text-t-text'}`}>
                    <span aria-hidden className="font-mono text-[11px] text-t-text-tertiary">&mdash;</span>
                    {t(`mant.plan.${p.id}.name`)}
                  </dt>
                  <dd className="text-[15px] md:text-base font-semibold text-t-text text-right tabular-nums">
                    USD {p.price}
                    <span className="font-normal text-t-text-tertiary">{t('mant.month')}</span>
                  </dd>
                </div>
              </div>
            ))}
            <span data-rule aria-hidden className="block w-full h-px bg-t-border-light/60 origin-left" />
          </dl>
        </div>
      </section>

      {/* ===================== PLANES ===================== */}
      <section className="px-6 md:px-12 lg:px-20 py-12 md:py-20">
        <div className="max-w-[1200px] mx-auto">
          <div data-plan-grid className="grid grid-cols-1 lg:grid-cols-4 gap-y-12 lg:gap-y-0 lg:divide-x lg:divide-t-border-light/60">
            {PLANS.map((p) => (
              <PlanColumn key={p.id} plan={p} open={detailsOpen} onToggle={toggleDetails} />
            ))}
          </div>
        </div>
      </section>

      {/* ===================== CUÁL TE CONVIENE ===================== */}
      <section className="px-6 md:px-12 lg:px-20 py-14 md:py-32">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-10">
          <div className="md:col-span-5 md:sticky md:top-28 md:self-start">
            <SectionTitle text={t('mant.choose.title')} />
            <RevealBlock>
              {/* Definición en una frase ("X es…"): la que eligen Google y las IA para las búsquedas "qué es" */}
              <p className="mt-5 text-base md:text-lg text-t-text-secondary leading-relaxed max-w-[40ch]">{t('mant.def')}</p>
              <p className="mt-4 text-base md:text-lg text-t-text-secondary leading-relaxed max-w-[40ch]">{t('mant.choose.sub')}</p>
            </RevealBlock>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            {chooseRows.map(({ plan, n }) => (
              <div key={plan} data-row className="relative grid grid-cols-1 sm:grid-cols-[1fr_auto] items-baseline gap-x-8 gap-y-2 py-6 md:py-7">
                <span data-row-rule aria-hidden className="absolute inset-x-0 top-0 h-px bg-t-border-light/60 origin-left" />
                <p data-body className="text-lg md:text-xl text-t-text leading-snug">{t(`mant.choose.${n}`)}</p>
                <p data-body className={`flex items-baseline gap-3 text-[15px] md:text-base font-semibold whitespace-nowrap ${plan === 'full' ? 'text-t-accent' : 'text-t-text'}`}>
                  <span aria-hidden className="font-mono text-[11px] text-t-text-tertiary">&mdash;</span>
                  {t(`mant.plan.${plan}.name`)}
                </p>
              </div>
            ))}
            <span data-end aria-hidden className="block h-px bg-t-border-light/60 origin-left" />
          </div>
        </div>
      </section>

      {/* ===================== COMPARATIVA ===================== */}
      <section className="px-6 md:px-12 lg:px-20 py-14 md:py-32">
        <div className="max-w-[1200px] mx-auto">
          <SectionTitle text={t('mant.cmp.title')} className="mb-10 md:mb-14 max-w-[20ch]" />

          <div className="overflow-x-auto -mx-6 px-6 md:mx-0 md:px-0 theme-scrollbar">
            <table className="w-full min-w-[760px] text-sm border-collapse">
              <thead>
                <tr className="border-b border-t-border">
                  <th className="w-[28%]" />
                  {COLS.map(({ id }) => (
                    <th key={id} className="text-left py-4 px-4 align-bottom">
                      <span className={`block text-lg md:text-xl font-bold tracking-[-0.02em] ${id === 'full' ? 'text-t-accent' : 'text-t-text'}`}>{t(`mant.plan.${id}.name`)}</span>
                      <span className="block mt-0.5 font-mono text-[12px] text-t-text-tertiary tabular-nums">
                        USD {PLANS.find((p) => p.id === id)!.price}
                        {t('mant.month')}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((r) => (
                  <tr key={r} data-tr className="border-b border-t-border-light/60 opacity-0 invisible hover:bg-t-card/60 transition-colors">
                    <th scope="row" className="text-left py-4 pr-4 font-medium text-t-text">
                      <span className="flex items-baseline gap-4">
                        <span aria-hidden className="font-mono text-[11px] text-t-text-tertiary">&mdash;</span>
                        {t(`mant.cmp.r${r}`)}
                      </span>
                    </th>
                    {COLS.map(({ id, k }) => (
                      <td key={id} className="py-4 px-4">
                        <Cell value={t(`mant.cmp.r${r}.${k}`)} strong={id === 'full'} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ===================== REGLAS ===================== */}
      <section className="px-6 md:px-12 lg:px-20 py-14 md:py-32">
        <div className="max-w-[1200px] mx-auto">
          <SectionTitle text={t('mant.terms.title')} className="mb-10 md:mb-14" />
          <div>
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} data-row className="relative grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-3 py-8 md:py-10">
                <span data-row-rule aria-hidden className="absolute inset-x-0 top-0 h-px bg-t-border-light/60 origin-left" />
                <h3 data-body className="md:col-span-5 text-[clamp(1.5rem,3vw,2.4rem)] font-bold tracking-[-0.025em] leading-[1.05] text-t-text">{t(`mant.terms.${n}.title`)}</h3>
                <p data-body className="md:col-span-6 md:col-start-7 md:pt-1 text-base md:text-lg text-t-text-secondary leading-relaxed max-w-[52ch]">{t(`mant.terms.${n}.desc`)}</p>
              </div>
            ))}
            <span data-end aria-hidden className="block h-px bg-t-border-light/60 origin-left" />
          </div>
        </div>
      </section>

      {/* ===================== PREGUNTAS ===================== */}
      <section className="px-6 md:px-12 lg:px-20 py-14 md:py-32">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-10">
          <div className="md:col-span-5 md:sticky md:top-28 md:self-start">
            <SectionTitle text={t('mant.faq.title')} />
          </div>
          <RevealBlock delay={0.1} className="md:col-span-7 md:col-start-6 border-t border-t-border-light/60">
            {[1, 2, 3, 4, 5].map((n) => (
              <FAQItem key={n} question={t(`mant.faq.q${n}`)} answer={t(`mant.faq.a${n}`)} isOpen={n === 1} />
            ))}
            <JsonLd data={faqJsonLd([1, 2, 3, 4, 5].map((n) => ({ q: t(`mant.faq.q${n}`), a: t(`mant.faq.a${n}`) })))} />
          </RevealBlock>
        </div>
      </section>

      {/* ===================== CIERRE ===================== */}
      <section className="px-6 md:px-12 lg:px-20 pt-24 md:pt-36 pb-16 md:pb-24">
        <div className="max-w-[1200px] mx-auto">
          <span data-end aria-hidden className="block h-px bg-t-border origin-left" />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-8 pt-10 md:pt-14">
            <h2 className="md:col-span-6 text-[clamp(2.4rem,6vw,5rem)] font-black leading-[0.95] tracking-[-0.04em] text-t-text">
              <RevealWords text={t('mant.final.title')} />
            </h2>
            <RevealBlock className="md:col-span-6 md:col-start-7 md:pt-3">
              <p className="text-lg md:text-xl text-t-text-secondary leading-relaxed max-w-[48ch]">{t('mant.final.sub')}</p>
              <div className="mt-8">
                {/* Acá aterriza el botón flotante de contacto */}
                <span data-fab-slot className="inline-flex invisible">
                  <ContactButton />
                </span>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
