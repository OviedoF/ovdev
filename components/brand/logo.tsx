import type { SVGProps } from 'react'

/**
 * Marca "OV" — OV Studio.
 * Ligadura O + V: el brazo izquierdo de la V nace del borde de la O.
 * Monocromo: hereda `currentColor`, así funciona sobre cualquiera de los temas.
 *
 * - `<Logo />` sin `title` es decorativo (aria-hidden): usalo dentro de links que ya tienen aria-label.
 * - `<Logo title="OV Studio" />` se anuncia como imagen.
 */
export function Logo({ title, className, ...props }: SVGProps<SVGSVGElement> & { title?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={className}
      {...props}
    >
      {title && <title>{title}</title>}
      <circle cx="21" cy="34" r="13" stroke="currentColor" strokeWidth="8" />
      <path d="M34 16l11 34 11-34" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Marca + nombre, para footer, firmas, etc. */
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className="grid place-items-center w-9 h-9 rounded-xl bg-t-btn-bg text-t-btn-text">
        <Logo className="w-5 h-5" />
      </span>
      <span className="font-bold tracking-tight text-lg leading-none">OV Studio</span>
    </span>
  )
}

export default Logo
