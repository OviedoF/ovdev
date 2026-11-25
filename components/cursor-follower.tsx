'use client'

import { useEffect, useRef } from 'react'

const INTERACTIVE = 'a, button, [role="button"], label, select, summary, [data-cursor="link"]'
const TEXT = 'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]), textarea, [contenteditable="true"]'

/**
 * Cursor propio: el nativo se oculta por CSS (ver globals.css, `cursor: none`).
 * Un punto que sigue al mouse al instante y un anillo con inercia.
 * - Sobre algo clickeable: el anillo crece y se rellena.
 * - Sobre un campo de texto: el anillo se vuelve una barra, tipo I-beam.
 * - Al presionar: se achica un poco.
 * Todo por refs + transform/clases: cero re-renders de React.
 */
export default function CursorFollower() {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    const fine = window.matchMedia('(pointer: fine)').matches
    const ring = ringRef.current
    const dot = dotRef.current
    if (isTouch || !fine || !ring || !dot) return

    let tx = 0, ty = 0, cx = 0, cy = 0
    let visible = false
    let raf = 0
    let running = false

    const loop = () => {
      cx += (tx - cx) * 0.18
      cy += (ty - cy) * 0.18
      ring.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
      if (Math.abs(tx - cx) < 0.1 && Math.abs(ty - cy) < 0.1) {
        running = false
        return
      }
      raf = requestAnimationFrame(loop)
    }
    const wake = () => {
      if (!running) {
        running = true
        raf = requestAnimationFrame(loop)
      }
    }
    const onMove = (e: MouseEvent) => {
      tx = e.clientX
      ty = e.clientY
      dot.style.transform = `translate3d(${tx}px, ${ty}px, 0)`
      if (!visible) {
        visible = true
        cx = tx
        cy = ty
        ring.style.opacity = '1'
        dot.style.opacity = '1'
      }
      wake()
    }
    const onLeave = () => {
      visible = false
      ring.style.opacity = '0'
      dot.style.opacity = '0'
    }
    const onOver = (e: MouseEvent) => {
      const t = e.target as Element | null
      if (!t || !(t instanceof Element)) return
      const isText = !!t.closest(TEXT)
      const isLink = !isText && !!t.closest(INTERACTIVE)
      ring.dataset.state = isText ? 'text' : isLink ? 'link' : 'default'
    }
    const onDown = () => ring.setAttribute('data-down', '')
    const onUp = () => ring.removeAttribute('data-down')

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[1000001] opacity-0 transition-opacity duration-300 hidden md:block"
        style={{ willChange: 'transform' }}
      >
        <div className="w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-t-cursor" />
      </div>
      <div
        ref={ringRef}
        aria-hidden
        data-state="default"
        className="cursor-ring pointer-events-none fixed left-0 top-0 z-[1000000] opacity-0 transition-opacity duration-300 hidden md:block"
        style={{ willChange: 'transform' }}
      >
        <div className="cursor-ring-shape -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-t-cursor" />
      </div>
    </>
  )
}
