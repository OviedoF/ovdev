'use client'

import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useTheme, themes, themeThumbUrl, type Theme } from '@/lib/theme'
import ThemeVideo from '@/components/theme-video'
import { useTranslation } from '@/lib/i18n'
import { stopScroll, startScroll } from '@/components/smooth-scroll'

export default function ThemeSelector({ variant = 'dot' }: { variant?: 'dot' | 'rail' }) {
  const { theme, setTheme, selectorOpen: open, openSelector, closeSelector } = useTheme()
  const { t: tr } = useTranslation()
  const [mounted, setMounted] = useState(false)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (open) {
      stopScroll()
      document.body.style.overflow = 'hidden'
      document.body.classList.add('theme-modal-open')
    } else {
      startScroll()
      document.body.style.overflow = ''
      document.body.classList.remove('theme-modal-open')
    }
    return () => {
      startScroll()
      document.body.style.overflow = ''
      document.body.classList.remove('theme-modal-open')
    }
  }, [open])

  const current = themes.find((t) => t.code === theme)!

  const modal = (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 flex flex-col items-center justify-center"
          style={{ zIndex: 999999, backgroundColor: 'var(--t-overlay)' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeSelector()
          }}
        >
          <AnimatePresence mode="wait">
            {hoveredIdx !== null && (
              <motion.div
                key={hoveredIdx}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.15 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 pointer-events-none"
              >
                <ThemeVideo theme={themes[hoveredIdx]} posterWidth={1280} className="w-full h-full object-cover" />
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-center mb-6 relative z-10"
          >
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-t-text">{tr('theme.title')}</h2>
          </motion.div>

          <div data-lenis-prevent className="theme-scrollbar relative z-10 w-[90%] max-w-[1200px] grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-h-[65vh] overflow-y-auto px-1">
            {themes.map((t, i) => {
              const isActive = theme === t.code
              return (
                <motion.button
                  key={t.code}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 40 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  onClick={() => {
                    setTheme(t.code as Theme)
                    closeSelector()
                  }}
                  onMouseEnter={() => setHoveredIdx(i)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="group flex flex-col items-center gap-2"
                >
                  <div
                    className="relative w-full aspect-[3/4] rounded-xl overflow-hidden transition-all duration-300"
                    style={{
                      boxShadow: isActive ? `0 0 0 3px ${t.accent}, 0 8px 30px ${t.accent}40` : '0 4px 20px rgba(0,0,0,0.3)',
                    }}
                  >
                    <img
                      src={themeThumbUrl(t, 480)}
                      alt={t.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

                    {isActive && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: t.accent }}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3">
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                      </motion.div>
                    )}
                  </div>

                  <div className="text-center">
                    <p className="text-sm font-semibold leading-tight text-t-text">{t.name}</p>
                    <p className="text-[10px] opacity-50 mt-0.5 text-t-text">
                      {tr('theme.artBy')} {t.author}
                    </p>
                  </div>
                </motion.button>
              )
            })}
          </div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            onClick={() => closeSelector()}
            className="relative z-10 mt-5 px-6 py-2.5 rounded-full border border-t-border text-sm font-medium text-t-text hover:bg-t-btn-bg hover:text-t-btn-text transition-colors duration-300"
          >
            {tr('theme.close')}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )

  return (
    <>
      {variant === 'rail' ? (
        <button
          onClick={() => openSelector()}
          className="group relative grid place-items-center w-12 h-12 rounded-2xl text-t-text-secondary hover:text-t-text transition-colors"
          aria-label={tr('theme.change')}
        >
          <span
            className="relative block w-8 h-8 rounded-full overflow-hidden transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110 group-hover:rotate-12"
            style={{ boxShadow: `0 0 0 2px var(--t-bg), 0 0 0 4px ${current.accent}` }}
          >
            <img key={theme} src={themeThumbUrl(current, 96)} alt="" className="w-full h-full object-cover" />
          </span>
          <span
            role="tooltip"
            className="pointer-events-none absolute left-[calc(100%+14px)] top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-t-card text-t-text border border-t-border-light/40 px-3 py-1.5 text-[11px] font-semibold tracking-[0.18em] opacity-0 -translate-x-2 transition-all duration-300 ease-[cubic-bezier(.16,1,.3,1)] group-hover:opacity-100 group-hover:translate-x-0 shadow-[0_10px_30px_-12px_rgba(0,0,0,.5)]"
          >
            {tr('theme.change').toUpperCase()}
            <span className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45 w-2 h-2 bg-t-card border-l border-b border-t-border-light/40" />
          </span>
        </button>
      ) : (
        <button
          onClick={() => openSelector()}
          // p-2/-m-2: área táctil de 44px sin mover el layout
          className="flex items-center gap-1.5 p-2 -m-2 text-t-text text-sm font-medium tracking-wide hover:opacity-80 transition-opacity"
          aria-label={tr('theme.change')}
        >
          <span
            className="relative block w-7 h-7 rounded-full overflow-hidden transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:scale-110 hover:rotate-12"
            style={{ boxShadow: `0 0 0 2px var(--t-bg), 0 0 0 3px ${current.accent}` }}
          >
            <img key={theme} src={themeThumbUrl(current, 96)} alt="" className="w-full h-full object-cover" />
          </span>
        </button>
      )}

      {mounted && createPortal(modal, document.body)}
    </>
  )
}
