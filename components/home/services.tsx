'use client'

import { useRef } from 'react'
import { useTranslation } from '@/lib/i18n'
import { gsap, ScrollTrigger, useGSAP, EASE_OUT } from '@/lib/gsap'
import AsciiVisual, { type AsciiScene } from '@/components/home/ascii-visual'
import ActionButton from '@/components/brand/action-button'
import RuledList from '@/components/home/ruled-list'

const KEYS: AsciiScene[] = ['web', 'mobile', 'seo', 'brand']

/**
 * Presupuesto de scroll (en vh) de cada pantalla mientras la sección está fijada.
 * Cada servicio ocupa un viewport entero; el scroll "reproduce" lo que pasa adentro.
 */
const WEB_ANIM_VH = 155 // cursor + click + resize del título
const HOLD_VH = 18 // pausa breve con la pantalla terminada, antes de pasar a la siguiente
const SWITCH_VH = 35 // cambio entre pantallas
const MOBILE_ANIM_VH = 120 // órbita de notificaciones alrededor del teléfono
const SEO_ANIM_VH = 108 // el gráfico crece y aparecen las métricas
const BRAND_ANIM_VH = 138 // letras sueltas → logo → cuadrícula → sistema
const SCROLL_VH =
  WEB_ANIM_VH + HOLD_VH + SWITCH_VH + MOBILE_ANIM_VH + HOLD_VH + SWITCH_VH + SEO_ANIM_VH + HOLD_VH + SWITCH_VH + BRAND_ANIM_VH + HOLD_VH

/** SEO: métricas flotantes, con su posición alrededor del panel y en qué momento del tramo aparecen. */
const SEO_METRICS = [
  { key: 'm1', pos: 'left-[-6%] top-[2%]', at: 22 },
  { key: 'm2', pos: 'right-[-6%] bottom-[16%]', at: 48 },
  { key: 'm3', pos: 'left-[10%] bottom-[-6%]', at: 74 },
] as const
/** Marca: etapas que aparecen como tarjetas flotantes, con posición y momento del tramo. */
const BRAND_STEPS = [
  { key: 'b1', pos: 'left-[-4%] top-[6%]', at: 20 },
  { key: 'b2', pos: 'left-[-6%] bottom-[22%]', at: 50 },
  { key: 'b3', pos: 'right-[0%] top-[0%]', at: 86 },
  { key: 'b4', pos: 'right-[0%] bottom-[-4%]', at: 112 },
] as const

/** Órbita de Móvil: semiejes (fracción del ancho/alto del escenario), inclinación y cuánto gira con el scroll. */
const ORBIT_RX = 0.36
const ORBIT_RY = 0.2
const ORBIT_TILT = (-14 * Math.PI) / 180
const ORBIT_TURN = 0.5 // vueltas durante el tramo de Móvil
const NOTIFS = ['n1', 'n2', 'n3', 'n4', 'n5', 'n6'] as const

/** Pesos y tamaño chico del título de Webs. El grande se calcula con el espacio real. */
const WEIGHT_SMALL = 300
const WEIGHT_BIG = 800
const SIZE_SMALL = (vw: number) => Math.min(56, Math.max(30, vw * 0.032))
const SIZE_BIG_CAP = 180
/** Ancho máximo del bloque de texto: deja lugar al dibujo que se corre a la derecha. */
const BLOCK_W = (slideW: number) => Math.min(slideW * 0.68, 1040)
/** Cuánto se corre el dibujo hacia el centro al inicio (fracción de su ancho) y cuánto se achica al final. */
const VISUAL_SHIFT = -0.3
const VISUAL_SCALE_END = 0.85

/** Cursor "de colaborador": flecha + etiqueta con nombre, como en una herramienta de diseño. */
function Cursor({ label }: { label: string }) {
  return (
    <div data-cursor-fake aria-hidden className="pointer-events-none absolute top-0 left-0 z-10 opacity-0">
      <svg width="22" height="26" viewBox="0 0 26 30" fill="none" className="drop-shadow-[0_1px_3px_rgba(0,0,0,.3)]">
        <path d="M2 2 L2 23 L7.5 18.2 L11.3 27 L15.3 25.3 L11.6 16.8 L19 16.4 Z" fill="var(--t-accent)" stroke="var(--t-bg)" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      <span className="absolute left-[18px] top-[20px] whitespace-nowrap rounded-[3px] bg-t-accent px-1.5 py-[2px] font-mono text-[10px] leading-none tracking-[0.08em] uppercase text-t-bg">
        {label}
      </span>
    </div>
  )
}

/** Esquinas del panel del dibujo. */
function Corners() {
  return (
    <>
      {['top-0 left-0 border-t border-l', 'top-0 right-0 border-t border-r', 'bottom-0 left-0 border-b border-l', 'bottom-0 right-0 border-b border-r'].map((c) => (
        <span key={c} aria-hidden className={`absolute w-4 h-4 border-t-border-light ${c}`} />
      ))}
    </>
  )
}

/** Marco de selección con las ocho manijas de redimensionar. */
function Handles() {
  const pos = [
    'top-0 left-0 -translate-x-1/2 -translate-y-1/2',
    'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2',
    'top-0 right-0 translate-x-1/2 -translate-y-1/2',
    'top-1/2 left-0 -translate-x-1/2 -translate-y-1/2',
    'top-1/2 right-0 translate-x-1/2 -translate-y-1/2',
    'bottom-0 left-0 -translate-x-1/2 translate-y-1/2',
    'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2',
    'bottom-0 right-0 translate-x-1/2 translate-y-1/2',
  ]
  return (
    <span data-frame aria-hidden className="pointer-events-none absolute -inset-x-2 -inset-y-1 border border-t-accent opacity-0">
      {pos.map((p, i) => (
        <span key={p} data-handle={i === 7 ? 'br' : undefined} className={`absolute w-[7px] h-[7px] bg-t-bg border border-t-accent ${p}`} />
      ))}
    </span>
  )
}

/**
 * Qué hacemos: una pantalla entera por servicio, fijada, y el scroll va pasando de una a otra.
 *
 * Webs: pantalla vacía con el título liviano y chico arriba a la izquierda. Entra un cursor con
 * etiqueta, hace click, aparece el marco de selección y arrastra la manija de abajo a la derecha:
 * el título crece y se pone en negrita (sin salirse de la mitad izquierda) y debajo se suma el
 * remate, con la última frase en itálica serif color acento.
 *
 * Móvil, SEO y Marca: por ahora son pantallas simples (palabra + descripción), a rediseñar.
 */
export default function HomeServices() {
  const { t } = useTranslation()
  const ref = useRef<HTMLElement>(null)
  /** Progreso (0..1) del tramo de SEO; lo anima el scroll y lo lee el gráfico ASCII. */
  const seoProgress = useRef(0)
  /** Progreso (0..1) del tramo de Marca; lo lee la escena ASCII que construye el logo. */
  const brandProgress = useRef(0)

  useGSAP(
    () => {
      const el = ref.current!
      const pinned = el.querySelector<HTMLElement>('[data-pinned]')!
      const slides = gsap.utils.toArray<HTMLElement>('[data-slide]', el)
      const web = slides[0]
      const block = el.querySelector<HTMLElement>('[data-web-block]')!
      const title = el.querySelector<HTMLElement>('[data-web-title]')!
      const frame = el.querySelector<HTMLElement>('[data-frame]')!
      const handle = el.querySelector<HTMLElement>('[data-handle="br"]')!
      const cursor = el.querySelector<HTMLElement>('[data-cursor-fake]')!
      const sub = el.querySelector<HTMLElement>('[data-web-sub]')!
      const subLines = gsap.utils.toArray<HTMLElement>('[data-web-sub] > span > span', el)
      const visual = el.querySelector<HTMLElement>('[data-web-visual]')!
      const extra = el.querySelector<HTMLElement>('[data-web-extra]')!
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      // Estado inicial: solo la primera pantalla visible, sin cursor ni remate
      gsap.set(slides, { autoAlpha: 0, y: 40 })
      gsap.set(web, { autoAlpha: 1, y: 0 })
      gsap.set(subLines, { yPercent: 110, opacity: 0 })
      // El remate no ocupa lugar hasta que el título crece: así los chips quedan pegados al título chico
      gsap.set(sub, { height: 0, overflow: 'hidden' })

      // Entrada del título chico (una sola vez, cuando la sección asoma)
      gsap.fromTo(
        '[data-reveal]',
        { yPercent: 110, skewY: 6, opacity: 0 },
        {
          yPercent: 0,
          skewY: 0,
          opacity: 1,
          duration: 1,
          ease: EASE_OUT,
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 70%', toggleActions: 'play none none none' },
        },
      )

      // Fuera de pantalla, el bloque fijo se oculta para no gastar capas
      ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => gsap.set(pinned, { autoAlpha: self.isActive ? 1 : 0 }),
      })

      // Posición de un nodo relativa a la pantalla de Webs (el cursor se mueve dentro de ella)
      const rel = (node: HTMLElement) => {
        const p = web.getBoundingClientRect()
        const r = node.getBoundingClientRect()
        return { x: r.left - p.left, y: r.top - p.top, w: r.width, h: r.height }
      }

      let tl: gsap.core.Timeline | undefined
      const build = () => {
        tl?.scrollTrigger?.kill()
        tl?.kill()
        const small = SIZE_SMALL(window.innerWidth)
        gsap.set(frame, { autoAlpha: 0 })
        gsap.set(cursor, { autoAlpha: 0, scale: 1 })
        // El dibujo arranca corrido hacia el centro, llenando la pantalla vacía
        gsap.set(visual, { xPercent: VISUAL_SHIFT * 100, scale: 1, transformOrigin: 'right center' })

        // Medidas con el título chico y liviano
        gsap.set(block, { fontSize: small, fontWeight: WEIGHT_SMALL })
        const t0 = rel(title)
        // Medidas en negrita: es más ancha, y es la que no puede pasarse del ancho del bloque
        gsap.set(block, { fontWeight: WEIGHT_BIG })
        const tb = rel(title)
        // La línea más ancha puede ser una del remate (está oculta, pero ocupa su ancho)
        // (son bloques y estiran al ancho del contenedor: se mide el texto con un Range)
        const textW = (node: HTMLElement) => {
          const r = document.createRange()
          r.selectNodeContents(node)
          return r.getBoundingClientRect().width
        }
        const widest = Math.max(tb.w, ...subLines.map(textW))
        gsap.set(block, { fontWeight: WEIGHT_SMALL })

        const cs = getComputedStyle(web)
        const slideW = web.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
        const availW = BLOCK_W(slideW)
        // Alto disponible para título + remate (4 líneas en total) sin tocar el borde inferior
        const availH = web.clientHeight - t0.y - 48 - extra.offsetHeight - 40
        const lines = 2 + subLines.length
        const big = Math.min(SIZE_BIG_CAP, small * (availW / widest), small * (availH / (tb.h * (lines / 2))))
        const ratio = big / small
        // Alto que va a ocupar el remate con el título grande (se abre durante el drag)
        gsap.set(block, { fontSize: big, fontWeight: WEIGHT_BIG })
        gsap.set(sub, { height: 'auto' })
        const subH = sub.offsetHeight
        gsap.set(sub, { height: 0 })
        gsap.set(block, { fontSize: small, fontWeight: WEIGHT_SMALL })

        // Puntos de referencia del cursor
        const start = { x: slideW * 0.55, y: web.clientHeight * 0.8 }
        const clickAt = { x: t0.x + t0.w * 0.45, y: t0.y + t0.h * 0.45 }
        const h0 = rel(handle)
        const grab = { x: h0.x + h0.w / 2, y: h0.y + h0.h / 2 }
        const drop = { x: t0.x + tb.w * ratio + 10, y: t0.y + tb.h * ratio + 6 }

        tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: reduced ? false : 0.5 },
        })

        // ---- Webs: cursor → click → marco → drag → título grande y negrita → remate ----
        tl.set(cursor, { x: start.x, y: start.y })
          .to(cursor, { autoAlpha: 1, duration: 6 })
          .to(cursor, { x: clickAt.x, y: clickAt.y, duration: 26, ease: 'power2.inOut' }, '<')
          .to(cursor, { scale: 0.8, duration: 4 })
          .to(cursor, { scale: 1, duration: 4 })
          .to(frame, { autoAlpha: 1, duration: 4 }, '<')
          .to(cursor, { x: grab.x, y: grab.y, duration: 16, ease: 'power2.inOut' })
          .to(cursor, { scale: 0.85, duration: 3 })
          .addLabel('drag')
          .to(block, { fontSize: big, fontWeight: WEIGHT_BIG, duration: 70, ease: 'power1.inOut' }, 'drag')
          .to(title, { color: 'var(--t-text)', letterSpacing: '-0.04em', duration: 70, ease: 'power1.inOut' }, 'drag')
          .to(sub, { height: subH, duration: 70, ease: 'power1.inOut' }, 'drag')
          .to(cursor, { x: drop.x, y: drop.y, duration: 70, ease: 'power1.inOut' }, 'drag')
          // El dibujo se corre al costado y se achica un poco para dejarle lugar al título
          .to(visual, { xPercent: 0, scale: VISUAL_SCALE_END, duration: 70, ease: 'power1.inOut' }, 'drag')
          .to(cursor, { scale: 1, duration: 3 })
          .to(frame, { autoAlpha: 0, duration: 8 })
          .to(cursor, { autoAlpha: 0, x: '+=60', y: '+=90', duration: 14, ease: 'power2.in' }, '<')
          .to(subLines, { yPercent: 0, opacity: 1, duration: 16, stagger: 6, ease: 'power3.out' }, '<+2')
        // El tramo de Webs dura exactamente WEB_ANIM_VH; después, pausa
        tl.to({}, { duration: Math.max(0, WEB_ANIM_VH - tl.duration()) })
        tl.to({}, { duration: HOLD_VH })

        // ---- Cambio de pantalla para el resto ----
        slides.slice(1).forEach((slide, i) => {
          const prev = slides[i]
          tl!
            .to(prev, { autoAlpha: 0, y: -40, duration: SWITCH_VH, ease: 'power2.inOut' })
            .fromTo(slide, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: SWITCH_VH, ease: 'power2.inOut' }, '<')
          if (slide.dataset.slide === 'mobile') mobileSegment(tl!)
          if (slide.dataset.slide === 'seo') seoSegment(tl!)
          if (slide.dataset.slide === 'brand') brandSegment(tl!)
          tl!.to({}, { duration: HOLD_VH })
        })
      }

      // ---- Móvil: el teléfono se endereza y las notificaciones salen de la pantalla a orbitarlo ----
      const stage = el.querySelector<HTMLElement>('[data-m-stage]')
      const phone = el.querySelector<HTMLElement>('[data-m-phone]')
      const cards = gsap.utils.toArray<HTMLElement>('[data-m-card]', el)
      const orbit = { t: 0 }
      /** Ubica cada tarjeta en la elipse según el giro actual; las de atrás quedan más chicas y detrás del teléfono. */
      const placeCards = () => {
        if (!stage) return
        const W = stage.clientWidth, H = stage.clientHeight
        const cx = W / 2, cy = H / 2
        cards.forEach((card, i) => {
          const a = (i / cards.length) * Math.PI * 2 + orbit.t * Math.PI * 2 * ORBIT_TURN
          const ex = Math.cos(a) * W * ORBIT_RX
          const ey = Math.sin(a) * H * ORBIT_RY
          const x = cx + ex * Math.cos(ORBIT_TILT) - ey * Math.sin(ORBIT_TILT)
          const y = cy + ex * Math.sin(ORBIT_TILT) + ey * Math.cos(ORBIT_TILT)
          const depth = (Math.sin(a) + 1) / 2 // 0 = atrás, 1 = adelante
          gsap.set(card, { x, y, scale: 0.72 + depth * 0.33, opacity: 0.35 + depth * 0.65, zIndex: depth > 0.5 ? 30 : 5 })
        })
      }
      const mobileSegment = (timeline: gsap.core.Timeline) => {
        if (!stage || !phone) return
        timeline
          .addLabel('mobile')
          .fromTo(phone, { rotateY: -22, rotateX: 6 }, { rotateY: -8, rotateX: 2, duration: MOBILE_ANIM_VH, ease: 'power1.out' }, 'mobile')
          .to(orbit, { t: 1, duration: MOBILE_ANIM_VH, onUpdate: placeCards }, 'mobile')
          // Las tarjetas "salen" del teléfono: arrancan en el centro y se abren a su lugar en la órbita
          .fromTo('[data-m-ring]', { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 30, ease: 'power2.out' }, 'mobile')
          .fromTo('[data-m-card-in]', { scale: 0.2, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 26, stagger: 5, ease: 'back.out(1.6)' }, 'mobile+=6')
      }
      placeCards()
      const ro = stage ? new ResizeObserver(placeCards) : null
      if (stage) ro!.observe(stage)

      // ---- SEO: el gráfico ASCII lee `seoProgress` en cada frame; las métricas aparecen en momentos fijos del tramo ----
      const seoSegment = (timeline: gsap.core.Timeline) => {
        seoProgress.current = 0
        timeline.addLabel('seo').to(seoProgress, { current: 1, duration: 100, ease: 'none' }, 'seo')
        SEO_METRICS.forEach((m) => {
          timeline.fromTo(`[data-s-metric="${m.key}"]`, { scale: 0.6, autoAlpha: 0, y: 12 }, { scale: 1, autoAlpha: 1, y: 0, duration: 12, ease: 'back.out(1.7)' }, `seo+=${m.at}`)
        })
        timeline.to({}, { duration: Math.max(0, SEO_ANIM_VH - 100) })
      }

      // ---- Marca: la escena ASCII lee `brandProgress`; las etapas aparecen como tarjetas en momentos fijos ----
      const brandSegment = (timeline: gsap.core.Timeline) => {
        brandProgress.current = 0
        timeline.addLabel('brand').to(brandProgress, { current: 1, duration: 130, ease: 'none' }, 'brand')
        BRAND_STEPS.forEach((b) => {
          timeline.fromTo(`[data-b-step="${b.key}"]`, { scale: 0.6, autoAlpha: 0, y: 12 }, { scale: 1, autoAlpha: 1, y: 0, duration: 12, ease: 'back.out(1.7)' }, `brand+=${b.at}`)
        })
        timeline.to({}, { duration: Math.max(0, BRAND_ANIM_VH - 130) })
      }

      build()
      // Al cambiar el tamaño de la ventana cambian las medidas del título: se rearma todo.
      // Se escucha 'refresh' (al terminar) y no 'refreshInit': un ScrollTrigger creado en medio
      // de un refresh no se posiciona hasta el próximo scroll y la pantalla queda en su estado inicial.
      // Y se rearma en el frame siguiente: ScrollTrigger sigue "en refresh" mientras avisa, y un trigger
      // creado ahí adentro no calcula su posición ni actualiza la timeline (queda todo en el estado inicial).
      let raf = 0
      const onRefresh = () => {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(() => {
          build()
          ScrollTrigger.update()
        })
      }
      ScrollTrigger.addEventListener('refresh', onRefresh)
      return () => {
        cancelAnimationFrame(raf)
        ScrollTrigger.removeEventListener('refresh', onRefresh)
        ro?.disconnect()
      }
    },
    { scope: ref },
  )

  const items = (k: AsciiScene) =>
    t(`home.svc.items.${k}`)
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean)

  const pad = 'px-6 md:px-8 lg:px-12 pt-[calc(var(--nav-h)+28px)]'

  return (
    <section id="services" ref={ref} data-pattern="none" className="relative" style={{ height: `${SCROLL_VH + 100}vh` }}>
      <div data-pinned className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="relative h-full w-full max-w-[1440px] mx-auto">
          {/* ================= Webs ================= */}
          <div data-slide className={`absolute inset-0 ${pad}`}>
            {/* Bloque de texto: título + remate comparten tamaño (se anima el font-size del bloque) */}
            <div data-web-block className="leading-[1.02]" style={{ fontSize: 36, fontWeight: WEIGHT_SMALL }}>
              <div className="relative inline-block">
                <h2 data-web-title className="text-[1em] font-[inherit] text-t-text-secondary tracking-[-0.02em] whitespace-nowrap">
                  <span className="block overflow-hidden">
                    <span data-reveal className="block">
                      {t('home.svc.web.t1')}
                    </span>
                  </span>{' '}
                  <span className="block overflow-hidden">
                    <span data-reveal className="block">
                      {t('home.svc.web.t2')}
                    </span>
                  </span>
                </h2>
                <Handles />
              </div>

              <p data-web-sub className="text-[1em] whitespace-nowrap">
                <span className="block overflow-hidden">
                  <span className="block font-[inherit] text-t-text tracking-[-0.04em]">{t('home.svc.web.s1')}</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="block font-serif italic font-normal text-[1.08em] tracking-[-0.01em] text-t-accent">{t('home.svc.web.s2')}</span>
                </span>
              </p>
            </div>

            {/* Debajo del texto: entregables y CTA (visibles desde el inicio) */}
            <div data-web-extra className="mt-8 md:mt-10">
              <RuledList items={items('web')} />
              <div className="mt-5">
                <ActionButton href="/contact" variant="solid">
                  {t('home.svc.cta')}
                </ActionButton>
              </div>
            </div>

            {/* Dibujo ASCII: al inicio ocupa el centro-derecha; con el drag se desplaza al borde */}
            <div
              data-web-visual
              className="hidden md:block absolute right-8 lg:right-12 top-[calc(var(--nav-h)+28px)] bottom-10 w-[34%] will-change-transform"
            >
              <Corners />
              <div className="absolute inset-3">
                <AsciiVisual scene="web" />
              </div>
            </div>

            <Cursor label={t('home.svc.web.cursor')} />
          </div>

          {/* ================= Móvil: título a la izquierda, teléfono con órbita de notificaciones a la derecha ================= */}
          <div data-slide="mobile" className={`absolute inset-0 ${pad} pb-10 grid md:grid-cols-12 gap-8 lg:gap-12 items-center`}>
            <div className="md:col-span-6 md:order-2">
              <h2 className="font-bold leading-[1.02] tracking-[-0.035em] text-[clamp(2rem,3.3vw,4rem)] text-t-text">
                {t('home.svc.mobile.t1')}{' '}
                <br />
                {t('home.svc.mobile.t2')}
              </h2>
              <p className="mt-6 text-[15px] md:text-[17px] leading-relaxed text-t-text-secondary max-w-[42ch]">{t('home.v2.desc.mobile')}</p>
              <RuledList
                className="mt-7"
                items={items('mobile')}
                facts={[
                  [t('home.svc.mobile.k1n'), t('home.svc.mobile.k1l')],
                  [t('home.svc.mobile.k2n'), t('home.svc.mobile.k2l')],
                ]}
              />
              <div className="mt-6">
                <ActionButton href="/contact" variant="solid">
                  {t('home.svc.cta')}
                </ActionButton>
              </div>
            </div>

            {/* Escenario: teléfono al centro, elipse y tarjetas que orbitan */}
            <div data-m-stage className="hidden md:block relative md:col-span-6 md:order-1 h-[72svh] min-h-[420px]" style={{ perspective: '1400px' }}>
              {/* Elipse de la órbita */}
              <svg data-m-ring aria-hidden className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <ellipse
                  cx="50"
                  cy="50"
                  rx={ORBIT_RX * 100}
                  ry={ORBIT_RY * 100}
                  transform={`rotate(${(ORBIT_TILT * 180) / Math.PI} 50 50)`}
                  fill="none"
                  stroke="var(--t-border-light)"
                  strokeWidth="1"
                  strokeDasharray="1.2 1.2"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {/* Teléfono: marco en CSS, pantalla en ASCII */}
              <div
                data-m-phone
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[clamp(200px,15vw,260px)] aspect-[9/19] rounded-[2.4rem] bg-t-text p-[7px] shadow-[0_40px_80px_-30px_rgba(0,0,0,.55)]"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="relative w-full h-full rounded-[2rem] bg-t-bg overflow-hidden">
                  <span aria-hidden className="absolute top-2.5 left-1/2 -translate-x-1/2 w-[34%] h-[14px] rounded-full bg-t-text" />
                  <div className="absolute inset-x-2 top-8 bottom-3">
                    <AsciiVisual scene="app" />
                  </div>
                </div>
              </div>

              {/* Notificaciones en órbita */}
              {NOTIFS.map((n) => (
                <div key={n} data-m-card className="absolute left-0 top-0 will-change-transform" style={{ translate: '-50% -50%' }}>
                  <div data-m-card-in className="flex items-center gap-2.5 rounded-xl border border-t-border-light/80 bg-t-bg/95 backdrop-blur px-3.5 py-2.5 shadow-[0_18px_40px_-20px_rgba(0,0,0,.45)]">
                    <span className="w-2 h-2 rounded-full bg-t-accent shrink-0" />
                    <span className="text-[13px] font-medium text-t-text whitespace-nowrap">{t(`home.svc.mobile.${n}`)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ================= SEO: título a la izquierda, gráfico que crece a la derecha ================= */}
          <div data-slide="seo" className={`absolute inset-0 ${pad} pb-10 grid md:grid-cols-12 gap-8 lg:gap-12 items-center`}>
            <div className="md:col-span-6">
              <h2 className="font-bold leading-[1.02] tracking-[-0.035em] text-[clamp(2rem,3.3vw,4rem)] text-t-text">
                {t('home.svc.seo.t1')}{' '}
                <br />
                {t('home.svc.seo.t2')}
              </h2>
              <p className="mt-6 text-[15px] md:text-[17px] leading-relaxed text-t-text-secondary max-w-[42ch]">{t('home.v2.desc.seo')}</p>
              <RuledList
                className="mt-7"
                items={items('seo')}
                facts={[
                  [t('home.svc.seo.k1n'), t('home.svc.seo.k1l')],
                  [t('home.svc.seo.k2n'), t('home.svc.seo.k2l')],
                ]}
              />
              <div className="mt-6">
                <ActionButton href="/contact" variant="solid">
                  {t('home.svc.cta')}
                </ActionButton>
              </div>
            </div>

            {/* Gráfico ASCII que crece con el scroll, con métricas flotantes alrededor */}
            <div className="hidden md:block md:col-span-6 relative">
              <div className="relative mx-auto w-[88%] h-[62svh] min-h-[380px]">
                <Corners />
                <div className="absolute inset-3">
                  <AsciiVisual scene="growth" progress={seoProgress} />
                </div>
                {SEO_METRICS.map((m) => (
                  <div key={m.key} data-s-metric={m.key} className={`absolute ${m.pos} z-10 opacity-0`}>
                    <div className="flex items-center gap-2.5 rounded-xl border border-t-border-light/80 bg-t-bg/95 backdrop-blur px-3.5 py-2.5 shadow-[0_18px_40px_-20px_rgba(0,0,0,.45)]">
                      <span className="w-2 h-2 rounded-full bg-t-accent shrink-0" />
                      <span className="font-black text-[1.35rem] leading-none tracking-[-0.03em] text-t-text">{t(`home.svc.seo.${m.key}n`)}</span>
                      <span className="text-[12px] leading-tight text-t-text-secondary whitespace-nowrap">{t(`home.svc.seo.${m.key}l`)}</span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-center text-[11px] uppercase tracking-[0.18em] text-t-text-tertiary">{t('home.svc.seo.note')}</p>
            </div>
          </div>

          {/* ================= Marca: título a la izquierda, logo que se construye a la derecha ================= */}
          <div data-slide="brand" className={`absolute inset-0 ${pad} pb-10 grid md:grid-cols-12 gap-8 lg:gap-12 items-center`}>
            <div className="md:col-span-6 md:order-2">
              <h2 className="font-bold leading-[1.02] tracking-[-0.035em] text-[clamp(2rem,3.3vw,4rem)] text-t-text">
                {t('home.svc.brand.t1')}{' '}
                <br />
                {t('home.svc.brand.t2')}
              </h2>
              <p className="mt-6 text-[15px] md:text-[17px] leading-relaxed text-t-text-secondary max-w-[42ch]">{t('home.v2.desc.brand')}</p>
              <RuledList
                className="mt-7"
                items={items('brand')}
                facts={[
                  [t('home.svc.brand.k1n'), t('home.svc.brand.k1l')],
                  [t('home.svc.brand.k2n'), t('home.svc.brand.k2l')],
                ]}
              />
              <div className="mt-6">
                <ActionButton href="/contact" variant="solid">
                  {t('home.svc.cta')}
                </ActionButton>
              </div>
            </div>

            {/* Logo que se construye con el scroll: letras sueltas, cuadrícula y sistema; etapas como tarjetas */}
            <div className="hidden md:block md:col-span-6 md:order-1 relative">
              <div className="relative mx-auto w-[88%] h-[62svh] min-h-[380px]">
                <Corners />
                <div className="absolute inset-3">
                  <AsciiVisual scene="brandBuild" progress={brandProgress} />
                </div>
                {BRAND_STEPS.map((b) => (
                  <div key={b.key} data-b-step={b.key} className={`absolute ${b.pos} z-10 opacity-0`}>
                    <div className="flex items-center gap-2.5 rounded-xl border border-t-border-light/80 bg-t-bg/95 backdrop-blur px-3.5 py-2.5 shadow-[0_18px_40px_-20px_rgba(0,0,0,.45)]">
                      <span className="w-2 h-2 rounded-full bg-t-accent shrink-0" />
                      <span className="text-[13px] font-medium text-t-text whitespace-nowrap">{t(`home.svc.brand.${b.key}`)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
