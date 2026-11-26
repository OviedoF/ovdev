'use client'

import { useRef, type ReactNode, type MouseEvent, type CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import TransitionLink from '@/components/transition-link'
import { gsap } from '@/lib/gsap'

type Variant = 'solid' | 'outline' | 'ghost'

type Props = {
  children: ReactNode
  href?: string
  onClick?: (e: MouseEvent<HTMLElement>) => void
  type?: 'button' | 'submit'
  variant?: Variant
  /** Ícono a la derecha. `false` lo saca; por defecto es la flecha. */
  icon?: ReactNode | false
  size?: 'md' | 'lg'
  className?: string
  disabled?: boolean
  'aria-label'?: string
  target?: string
  rel?: string
}

const BASE = {
  solid: 'bg-t-btn-bg text-t-btn-text border border-t-btn-bg',
  outline: 'bg-transparent text-t-text border border-t-border',
  ghost: 'bg-t-card text-t-text border border-transparent',
}
/** Color del relleno que crece desde el mouse y del texto una vez cubierto. */
const FILL = {
  // `hover:` y no `group-hover:`: en Tailwind v4 group-hover solo alcanza a los descendientes del .group
  solid: { fill: 'bg-t-bg', text: 'hover:text-t-text' },
  outline: { fill: 'bg-t-btn-bg', text: 'hover:text-t-btn-text' },
  ghost: { fill: 'bg-t-btn-bg', text: 'hover:text-t-btn-text' },
}

/**
 * Botón de acción con tres detalles al hover:
 *  - un relleno circular que nace donde entró el mouse,
 *  - el texto se desliza hacia arriba y entra la copia de abajo,
 *  - el botón se imanta levemente hacia el mouse y la flecha gira.
 * Con `href` navega con la transición de página; si no, es un <button>.
 */
export default function ActionButton({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'solid',
  icon,
  size = 'md',
  className = '',
  disabled,
  ...rest
}: Props) {
  const ref = useRef<HTMLElement>(null)
  const xTo = useRef<ReturnType<typeof gsap.quickTo> | null>(null)
  const yTo = useRef<ReturnType<typeof gsap.quickTo> | null>(null)

  const setOrigin = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - r.left}px`)
    el.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  const onEnter = (e: MouseEvent<HTMLElement>) => {
    setOrigin(e)
    const el = ref.current
    if (!el) return
    xTo.current ??= gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' })
    yTo.current ??= gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' })
  }
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current
    if (!el || !xTo.current || !yTo.current) return
    const r = el.getBoundingClientRect()
    // imán: hasta 6px hacia el mouse
    xTo.current(((e.clientX - r.left) / r.width - 0.5) * 12)
    yTo.current(((e.clientY - r.top) / r.height - 0.5) * 10)
  }
  const onLeave = (e: MouseEvent<HTMLElement>) => {
    setOrigin(e)
    xTo.current?.(0)
    yTo.current?.(0)
  }

  const h = size === 'lg' ? 'h-14 px-7 text-[15px]' : 'h-12 px-6 text-sm'
  const cls = `group relative isolate inline-flex items-center justify-center gap-2.5 rounded-full font-semibold tracking-wide overflow-hidden select-none transition-[color,box-shadow] duration-300 ease-out ${BASE[variant]} ${FILL[variant].text} ${h} ${
    disabled ? 'opacity-50 pointer-events-none' : 'hover:shadow-[0_14px_30px_-16px_rgba(0,0,0,.45)]'
  } ${className}`

  const inner = (
    <>
      {/* relleno que crece desde el punto de entrada del mouse */}
      <span
        aria-hidden
        style={{ left: 'var(--x, 50%)', top: 'var(--y, 50%)' }}
        className={`absolute -z-10 w-[240%] aspect-square rounded-full -translate-x-1/2 -translate-y-1/2 scale-0 group-hover:scale-100 transition-transform duration-[560ms] ease-[cubic-bezier(.2,.8,.2,1)] ${FILL[variant].fill}`}
      />
      {/* texto en dos copias: la de arriba sube y entra la de abajo */}
      <span className="relative block overflow-hidden leading-none">
        <span className="block transition-transform duration-[420ms] ease-[cubic-bezier(.76,0,.24,1)] group-hover:-translate-y-[120%]">{children}</span>
        <span aria-hidden className="absolute left-0 top-0 block translate-y-[120%] transition-transform duration-[420ms] ease-[cubic-bezier(.76,0,.24,1)] group-hover:translate-y-0">
          {children}
        </span>
      </span>
      {icon !== false && (
        <span className="relative grid place-items-center w-4 h-4 overflow-hidden">
          {icon ?? (
            <>
              <ArrowUpRight className="absolute w-4 h-4 transition-transform duration-[420ms] ease-[cubic-bezier(.76,0,.24,1)] group-hover:translate-x-full group-hover:-translate-y-full" strokeWidth={2} />
              <ArrowUpRight className="absolute w-4 h-4 -translate-x-full translate-y-full transition-transform duration-[420ms] ease-[cubic-bezier(.76,0,.24,1)] group-hover:translate-x-0 group-hover:translate-y-0" strokeWidth={2} />
            </>
          )}
        </span>
      )}
    </>
  )

  const style: CSSProperties = { willChange: 'transform' }

  if (href) {
    return (
      <TransitionLink
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onClick={onClick}
        onMouseEnter={onEnter}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={cls}
        style={style}
        {...rest}
      >
        {inner}
      </TransitionLink>
    )
  }
  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      onMouseEnter={onEnter}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={cls}
      style={style}
      disabled={disabled}
      {...rest}
    >
      {inner}
    </button>
  )
}
