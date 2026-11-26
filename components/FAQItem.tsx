'use client'

import { useState } from 'react'

interface FAQItemProps {
  question: string
  answer: string
  isOpen?: boolean
}

/**
 * Pregunta con regla: la respuesta se despliega con una transición de grid-rows (sin librerías).
 * El signo +/− gira al abrir.
 */
export default function FAQItem({ question, answer, isOpen: initialIsOpen = false }: FAQItemProps) {
  const [open, setOpen] = useState(initialIsOpen)

  return (
    <div className="border-b border-t-border-light/60">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="group w-full py-6 md:py-7 flex items-baseline gap-5 text-left">
        <span aria-hidden className="font-mono text-[11px] text-t-text-tertiary transition-transform duration-300 group-hover:translate-x-1">&mdash;</span>
        <span className="flex-1 text-[clamp(1.25rem,2.2vw,1.75rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-t-text group-hover:text-t-accent transition-colors">
          {question}
        </span>
        <span
          aria-hidden
          className={`relative self-center w-4 h-4 shrink-0 text-t-text-tertiary transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${open ? 'rotate-45' : ''}`}
        >
          <span className="absolute left-0 top-1/2 w-full h-px bg-current -translate-y-1/2" />
          <span className="absolute top-0 left-1/2 h-full w-px bg-current -translate-x-1/2" />
        </span>
      </button>
      <div className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
          <p className={`pb-7 pl-9 text-base md:text-lg text-t-text-secondary leading-relaxed max-w-[60ch] transition-opacity duration-500 ${open ? 'opacity-100' : 'opacity-0'}`}>{answer}</p>
        </div>
      </div>
    </div>
  )
}
