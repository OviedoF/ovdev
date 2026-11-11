'use client'

import { useRef, type ReactNode } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Cpu,
  Globe,
  HardDrive,
  Hourglass,
  KeyRound,
  MemoryStick,
  MessageCircle,
  Minus,
  ShieldCheck,
  Unlock,
} from 'lucide-react'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import FAQItem from '@/components/FAQItem'
import PatternBg from '@/components/home/pattern-bg'
import TransitionLink from '@/components/transition-link'
import { ContactButton } from '@/components/contact-fab'
import { RevealWords, RevealBlock } from '@/components/home/reveal'
import { useTranslation } from '@/lib/i18n'
import { waLink } from '@/lib/site'
import { gsap, ScrollTrigger, useGSAP, EASE_OUT } from '@/lib/gsap'

/* ------------------------------------------------------------------ */
/* Datos                                                               */
/* ------------------------------------------------------------------ */

type PlanId = 'basic' | 'full' | 'growth'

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
  { id: 'full', price: 50, highlight: true, features: 8, specs: { cpu: '2 vCPU', ram: '4 GB DDR5', disk: '100 GB NVMe' } },
  { id: 'growth', price: 80, highlight: false, features: 7, specs: { cpu: '2 vCPU', ram: '4 GB DDR5', disk: '100 GB NVMe' } },
]

const COLS: { id: PlanId; k: 'b' | 'f' | 'g' }[] = [
  { id: 'basic', k: 'b' },
  { id: 'full', k: 'f' },
  { id: 'growth', k: 'g' },
]

const COMPARE_ROWS = 12

const TERM_ICONS: ReactNode[] = [
  <Unlock key="1" className="w-5 h-5" strokeWidth={1.75} />,
  <KeyRound key="2" className="w-5 h-5" strokeWidth={1.75} />,
  <Hourglass key="3" className="w-5 h-5" strokeWidth={1.75} />,
  <MessageCircle key="4" className="w-5 h-5" strokeWidth={1.75} />,
]

/* ------------------------------------------------------------------ */
/* Piezas                                                              */
/* ------------------------------------------------------------------ */

function Eyebrow({ n, text, className = '' }: { n: string; text: string; className?: string }) {
  return (
    <p className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-t-text-tertiary ${className}`}>
      <span className="font-mono text-t-accent">{n}</span>
      <span className="w-8 h-px bg-t-accent/60" />
      {text}
    </p>
  )
}

/** Celda de la comparativa: `yes` / `no` se dibujan como ícono, el resto como texto. */
function Cell({ value, strong }: { value: string; strong?: boolean }) {
  if (value === 'yes') {
    return (
      <span className="inline-grid place-items-center w-6 h-6 rounded-full bg-t-accent/15 text-t-accent">
        <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
      </span>
    )
  }
  if (value === 'no') {
    return (
      <span className="inline-grid place-items-center w-6 h-6 text-t-text-tertiary/60">
        <Minus className="w-3.5 h-3.5" strokeWidth={2} />
      </span>
    )
  }
  return <span className={strong ? 'text-t-text font-medium' : 'text-t-text-secondary'}>{value}</span>
}

/** Tarjeta de un plan. La del medio va resaltada como en el trío de preguntas del home. */
function PlanCard({ plan }: { plan: Plan }) {
  const { t } = useTranslation()
  const name = t(`mant.plan.${plan.id}.name`)
  const wa = waLink(t('mant.wa').replace('{plan}', name))

  const specs = [
    { icon: Cpu, label: plan.specs.cpu },
    { icon: MemoryStick, label: plan.specs.ram },
    { icon: HardDrive, label: plan.specs.disk },
  ]

  const times: [string, string][] = [
    [t('mant.times.down'), t(`mant.plan.${plan.id}.t.down`)],
    [t('mant.times.bug'), t(`mant.plan.${plan.id}.t.bug`)],
    [t('mant.times.tweak'), t(`mant.plan.${plan.id}.t.tweak`)],
  ]

  return (
    <article
      data-plan-card
      className={[
        'relative flex flex-col rounded-3xl p-7 md:p-9 opacity-0 will-change-transform',
        plan.highlight
          ? 'bg-t-card border border-t-accent/50 shadow-[0_20px_80px_-30px_var(--t-glow-strong)] lg:-my-4 lg:py-13'
          : 'border border-t-border-light/50 bg-t-card/20',
      ].join(' ')}
    >
      {plan.highlight && (
        <span className="absolute -top-3.5 left-7 md:left-9 px-3 py-1.5 rounded-full bg-t-accent text-t-bg text-[11px] font-semibold tracking-wide">
          {t('mant.plan.full.badge')}
        </span>
      )}

      {/* Nombre + para quién */}
      <h3 className="text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-[-0.02em] leading-[1.05]">{name}</h3>
      <p className="mt-3 text-sm md:text-[15px] text-t-text-secondary leading-relaxed min-h-[3.2em]">{t(`mant.plan.${plan.id}.for`)}</p>

      {/* Precio */}
      <div className="mt-7 flex items-baseline gap-1.5">
        <span className="text-sm font-semibold text-t-text-tertiary">USD</span>
        <span className="text-[clamp(2.8rem,5vw,3.8rem)] font-bold leading-none tracking-[-0.04em] tabular-nums text-t-text">{plan.price}</span>
        <span className="text-base text-t-text-tertiary">{t('mant.month')}</span>
      </div>

      {/* Servidor */}
      <div className="mt-7 rounded-2xl border border-t-border-light/40 bg-t-bg/40 p-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-t-text-tertiary mb-3">{t('mant.server')}</p>
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {specs.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2 text-[13px] font-mono text-t-text-secondary whitespace-nowrap">
              <Icon className="w-3.5 h-3.5 text-t-accent shrink-0" strokeWidth={1.75} />
              {label}
            </li>
          ))}
        </ul>
        <p className="mt-3 flex items-center gap-2 text-[11px] text-t-text-tertiary">
          <Globe className="w-3.5 h-3.5 text-t-accent/70 shrink-0" strokeWidth={1.75} />
          {t('mant.specs.unmetered')} · {t('mant.specs.dc')}
        </p>
      </div>

      {/* Incluye */}
      <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-t-text-tertiary">{t('mant.included')}</p>
      <ul className="mt-4 space-y-3.5 flex-1">
        {Array.from({ length: plan.features }, (_, i) => i + 1).map((n) => (
          <li key={n} className="flex items-start gap-3 text-[15px] leading-relaxed text-t-text-secondary">
            <span className="mt-[5px] grid place-items-center w-4 h-4 rounded-full bg-t-accent/15 text-t-accent shrink-0">
              <Check className="w-2.5 h-2.5" strokeWidth={3} />
            </span>
            <span>{t(`mant.plan.${plan.id}.f${n}`)}</span>
          </li>
        ))}
      </ul>

      {/* Tiempos */}
      <div className="mt-8 pt-6 border-t border-t-border-light/40">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-t-text-tertiary mb-3">{t('mant.times')}</p>
        <dl className="space-y-1.5">
          {times.map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-4 text-[13px]">
              <dt className="text-t-text-tertiary">{k}</dt>
              <dd className="text-t-text font-medium text-right">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* CTA */}
      <div className="mt-8 flex flex-col gap-3">
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className={[
            'group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:scale-[1.03]',
            plan.highlight ? 'bg-t-accent text-t-bg shadow-[0_16px_40px_-14px_var(--t-accent)]' : 'bg-t-btn-bg text-t-btn-text',
          ].join(' ')}
        >
          {t('mant.cta')}
          <ArrowUpRight className="w-4 h-4 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.2} />
        </a>
        <TransitionLink
          href="/contact"
          className="inline-flex items-center justify-center gap-2 text-sm text-t-text-secondary hover:text-t-accent transition-colors underline-offset-4 hover:underline"
        >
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

  useGSAP(
    () => {
      // Tarjetas: entran en stagger, como el trío del home
      gsap.fromTo(
        '[data-plan-card]',
        { opacity: 0, y: 48 },
        { opacity: 1, y: 0, duration: 1, ease: EASE_OUT, stagger: 0.15, scrollTrigger: { trigger: '[data-plan-grid]', start: 'top 80%', once: true } },
      )

      // Escalera de precios del hero
      gsap.fromTo(
        '[data-ladder]',
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE_OUT, stagger: 0.09, delay: 0.55 },
      )
      gsap.fromTo('[data-rule]', { scaleX: 0 }, { scaleX: 1, duration: 1, ease: EASE_OUT, stagger: 0.09, delay: 0.5 })

      // Filas de la comparativa y de "cuál te conviene"
      gsap.utils.toArray<HTMLElement>('[data-row]').forEach((row) => {
        gsap.fromTo(row, { autoAlpha: 0, x: -12 }, { autoAlpha: 1, x: 0, duration: 0.6, ease: EASE_OUT, scrollTrigger: { trigger: row, start: 'top 90%', once: true } })
      })

      // Reglas: pop en stagger
      gsap.fromTo(
        '[data-term]',
        { autoAlpha: 0, y: 24, scale: 0.97 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: EASE_OUT, stagger: 0.1, scrollTrigger: { trigger: '[data-terms]', start: 'top 80%', once: true } },
      )

      ScrollTrigger.refresh()
    },
    { scope: ref },
  )

  const chooseRows: { plan: PlanId; n: number }[] = [
    { plan: 'basic', n: 1 },
    { plan: 'full', n: 2 },
    { plan: 'growth', n: 3 },
  ]

  return (
    <main ref={ref} className="min-h-screen">
      <Navigation />
      <PatternBg />

      {/* ===================== HERO ===================== */}
      <section data-pattern="dots" className="px-6 md:px-12 lg:px-20 pt-32 md:pt-40 pb-16 md:pb-24">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-[1.25fr_0.75fr] gap-12 md:gap-16 items-end">
          <div>
            <Eyebrow n="01" text={t('mant.hero.label')} className="mb-8" />
            <h1 className="text-[clamp(2.6rem,6.5vw,5.2rem)] font-bold leading-[0.98] tracking-[-0.03em] text-t-text">
              <RevealWords text={t('mant.hero.title')} onScroll={false} delay={0.15} />
            </h1>
            <RevealBlock delay={0.5}>
              <p className="mt-8 text-lg md:text-xl text-t-text-secondary leading-relaxed max-w-[600px]">{t('mant.hero.sub')}</p>
              <p className="mt-6 inline-flex items-start gap-2.5 text-sm text-t-text-tertiary max-w-[520px]">
                <ShieldCheck className="w-4 h-4 text-t-accent shrink-0 mt-0.5" />
                {t('mant.hero.note')}
              </p>
            </RevealBlock>
          </div>

          {/* Escalera de precios */}
          <dl className="w-full md:max-w-[380px] md:ml-auto md:pt-6">
            {PLANS.map((p) => (
              <div key={p.id} className="relative py-4 md:py-5">
                <span data-rule aria-hidden className="absolute left-0 top-0 w-full h-px bg-t-border-light/50 origin-left" />
                <div data-ladder className="flex items-baseline justify-between gap-6 opacity-0 invisible">
                  <dt className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${p.highlight ? 'text-t-accent' : 'text-t-text-tertiary'}`}>
                    {t(`mant.plan.${p.id}.name`)}
                  </dt>
                  <dd className="text-sm md:text-[15px] font-medium text-t-text text-right tabular-nums">
                    USD {p.price}
                    <span className="text-t-text-tertiary">{t('mant.month')}</span>
                  </dd>
                </div>
              </div>
            ))}
            <span data-rule aria-hidden className="block w-full h-px bg-t-border-light/50 origin-left" />
          </dl>
        </div>
      </section>

      {/* ===================== PLANES ===================== */}
      <section data-pattern="cross" className="px-6 md:px-12 lg:px-20 py-12 md:py-20">
        <div className="max-w-[1200px] mx-auto">
          <div data-plan-grid className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {PLANS.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ===================== CUÁL TE CONVIENE ===================== */}
      <section data-pattern="grid" className="px-6 md:px-12 lg:px-20 py-20 md:py-32">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-10 md:gap-20">
          <div className="md:sticky md:top-28 md:self-start">
            <Eyebrow n="02" text={t('mant.choose.label')} className="mb-6" />
            <h2 className="text-[clamp(1.9rem,4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.025em] text-t-text">
              <RevealWords text={t('mant.choose.title')} />
            </h2>
            <RevealBlock>
              <p className="mt-5 text-base text-t-text-tertiary leading-relaxed max-w-[360px]">{t('mant.choose.sub')}</p>
            </RevealBlock>
          </div>
          <ol className="border-t border-t-border-light/40">
            {chooseRows.map(({ plan, n }) => (
              <li key={plan} data-row className="grid grid-cols-[1fr_auto] items-center gap-6 py-6 md:py-7 border-b border-t-border-light/40 opacity-0 invisible">
                <p className="text-lg md:text-xl text-t-text-secondary leading-snug">{t(`mant.choose.${n}`)}</p>
                <span
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide whitespace-nowrap ${
                    plan === 'full' ? 'bg-t-accent text-t-bg' : 'bg-t-accent/10 text-t-accent'
                  }`}
                >
                  {t(`mant.plan.${plan}.name`)}
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===================== COMPARATIVA ===================== */}
      <section data-pattern="diag" className="px-6 md:px-12 lg:px-20 py-20 md:py-32">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-10 md:mb-14">
            <Eyebrow n="03" text={t('mant.cmp.label')} className="mb-6" />
            <h2 className="text-[clamp(1.9rem,4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.025em] text-t-text">
              <RevealWords text={t('mant.cmp.title')} />
            </h2>
          </div>

          <div className="overflow-x-auto -mx-6 px-6 md:mx-0 md:px-0 theme-scrollbar">
            <table className="w-full min-w-[640px] text-sm border-collapse">
              <thead>
                <tr className="border-b border-t-border-light/50">
                  <th className="text-left py-4 pr-4 font-normal text-[11px] uppercase tracking-[0.2em] text-t-text-tertiary w-[34%]" />
                  {COLS.map(({ id }) => (
                    <th key={id} className="text-left py-4 px-4 align-bottom">
                      <span className={`block text-base md:text-lg font-bold tracking-tight ${id === 'full' ? 'text-t-accent' : 'text-t-text'}`}>
                        {t(`mant.plan.${id}.name`)}
                      </span>
                      <span className="block mt-0.5 text-xs text-t-text-tertiary tabular-nums">
                        USD {PLANS.find((p) => p.id === id)!.price}
                        {t('mant.month')}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: COMPARE_ROWS }, (_, i) => i + 1).map((r) => (
                  <tr key={r} data-row className="border-b border-t-border-light/30 opacity-0 invisible hover:bg-t-card/40 transition-colors">
                    <th scope="row" className="text-left py-4 pr-4 font-medium text-t-text">
                      {t(`mant.cmp.r${r}`)}
                    </th>
                    {COLS.map(({ id, k }) => (
                      <td key={id} className={`py-4 px-4 ${id === 'full' ? 'bg-t-card/30' : ''}`}>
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
      <section data-pattern="dots" className="px-6 md:px-12 lg:px-20 py-20 md:py-32">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-6 md:gap-20 items-end mb-10 md:mb-14">
            <div>
              <Eyebrow n="04" text={t('mant.terms.label')} className="mb-6" />
              <h2 className="text-[clamp(1.9rem,4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.025em] text-t-text">
                <RevealWords text={t('mant.terms.title')} />
              </h2>
            </div>
          </div>

          <div data-terms className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            {[1, 2, 3, 4].map((n, i) => (
              <div key={n} data-term className="rounded-2xl border border-t-border-light/40 bg-t-card/40 p-6 md:p-7 opacity-0 invisible">
                <span className="grid place-items-center w-10 h-10 rounded-xl bg-t-accent/10 text-t-accent">{TERM_ICONS[i]}</span>
                <h3 className="mt-5 text-lg md:text-xl font-bold tracking-tight text-t-text">{t(`mant.terms.${n}.title`)}</h3>
                <p className="mt-2 text-[15px] text-t-text-secondary leading-relaxed">{t(`mant.terms.${n}.desc`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== FAQ ===================== */}
      <section data-pattern="cross" className="px-6 md:px-12 lg:px-20 py-20 md:py-32">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-10 md:gap-20">
          <div className="md:sticky md:top-28 md:self-start">
            <Eyebrow n="05" text={t('mant.faq.label')} className="mb-6" />
            <h2 className="text-[clamp(1.9rem,4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.025em] text-t-text">
              <RevealWords text={t('mant.faq.title')} />
            </h2>
          </div>
          <RevealBlock delay={0.1}>
            <FAQItem question={t('mant.faq.q1')} answer={t('mant.faq.a1')} isOpen />
            <FAQItem question={t('mant.faq.q2')} answer={t('mant.faq.a2')} />
            <FAQItem question={t('mant.faq.q3')} answer={t('mant.faq.a3')} />
            <FAQItem question={t('mant.faq.q4')} answer={t('mant.faq.a4')} />
            <FAQItem question={t('mant.faq.q5')} answer={t('mant.faq.a5')} />
          </RevealBlock>
        </div>
      </section>

      {/* ===================== CTA ===================== */}
      <section data-pattern="none" className="px-6 md:px-12 lg:px-20 py-24 md:py-36">
        <div className="max-w-[820px] mx-auto text-center">
          <Eyebrow n="06" text={t('mant.final.label')} className="justify-center mb-6" />
          <h2 className="text-[clamp(2.4rem,6.5vw,5rem)] font-bold leading-[0.98] tracking-[-0.03em] text-t-text">
            <RevealWords text={t('mant.final.title')} />
          </h2>
          <RevealBlock>
            <p className="mt-6 text-base md:text-lg text-t-text-secondary max-w-[520px] mx-auto leading-relaxed">{t('mant.final.sub')}</p>
            <div className="mt-10 flex justify-center">
              {/* Acá aterriza el botón flotante de contacto */}
              <span data-fab-slot className="inline-flex invisible">
                <ContactButton />
              </span>
            </div>
          </RevealBlock>
        </div>
      </section>

      <Footer />
    </main>
  )
}
