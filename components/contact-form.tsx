'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import emailjs from 'emailjs-com'
import { useTranslation } from '@/lib/i18n'
import { EMAIL, waLink } from '@/lib/site'
import { track } from '@vercel/analytics'
import ActionButton from '@/components/brand/action-button'
import { RevealWords, RevealBlock } from '@/components/home/reveal'
import { gsap, useGSAP, EASE_OUT } from '@/lib/gsap'

const TYPES = ['web', 'app', 'system', 'shop', 'other'] as const
const INTL_LOCALE: Record<string, string> = { es: 'es-AR', en: 'en-US', pt: 'pt-BR', fr: 'fr-FR', it: 'it-IT', de: 'de-DE', ja: 'ja-JP', zh: 'zh-CN' }

/* ------------------------------------------------------------------ */
/* Piezas                                                              */
/* ------------------------------------------------------------------ */

/** Hora local en Rafaela, actualizada cada medio minuto */
function LocalTime() {
  const { locale } = useTranslation()
  const [time, setTime] = useState('')
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat(INTL_LOCALE[locale] ?? 'es-AR', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/Argentina/Cordoba' })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 30_000)
    return () => clearInterval(id)
  }, [locale])
  return <span className="tabular-nums">{time || '--:--'}</span>
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  textarea = false,
  required = true,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
  placeholder: string
  textarea?: boolean
  required?: boolean
}) {
  const common =
    'peer w-full bg-transparent border-0 border-b border-t-border-light focus:border-t-accent px-0 py-3 text-lg md:text-xl text-t-text placeholder:text-t-text-tertiary/70 outline-none transition-colors duration-300 rounded-none'
  return (
    <label className="group block">
      <span className="block text-[15px] text-t-text-secondary group-focus-within:text-t-accent transition-colors">{label}</span>
      <span className="relative block">
        {textarea ? (
          <textarea required={required} rows={3} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={`${common} resize-none`} />
        ) : (
          <input required={required} type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={common} />
        )}
        {/* línea de acento que crece al enfocar */}
        <span className="pointer-events-none absolute left-0 bottom-0 h-px w-full bg-t-accent origin-left scale-x-0 peer-focus:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]" />
      </span>
    </label>
  )
}

/** Fila de contacto directo: etiqueta, valor y una nota a la derecha, sobre una regla. */
function DirectRow({ label, value, note, href, onClick, action }: { label: string; value: React.ReactNode; note?: React.ReactNode; href?: string; onClick?: () => void; action?: React.ReactNode }) {
  const inner = (
    <>
      <span aria-hidden className="font-mono text-[11px] text-t-text-tertiary transition-transform duration-300 group-hover:translate-x-1">&mdash;</span>
      <span className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
        <span className="text-[15px] text-t-text-secondary sm:w-[100px] shrink-0">{label}</span>
        <span className="text-lg md:text-xl font-semibold text-t-text group-hover:text-t-accent transition-colors truncate">{value}</span>
      </span>
      {note && <span className="hidden md:block text-sm text-t-text-tertiary whitespace-nowrap">{note}</span>}
      {action}
      {href && <ArrowUpRight className="w-4 h-4 self-center text-t-text-tertiary group-hover:text-t-accent transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" strokeWidth={2} />}
    </>
  )
  const cls = 'group flex items-baseline gap-4 py-4 md:py-5 border-b border-t-border-light/60'
  if (href) {
    const external = !href.startsWith('mailto:')
    return (
      <li>
        <a href={href} onClick={onClick} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className={cls}>
          {inner}
        </a>
      </li>
    )
  }
  return <li className={cls}>{inner}</li>
}

/* ------------------------------------------------------------------ */

export default function ContactForm() {
  const { t } = useTranslation()
  const ref = useRef<HTMLElement>(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [types, setTypes] = useState<string[]>([])
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [copied, setCopied] = useState(false)

  const toggleType = (k: string) => setTypes((prev) => (prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]))

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  const waHref = waLink(t('contact.wa.prefill'))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    const typeLabels = types.map((k) => t(`contact.type.${k}`)).join(', ')
    const templateParams = {
      from_name: form.name,
      reply_to: form.email,
      message: `${form.message}${typeLabels ? `\n\nTipo de proyecto: ${typeLabels}` : ''}\n\n- Enviado desde: ${form.email} - Nombre: ${form.name}`,
    }
    try {
      await emailjs.send('service_mvtkkak', 'template_fqqwbqv', templateParams, 'YW2ZRC_tFc7q8fORZ')
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
      setTypes([])
    } catch (err) {
      console.error('Error:', err)
      setStatus('error')
    }
  }

  useGSAP(
    () => {
      gsap.fromTo('[data-rule]', { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power3.inOut', stagger: 0.1, delay: 0.4 })
      if (status === 'sent') {
        gsap.fromTo('[data-success] > *', { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: EASE_OUT, stagger: 0.08 })
      }
    },
    { scope: ref, dependencies: [status] },
  )

  return (
    <section ref={ref} className="px-6 md:px-12 lg:px-20 pt-32 md:pt-40 pb-20 md:pb-32">
      <div className="max-w-[1200px] mx-auto">
        {/* ================= Título a todo el ancho ================= */}
        <h1 className="text-[clamp(2.8rem,8vw,7rem)] font-black leading-[0.92] tracking-[-0.04em] text-t-text max-w-[12ch]">
          <span className="block mb-5 font-mono font-normal tracking-[0.14em] leading-snug text-[11px] md:text-xs uppercase text-t-text-tertiary max-w-none">
            {t('contact.hero.eyebrow')}
          </span>{' '}
          <RevealWords text={t('contact.hero.line1') + ' ' + t('contact.hero.line2')} onScroll={false} delay={0.1} />
        </h1>
        <RevealBlock delay={0.4}>
          <p className="mt-8 text-lg md:text-xl text-t-text-secondary leading-relaxed max-w-[48ch]">{t('contact.hero.desc')}</p>
        </RevealBlock>

        <span data-rule aria-hidden className="block h-px bg-t-border origin-left mt-12 md:mt-16" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-14 pt-10 md:pt-14">
          {/* ================= IZQUIERDA: vías directas ================= */}
          <RevealBlock delay={0.5} className="md:col-span-5">
            <p className="text-[15px] md:text-base text-t-text-secondary">
              {t('contact.info.available')}. {t('contact.info.response')}.
            </p>
            <ul className="mt-8 border-t border-t-border-light/60">
              <DirectRow label="WhatsApp" value="+54 3492 621665" note={t('contact.wa.sub')} href={waHref} onClick={() => track('whatsapp_click', { page: 'contact' })} />
              <DirectRow
                label="Email"
                value={<a href={`mailto:${EMAIL}`} className="hover:text-t-accent transition-colors">{EMAIL}</a>}
                action={
                  <button type="button" onClick={copyEmail} className={`shrink-0 font-mono text-[11px] transition-colors ${copied ? 'text-t-accent' : 'text-t-text-tertiary hover:text-t-accent'}`}>
                    {copied ? t('contact.email.copied') : t('contact.email.copy')}
                  </button>
                }
              />
              <DirectRow
                label={t('contact.info.location')}
                value="Rafaela, Argentina"
                action={
                  <span className="shrink-0 font-mono text-[11px] text-t-text-tertiary">
                    {t('contact.time')} <LocalTime />
                  </span>
                }
              />
            </ul>
          </RevealBlock>

          {/* ================= DERECHA: formulario ================= */}
          <RevealBlock delay={0.6} className="md:col-span-7 md:col-start-6 lg:col-span-6 lg:col-start-7">
            {status === 'sent' ? (
              <div data-success className="py-6">
                <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-bold tracking-[-0.03em] leading-[1.02] text-t-text">{t('contact.success.title')}</h2>
                <p className="mt-4 text-lg text-t-text-secondary leading-relaxed max-w-[40ch]">{t('contact.success.desc')}</p>
                <button type="button" onClick={() => setStatus('idle')} className="mt-8 inline-flex items-baseline gap-3 text-[15px] font-semibold text-t-text hover:text-t-accent transition-colors">
                  <span aria-hidden className="font-mono text-[11px] text-t-text-tertiary">&mdash;</span>
                  {t('contact.form.again')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.05] text-t-text">{t('contact.form.title')}</h2>
                <p className="mt-3 text-base md:text-lg text-t-text-secondary">{t('contact.form.subtitle')}</p>

                {/* Tipo de proyecto */}
                <div className="mt-9">
                  <p className="text-[15px] text-t-text-secondary mb-3">{t('contact.type.label')}</p>
                  <div className="flex flex-wrap gap-x-6 gap-y-2">
                    {TYPES.map((k) => {
                      const on = types.includes(k)
                      return (
                        <button
                          key={k}
                          type="button"
                          onClick={() => toggleType(k)}
                          aria-pressed={on}
                          className={`group inline-flex items-baseline gap-3 py-1 text-base md:text-lg transition-colors ${on ? 'text-t-accent font-semibold' : 'text-t-text hover:text-t-accent'}`}
                        >
                          <span aria-hidden className={`font-mono text-[11px] transition-all duration-300 ${on ? 'text-t-accent' : 'text-t-text-tertiary group-hover:translate-x-0.5'}`}>
                            {on ? '+' : '—'}
                          </span>
                          <span className={`underline-offset-[6px] decoration-1 ${on ? 'underline decoration-t-accent' : ''}`}>{t(`contact.type.${k}`)}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="mt-10 grid sm:grid-cols-2 gap-x-10 gap-y-8">
                  <Field label={t('contact.form.name')} placeholder={t('contact.form.name.placeholder')} value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
                  <Field label={t('contact.form.email')} type="email" placeholder={t('contact.form.email.placeholder')} value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
                  <div className="sm:col-span-2">
                    <Field label={t('contact.form.message')} textarea placeholder={t('contact.form.message.placeholder')} value={form.message} onChange={(v) => setForm({ ...form, message: v })} />
                  </div>
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-5">
                  <p className="text-sm text-t-text-tertiary max-w-[32ch]">{t('contact.form.note')}</p>
                  <ActionButton type="submit" variant="solid" disabled={status === 'sending'}>
                    {status === 'sending' ? t('contact.form.sending') : t('contact.form.submit')}
                  </ActionButton>
                </div>
                {status === 'error' && <p className="mt-4 text-sm text-t-accent">{t('contact.form.error')}</p>}
              </form>
            )}
          </RevealBlock>
        </div>
      </div>
    </section>
  )
}
