'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { usePageTransition } from '@/lib/transition-context'

const PANELS = [0, 1, 2, 3]
const STAGGER = 0.04
const DURATION = 0.42
const EASE = [0.76, 0, 0.24, 1] as const

/**
 * Cuatro paneles verticales. En `exiting` suben desde abajo hasta tapar todo y se quedan
 * así; cuando la página nueva ya está montada (`entering`) se retiran hacia arriba.
 * Cada fase avisa al contexto al terminar, así el cambio de ruta y el destape van sincronizados.
 */
export default function TransitionOverlay() {
  const { stage, onCovered, onRevealed } = usePageTransition()
  const show = stage !== 'idle'
  const last = PANELS.length - 1

  return (
    <AnimatePresence>
      {show && (
        <div className="fixed inset-0 z-[999] pointer-events-none flex">
          {PANELS.map((i) => (
            <motion.div
              key={i}
              className="flex-1 bg-t-transition"
              style={{ originY: stage === 'exiting' ? 1 : 0 }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: stage === 'exiting' ? 1 : 0 }}
              transition={{ duration: DURATION, ease: EASE, delay: i * STAGGER }}
              onAnimationComplete={() => {
                if (i !== last) return
                if (stage === 'exiting') onCovered()
                else if (stage === 'entering') onRevealed()
              }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  )
}
