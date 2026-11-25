'use client'

import { useEffect, useRef } from 'react'

export type AsciiScene = 'web' | 'mobile' | 'seo' | 'brand'

/** Rampa de caracteres, de vacío a lleno. */
const RAMP = ' .:-=+*#%@'
const FPS = 28
const DISSOLVE_MS = 700

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
}

/* ---------- Escenas (blanco sobre negro; el brillo decide el caracter) ---------- */

const web: Draw = (ctx, w, h, t) => {
  const x = w * 0.08, y = h * 0.1, bw = w * 0.84, bh = h * 0.8
  ctx.lineWidth = 1.2
  ctx.strokeStyle = '#fff'
  rr(ctx, x, y, bw, bh, 3)
  ctx.stroke()
  // barra superior
  const bar = h * 0.1
  ctx.fillStyle = '#777'
  ctx.fillRect(x, y, bw, bar)
  ctx.fillStyle = '#fff'
  for (let i = 0; i < 3; i++) {
    ctx.beginPath()
    ctx.arc(x + 5 + i * 5, y + bar / 2, 1.3, 0, Math.PI * 2)
    ctx.fill()
  }
  // url
  ctx.fillStyle = '#333'
  rr(ctx, x + bw * 0.3, y + bar * 0.3, bw * 0.4, bar * 0.4, 2)
  ctx.fill()
  // hero: título que se "escribe"
  const cy = y + bar + h * 0.08
  const typed = (Math.sin(t * 0.8) * 0.5 + 0.5) * 0.5 + 0.3
  ctx.fillStyle = '#fff'
  ctx.fillRect(x + w * 0.05, cy, bw * 0.55 * typed, h * 0.07)
  ctx.fillStyle = '#777'
  ctx.fillRect(x + w * 0.05, cy + h * 0.1, bw * 0.38, h * 0.025)
  ctx.fillRect(x + w * 0.05, cy + h * 0.14, bw * 0.3, h * 0.025)
  // botón
  ctx.fillStyle = '#fff'
  rr(ctx, x + w * 0.05, cy + h * 0.2, bw * 0.16, h * 0.06, 2)
  ctx.fill()
  // imagen a la derecha con brillo que respira
  const g = 0.45 + 0.25 * Math.sin(t * 1.4)
  ctx.fillStyle = `rgba(255,255,255,${g})`
  rr(ctx, x + bw * 0.66, cy, bw * 0.28, h * 0.3, 3)
  ctx.fill()
  // tres tarjetas abajo
  const ty = y + bh - h * 0.24
  for (let i = 0; i < 3; i++) {
    const on = Math.floor(t * 1.2) % 3 === i
    ctx.fillStyle = on ? '#fff' : '#555'
    rr(ctx, x + w * 0.05 + i * bw * 0.3, ty, bw * 0.25, h * 0.16, 2)
    ctx.fill()
  }
  // cursor que recorre
  const cx = x + bw * (0.3 + 0.35 * (Math.sin(t * 0.9) * 0.5 + 0.5))
  const cyy = cy + h * 0.2 + h * 0.2 * (Math.cos(t * 0.7) * 0.5 + 0.5)
  ctx.fillStyle = '#fff'
  ctx.beginPath()
  ctx.moveTo(cx, cyy)
  ctx.lineTo(cx + 5, cyy + 6)
  ctx.lineTo(cx + 2, cyy + 6)
  ctx.lineTo(cx, cyy + 9)
  ctx.closePath()
  ctx.fill()
}

const mobile: Draw = (ctx, w, h, t) => {
  const pw = Math.min(w * 0.36, h * 0.5), ph = h * 0.86
  const x = w / 2 - pw / 2, y = h * 0.07
  ctx.lineWidth = 1.4
  ctx.strokeStyle = '#fff'
  rr(ctx, x, y, pw, ph, 6)
  ctx.stroke()
  // notch
  ctx.fillStyle = '#fff'
  rr(ctx, x + pw * 0.35, y + 2, pw * 0.3, 3, 1.5)
  ctx.fill()
  // contenido: tarjetas que suben en loop
  ctx.save()
  rr(ctx, x + 3, y + 8, pw - 6, ph - 14, 3)
  ctx.clip()
  const gap = h * 0.15
  const off = (t * 10) % gap
  for (let i = -1; i < 7; i++) {
    const cy = y + 14 + i * gap - off
    const k = (i + 10) % 3
    ctx.fillStyle = k === 0 ? '#fff' : '#666'
    rr(ctx, x + pw * 0.1, cy, pw * 0.8, gap * 0.7, 2)
    ctx.fill()
    ctx.fillStyle = '#000'
    ctx.fillRect(x + pw * 0.18, cy + gap * 0.18, pw * 0.4, 1.5)
    ctx.fillRect(x + pw * 0.18, cy + gap * 0.34, pw * 0.25, 1.5)
  }
  ctx.restore()
  // barra inferior
  ctx.fillStyle = '#fff'
  rr(ctx, x + pw * 0.3, y + ph - 5, pw * 0.4, 1.6, 1)
  ctx.fill()
  // burbuja de notificación flotando
  const bx = x + pw + w * 0.05, by = y + h * 0.1 + Math.sin(t * 1.6) * 3
  ctx.fillStyle = '#fff'
  rr(ctx, bx, by, w * 0.2, h * 0.11, 3)
  ctx.fill()
  ctx.fillStyle = '#000'
  ctx.fillRect(bx + 4, by + 4, w * 0.11, 1.6)
  ctx.fillRect(bx + 4, by + 8, w * 0.07, 1.6)
  // punto que late
  const r = 2 + (Math.sin(t * 3) * 0.5 + 0.5) * 2
  ctx.fillStyle = '#fff'
  ctx.beginPath()
  ctx.arc(x - w * 0.08, y + ph * 0.6, r, 0, Math.PI * 2)
  ctx.fill()
}

const seo: Draw = (ctx, w, h, t) => {
  const n = 8
  const bx = w * 0.1, bw = w * 0.62, base = h * 0.84
  const gap = bw / n
  const tops: [number, number][] = []
  for (let i = 0; i < n; i++) {
    const grow = Math.min(1, Math.max(0, (t * 0.9 - i * 0.25) % 6))
    const target = 0.15 + (i / (n - 1)) * 0.6 + Math.sin(t + i) * 0.04
    const hh = h * target * grow
    ctx.fillStyle = i === n - 1 ? '#fff' : '#777'
    ctx.fillRect(bx + i * gap + gap * 0.15, base - hh, gap * 0.7, hh)
    tops.push([bx + i * gap + gap * 0.5, base - hh])
  }
  // línea de tendencia
  ctx.strokeStyle = '#fff'
  ctx.lineWidth = 1.6
  ctx.beginPath()
  tops.forEach(([x, y], i) => (i ? ctx.lineTo(x, y - 6) : ctx.moveTo(x, y - 6)))
  ctx.stroke()
  // eje
  ctx.fillStyle = '#555'
  ctx.fillRect(bx, base, bw, 1.2)
  // lupa arriba a la derecha
  const mx = w * 0.82, my = h * 0.3, mr = Math.min(w, h) * 0.12
  ctx.strokeStyle = '#fff'
  ctx.lineWidth = 2.2
  ctx.beginPath()
  ctx.arc(mx, my, mr, 0, Math.PI * 2)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(mx + mr * 0.7, my + mr * 0.7)
  ctx.lineTo(mx + mr * 1.5, my + mr * 1.5)
  ctx.stroke()
  // pulso de la lupa
  const pr = mr * (1.2 + ((t * 0.6) % 1) * 0.8)
  ctx.strokeStyle = `rgba(255,255,255,${1 - ((t * 0.6) % 1)})`
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.arc(mx, my, pr, 0, Math.PI * 2)
  ctx.stroke()
  // "#1" dentro de la lupa
  ctx.fillStyle = '#fff'
  ctx.font = `bold ${mr * 1.1}px sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('#1', mx, my + 1)
}

const brand: Draw = (ctx, w, h, t) => {
  const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.42
  // anillos con hueco que giran a distinta velocidad
  for (let i = 0; i < 3; i++) {
    const r = R * (1 - i * 0.22)
    const a0 = t * (0.4 + i * 0.25) * (i % 2 ? -1 : 1)
    ctx.strokeStyle = i === 1 ? '#888' : '#fff'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(cx, cy, r, a0, a0 + Math.PI * 1.55)
    ctx.stroke()
  }
  // monograma
  ctx.fillStyle = '#fff'
  ctx.font = `900 ${R * 0.78}px sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('Fo', cx, cy + R * 0.04)
  // satélite
  const a = t * 1.1
  ctx.beginPath()
  ctx.arc(cx + Math.cos(a) * R * 1.08, cy + Math.sin(a) * R * 1.08, 3, 0, Math.PI * 2)
  ctx.fill()
  // ticks alrededor
  for (let i = 0; i < 24; i++) {
    const ang = (i / 24) * Math.PI * 2
    const on = ((i + Math.floor(t * 6)) % 24) < 4
    ctx.fillStyle = on ? '#fff' : '#444'
    ctx.fillRect(cx + Math.cos(ang) * R * 1.18 - 1, cy + Math.sin(ang) * R * 1.18 - 1, 2, 2)
  }
}

const SCENES: Record<AsciiScene, Draw> = { web, mobile, seo, brand }

/**
 * Ilustración hecha de caracteres. Cada escena se dibuja en un canvas chico
 * (una celda = un pixel) y el brillo de cada pixel elige el caracter que se imprime.
 * Al cambiar de escena, las celdas se "disuelven" de una a otra en orden aleatorio.
 */
export default function AsciiVisual({ scene, className = '' }: { scene: AsciiScene; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sceneRef = useRef<AsciiScene>(scene)
  const prevRef = useRef<AsciiScene | null>(null)
  const switchAt = useRef(0)

  useEffect(() => {
    if (scene !== sceneRef.current) {
      prevRef.current = sceneRef.current
      sceneRef.current = scene
      switchAt.current = performance.now()
    }
  }, [scene])

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    const off = document.createElement('canvas')
    const offB = document.createElement('canvas')
    const octx = off.getContext('2d', { willReadFrequently: true })!
    const octxB = offB.getContext('2d', { willReadFrequently: true })!

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let cols = 0, rows = 0, cellW = 0, cellH = 0, fontSize = 11, dpr = 1
    let noise = new Float32Array(0)
    let colorText = '#000', colorAccent = '#000'
    let visible = true
    let raf = 0
    let last = 0
    const t0 = performance.now()

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement)
      colorText = cs.getPropertyValue('--t-text').trim() || '#000'
      colorAccent = cs.getPropertyValue('--t-accent').trim() || colorText
    }
    readColors()
    const mo = new MutationObserver(readColors)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      fontSize = rect.width < 480 ? 9 : 11
      cellW = fontSize * 0.6
      cellH = fontSize
      cols = Math.floor(rect.width / cellW)
      rows = Math.floor(rect.height / cellH)
      canvas.width = Math.floor(rect.width * dpr)
      canvas.height = Math.floor(rect.height * dpr)
      off.width = offB.width = cols
      off.height = offB.height = rows
      noise = new Float32Array(cols * rows)
      for (let i = 0; i < noise.length; i++) noise[i] = Math.random()
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`
      ctx.textBaseline = 'top'
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.05 })
    io.observe(canvas)

    const render = (c: CanvasRenderingContext2D, name: AsciiScene, t: number) => {
      c.setTransform(1, 0, 0, 1, 0, 0)
      c.fillStyle = '#000'
      c.fillRect(0, 0, cols, rows)
      // Las escenas se diseñan en un lienzo "cuadrado" en celdas; se compensa que una celda es más alta que ancha
      c.save()
      c.scale(1, cellW / cellH)
      SCENES[name](c, cols, rows * (cellH / cellW), t)
      c.restore()
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (!visible || !cols) return
      if (now - last < 1000 / FPS) return
      last = now
      const t = reduced ? 2.5 : (now - t0) / 1000

      render(octx, sceneRef.current, t)
      const a = octx.getImageData(0, 0, cols, rows).data
      let b: Uint8ClampedArray | null = null
      let p = 1
      if (prevRef.current) {
        p = Math.min(1, (now - switchAt.current) / DISSOLVE_MS)
        if (p >= 1) prevRef.current = null
        else {
          render(octxB, prevRef.current, t)
          b = octxB.getImageData(0, 0, cols, rows).data
        }
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      // Dos pasadas (texto / acento) para no cambiar fillStyle por celda
      const passes: [string, (v: number) => boolean][] = [
        [colorText, (v) => v < 0.85],
        [colorAccent, (v) => v >= 0.85],
      ]
      for (const [color, test] of passes) {
        ctx.fillStyle = color
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const i = r * cols + c
            const src = b && noise[i] > p ? b : a
            const v = src[i * 4] / 255
            if (v < 0.08 || !test(v)) continue
            const ch = RAMP[Math.min(RAMP.length - 1, Math.floor(v * (RAMP.length - 1) + 0.5))]
            if (ch === ' ') continue
            ctx.fillText(ch, c * cellW, r * cellH)
          }
        }
      }
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden className={`block w-full h-full ${className}`} />
}
