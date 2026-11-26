'use client'

import { forwardRef, type AnchorHTMLAttributes, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { usePageTransition } from '@/lib/transition-context'

interface TransitionLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string
  children: React.ReactNode
}

/**
 * Link con transición de página. Prefetchea la ruta al pasar el mouse o tocar
 * (antes del click) para que el cambio sea instantáneo cuando se destapan los paneles.
 */
const TransitionLink = forwardRef<HTMLAnchorElement, TransitionLinkProps>(function TransitionLink(
  { href, children, onClick, onMouseEnter, onTouchStart, ...props },
  ref
) {
  const { navigateTo, stage } = usePageTransition()
  const router = useRouter()

  const prefetch = useCallback(() => {
    if (href.startsWith('/')) router.prefetch(href)
  }, [router, href])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Dejar que el navegador maneje nueva pestaña / modificadores
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    // Enlaces externos (WhatsApp, mailto, etc.): sin transición, los maneja el navegador
    if (!href.startsWith('/')) return
    e.preventDefault()
    onClick?.(e)
    if (stage === 'idle') navigateTo(href)
  }

  return (
    <a
      ref={ref}
      href={href}
      onClick={handleClick}
      onMouseEnter={(e) => {
        prefetch()
        onMouseEnter?.(e)
      }}
      onTouchStart={(e) => {
        prefetch()
        onTouchStart?.(e)
      }}
      {...props}
    >
      {children}
    </a>
  )
})

export default TransitionLink
