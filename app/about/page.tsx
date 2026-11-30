'use client'

import { useRef } from 'react'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import FAQItem from '@/components/FAQItem'
import TransitionLink from '@/components/transition-link'
import ActionButton from '@/components/brand/action-button'
import { ContactButton } from '@/components/contact-fab'
import { RevealWords, RevealBlock } from '@/components/home/reveal'
import { useTranslation } from '@/lib/i18n'
import { gsap, ScrollTrigger, useGSAP, EASE_OUT } from '@/lib/gsap'
import JsonLd from '@/components/json-ld'
import { faqJsonLd } from '@/lib/seo'

/* ------------------------------------------------------------------ */
/* Piezas                                                              */
/* ------------------------------------------------------------------ */

/** Datos clave del hero: lista con reglas, dato a la izquierda y valor a la derecha. */
function Facts() {
  const { t } = useTranslation()
  const ref = useRef<HTMLDListElement>(null)
  useGSAP(
    () => {
      gsap.fromTo(ref.current!.querySelectorAll('[data-fact]'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE_OUT, stagger: 0.09, delay: 0.55 })
      gsap.fromTo(ref.current!.querySelectorAll('[data-rule]'), { scaleX: 0 }, { scaleX: 1, duration: 1, ease: EASE_OUT, stagger: 0.09, delay: 0.5 })
    },
    { scope: ref },
  )
  const facts: [string, string][] = [
    [t('aboutPage.fact.location.k'), t('aboutPage.fact.location.v')],
    [t('aboutPage.fact.exp.k'), t('aboutPage.fact.exp.v')],
    [t('aboutPage.fact.avail.k'), t('aboutPage.fact.avail.v')],
    [t('aboutPage.fact.reply.k'), t('aboutPage.fact.reply.v')],
  ]
  return (
    <dl ref={ref} className="w-full md:max-w-[400px] md:ml-auto md:pt-6">
      {facts.map(([k, v]) => (
        <div key={k} className="relative py-3.5 md:py-4">
          <span data-rule aria-hidden className="absolute left-0 top-0 w-full h-px bg-t-border-light/60 origin-left" />
          <div data-fact className="flex items-baseline justify-between gap-6 opacity-0 invisible">
            <dt className="flex items-baseline gap-4 text-[15px] text-t-text-secondary">
              <span aria-hidden className="font-mono text-[11px] text-t-text-tertiary">&mdash;</span>
              {k}
            </dt>
            <dd className="text-[15px] md:text-base font-semibold text-t-text text-right">{v}</dd>
          </div>
        </div>
      ))}
      <span data-rule aria-hidden className="block w-full h-px bg-t-border-light/60 origin-left" />
    </dl>
  )
}

const TECH = [
  { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP', 'React Native', 'Expo'] },
  { label: 'Backend', items: ['Node.js', 'Express', 'NestJS', 'GraphQL', 'REST APIs', 'WebSockets'] },
  { label: 'Datos', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Firebase', 'Prisma', 'Supabase'] },
  { label: 'Infra & tools', items: ['Docker', 'AWS', 'Vercel', 'GitHub Actions', 'Figma', 'Stripe'] },
]

/** Título de sección: solo el h2, sin rótulo arriba. */
function SectionTitle({ text, className = '' }: { text: string; className?: string }) {
  return (
    <h2 className={`text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-t-text ${className}`}>
      <RevealWords text={text} />
    </h2>
  )
}

/** Fila con regla que se dibuja al entrar; el contenido sube en stagger. */
function Rows({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`[&>[data-row]]:relative ${className}`}>{children}</div>
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function AboutPage() {
  const { t } = useTranslation()
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>('[data-row]').forEach((row) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 85%', once: true } })
        tl.fromTo(row.querySelector('[data-rule]'), { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power3.inOut' }).fromTo(
          row.querySelectorAll('[data-body]'),
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE_OUT, stagger: 0.08 },
          '-=0.7',
        )
      })
      gsap.utils.toArray<HTMLElement>('[data-end]').forEach((rule) => {
        gsap.fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power3.inOut', scrollTrigger: { trigger: rule, start: 'top 92%', once: true } })
      })
      ScrollTrigger.refresh()
    },
    { scope: ref },
  )

  const steps = [1, 2, 3, 4] as const
  const tags = [t('aboutPage.who.tag1'), t('aboutPage.who.tag2'), t('aboutPage.who.tag3')]

  return (
    <main ref={ref} className="min-h-screen">
      <Navigation />

      {/* ===================== HERO ===================== */}
      <section className="px-6 md:px-12 lg:px-20 pt-32 md:pt-40 pb-16 md:pb-28">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-[1.25fr_0.75fr] gap-12 md:gap-16 items-end">
          <div>
            <h1 className="text-[clamp(2.8rem,7vw,6rem)] font-black leading-[0.95] tracking-[-0.04em] text-t-text">
              <RevealWords text={t('aboutPage.hero.title')} onScroll={false} delay={0.15} />
            </h1>
            <RevealBlock delay={0.5}>
              <p className="mt-8 text-lg md:text-xl text-t-text-secondary leading-relaxed max-w-[560px]">{t('aboutPage.hero.subtitle')}</p>
              <div className="mt-9">
                <ActionButton href="/work" variant="outline">
                  {t('aboutPage.hero.work')}
                </ActionButton>
              </div>
            </RevealBlock>
          </div>
          <Facts />
        </div>
      </section>

      {/* ===================== QUIÉN SOY ===================== */}
      <section className="px-6 md:px-12 lg:px-20 py-14 md:py-32">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-12">
          <div className="md:col-span-5">
            <SectionTitle text={t('aboutPage.who.title')} />
            <RevealBlock delay={0.15}>
              <ul className="mt-10 max-w-[400px] border-t border-t-border-light/60">
                {tags.map((tag) => (
                  <li key={tag} className="flex items-baseline gap-4 py-3 border-b border-t-border-light/60">
                    <span aria-hidden className="font-mono text-[11px] text-t-text-tertiary">&mdash;</span>
                    <span className="text-[15px] md:text-base font-semibold text-t-text">{tag}</span>
                  </li>
                ))}
              </ul>
            </RevealBlock>
          </div>
          <RevealBlock delay={0.1} className="md:col-span-6 md:col-start-7">
            <div
              className="text-lg md:text-xl leading-relaxed text-t-text-secondary [&_b]:text-t-text [&_b]:font-semibold"
              dangerouslySetInnerHTML={{ __html: t('aboutPage.who.desc') }}
            />
          </RevealBlock>
        </div>
      </section>

      {/* ===================== HERRAMIENTAS ===================== */}
      <section className="px-6 md:px-12 lg:px-20 py-14 md:py-32">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-6 items-end mb-10 md:mb-14">
            <SectionTitle text={t('aboutPage.tech.title')} className="md:col-span-5" />
            <RevealBlock className="md:col-span-6 md:col-start-7">
              <p className="text-base md:text-lg text-t-text-secondary leading-relaxed max-w-[52ch]">{t('aboutPage.tech.sub')}</p>
            </RevealBlock>
          </div>

          <Rows>
            {TECH.map((cat) => (
              <div key={cat.label} data-row className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-2 py-6 md:py-7">
                <span data-rule aria-hidden className="absolute inset-x-0 top-0 h-px bg-t-border-light/60 origin-left" />
                <p data-body className="md:col-span-5 flex items-baseline gap-4 text-lg md:text-xl font-semibold text-t-text">
                  <span aria-hidden className="font-mono text-[11px] text-t-text-tertiary">&mdash;</span>
                  {cat.label}
                </p>
                <p data-body className="md:col-span-7 md:col-start-6 font-mono text-[13px] md:text-sm text-t-text-secondary leading-relaxed">
                  {cat.items.join('  ·  ')}
                </p>
              </div>
            ))}
            <span data-end aria-hidden className="block h-px bg-t-border-light/60 origin-left" />
          </Rows>
        </div>
      </section>

      {/* ===================== PROCESO ===================== */}
      <section className="px-6 md:px-12 lg:px-20 py-14 md:py-32">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-6 items-end mb-10 md:mb-14">
            <SectionTitle text={t('aboutPage.process.title')} className="md:col-span-5" />
            <RevealBlock className="md:col-span-6 md:col-start-7">
              <p className="text-base md:text-lg text-t-text-secondary leading-relaxed max-w-[52ch]">{t('aboutPage.process.sub')}</p>
            </RevealBlock>
          </div>

          <Rows>
            {steps.map((n) => (
              <div key={n} data-row className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-3 py-8 md:py-10">
                <span data-rule aria-hidden className="absolute inset-x-0 top-0 h-px bg-t-border-light/60 origin-left" />
                <h3 data-body className="md:col-span-5 text-[clamp(1.5rem,3vw,2.4rem)] font-bold tracking-[-0.025em] leading-[1.05] text-t-text">
                  {t(`aboutPage.process.card${n}.title`)}
                </h3>
                <p data-body className="md:col-span-6 md:col-start-7 md:pt-1 text-base md:text-lg text-t-text-secondary leading-relaxed max-w-[52ch]">
                  {t(`aboutPage.process.card${n}.desc`)}
                </p>
              </div>
            ))}
            <span data-end aria-hidden className="block h-px bg-t-border-light/60 origin-left" />
          </Rows>
        </div>
      </section>

      {/* ===================== PREGUNTAS ===================== */}
      <section className="px-6 md:px-12 lg:px-20 py-14 md:py-32">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-10">
          <div className="md:col-span-5 md:sticky md:top-28 md:self-start">
            <SectionTitle text={t('aboutPage.faq.title')} />
            <RevealBlock>
              <p className="mt-5 text-base md:text-lg text-t-text-secondary leading-relaxed max-w-[40ch]">{t('aboutPage.faq.subtitle')}</p>
              <TransitionLink href="/contact" className="mt-6 inline-flex items-baseline gap-3 text-[15px] font-semibold text-t-text hover:text-t-accent transition-colors">
                <span aria-hidden className="font-mono text-[11px] text-t-text-tertiary">&mdash;</span>
                {t('aboutPage.faq.more')}
              </TransitionLink>
            </RevealBlock>
          </div>
          <RevealBlock delay={0.1} className="md:col-span-7 md:col-start-6 border-t border-t-border-light/60">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <FAQItem key={n} question={t(`aboutPage.faq.q${n}`)} answer={t(`aboutPage.faq.a${n}`)} isOpen={n === 1} />
            ))}
            {/* Las preguntas de la home son un subconjunto de estas: el FAQPage va solo acá */}
            <JsonLd data={faqJsonLd([1, 2, 3, 4, 5, 6].map((n) => ({ q: t(`aboutPage.faq.q${n}`), a: t(`aboutPage.faq.a${n}`) })))} />
          </RevealBlock>
        </div>
      </section>

      {/* ===================== CIERRE ===================== */}
      <section className="px-6 md:px-12 lg:px-20 pt-24 md:pt-36 pb-16 md:pb-24">
        <div className="max-w-[1200px] mx-auto">
          <span data-end aria-hidden className="block h-px bg-t-border origin-left" />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-8 pt-10 md:pt-14">
            <h2 className="md:col-span-6 text-[clamp(2.6rem,7vw,6rem)] font-black leading-[0.95] tracking-[-0.04em] text-t-text">
              <RevealWords text={t('cta.title')} />
            </h2>
            <RevealBlock className="md:col-span-6 md:col-start-7 md:pt-3">
              <p className="text-lg md:text-xl text-t-text-secondary leading-relaxed max-w-[48ch]">{t('cta.desc')}</p>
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
