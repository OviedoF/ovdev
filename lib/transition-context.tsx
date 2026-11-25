'use client'

import { createContext, useContext, useState, useCallback, useEffect, useRef, type ReactNode } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { scrollToTop } from '@/components/smooth-scroll'

export type TransitionStage = 'idle' | 'exiting' | 'entering'

interface TransitionContextValue {
  navigateTo: (href: string) => void
  /** Llamado por el overlay cuando los paneles terminaron de tapar la pantalla. */
  onCovered: () => void
  /** Llamado por el overlay cuando los paneles terminaron de destapar. */
  onRevealed: () => void
  stage: TransitionStage
}

const TransitionContext = createContext<TransitionContextValue>({
  navigateTo: () => {},
  onCovered: () => {},
  onRevealed: () => {},
  stage: 'idle',
})

export function usePageTransition() {
  return useContext(TransitionContext)
}

/** Si la ruta nueva no llega a renderizar en este tiempo, se destapa igual (no queda la pantalla tapada). */
const REVEAL_FALLBACK_MS = 4000

/**
 * Transición de página en tres pasos, sin tiempos fijos entre medio:
 *  1. `exiting`: los paneles tapan la pantalla. La ruta ya se prefetcheó al hacer hover/click.
 *  2. Cuando terminaron de tapar, se hace el push. Los paneles quedan cerrados hasta que
 *     el pathname cambie (la página nueva ya está montada debajo).
 *  3. `entering`: los paneles destapan y la página nueva aparece ya renderizada.
 */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [stage, setStage] = useState<TransitionStage>('idle')
  const target = useRef<string | null>(null)
  const covered = useRef(false)
  const fallback = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearFallback = () => {
    if (fallback.current) clearTimeout(fallback.current)
    fallback.current = null
  }

  const navigateTo = useCallback(
    (href: string) => {
      if (stage !== 'idle') return
      // Misma página: sólo volver arriba
      if (href === pathname) {
        scrollToTop(false)
        return
      }
      router.prefetch(href)
      target.current = href
      covered.current = false
      setStage('exiting')
    },
    [router, stage, pathname]
  )

  // Los paneles ya tapan todo: recién ahora se cambia de ruta, el usuario no ve el swap.
  const onCovered = useCallback(() => {
    if (!target.current || covered.current) return
    covered.current = true
    router.push(target.current)
    fallback.current = setTimeout(() => {
      target.current = null
      setStage('entering')
    }, REVEAL_FALLBACK_MS)
  }, [router])

  // La ruta nueva ya está montada debajo de los paneles: destapar.
  useEffect(() => {
    if (stage !== 'exiting' || !target.current) return
    if (pathname !== target.current.split(/[?#]/)[0]) return
    clearFallback()
    target.current = null
    scrollToTop(true)
    setStage('entering')
  }, [pathname, stage])

  const onRevealed = useCallback(() => setStage('idle'), [])

  useEffect(() => clearFallback, [])

  return (
    <TransitionContext.Provider value={{ navigateTo, onCovered, onRevealed, stage }}>
      {children}
    </TransitionContext.Provider>
  )
}
