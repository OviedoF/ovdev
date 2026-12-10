'use client'

import { useEffect, useRef } from 'react'

export type AsciiScene = 'web' | 'mobile' | 'seo' | 'brand' | 'app' | 'growth' | 'brandBuild' | 'chat'

/** Rampa de caracteres, de vacío a lleno. */
const RAMP = ' .:-=+*#%@'
const FPS = 28
const DISSOLVE_MS = 700

/** `p` (0..1) es un progreso externo, p. ej. el scroll; las escenas que no lo usan lo ignoran. */
type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number, p: number) => void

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
  ctx.font = `900 ${R * 0.66}px sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('OV', cx, cy + R * 0.04)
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

/** Pantalla de una app (sin marco: va adentro de un teléfono dibujado en CSS). */
const app: Draw = (ctx, w, h, t) => {
  // barra de estado
  ctx.fillStyle = '#777'
  ctx.fillRect(w * 0.08, h * 0.03, w * 0.12, 1.5)
  ctx.fillRect(w * 0.72, h * 0.03, w * 0.2, 1.5)
  // cabecera: título y avatar
  ctx.fillStyle = '#fff'
  ctx.fillRect(w * 0.08, h * 0.09, w * 0.42, h * 0.035)
  ctx.beginPath()
  ctx.arc(w * 0.86, h * 0.105, w * 0.05, 0, Math.PI * 2)
  ctx.fill()
  // buscador
  ctx.fillStyle = '#444'
  rr(ctx, w * 0.08, h * 0.16, w * 0.84, h * 0.055, 3)
  ctx.fill()
  // tarjeta destacada con brillo que respira
  const g = 0.55 + 0.25 * Math.sin(t * 1.3)
  ctx.fillStyle = `rgba(255,255,255,${g})`
  rr(ctx, w * 0.08, h * 0.25, w * 0.84, h * 0.17, 4)
  ctx.fill()
  ctx.fillStyle = '#000'
  ctx.fillRect(w * 0.14, h * 0.29, w * 0.4, h * 0.03)
  ctx.fillRect(w * 0.14, h * 0.345, w * 0.26, h * 0.02)
  // lista de ítems que sube en loop
  ctx.save()
  ctx.beginPath()
  ctx.rect(0, h * 0.46, w, h * 0.4)
  ctx.clip()
  const gap = h * 0.11
  const off = (t * 9) % gap
  for (let i = -1; i < 6; i++) {
    const cy = h * 0.47 + i * gap - off
    const k = (i + 9) % 3
    ctx.fillStyle = k === 0 ? '#fff' : '#666'
    rr(ctx, w * 0.08, cy, w * 0.84, gap * 0.72, 3)
    ctx.fill()
    ctx.fillStyle = '#000'
    ctx.fillRect(w * 0.14, cy + gap * 0.2, w * 0.38, 1.5)
    ctx.fillRect(w * 0.14, cy + gap * 0.42, w * 0.22, 1.5)
    ctx.beginPath()
    ctx.arc(w * 0.84, cy + gap * 0.36, 2, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
  // barra de pestañas: la activa late
  ctx.fillStyle = '#555'
  ctx.fillRect(w * 0.08, h * 0.88, w * 0.84, 1)
  for (let i = 0; i < 4; i++) {
    const on = Math.floor(t * 0.5) % 4 === i
    ctx.fillStyle = on ? '#fff' : '#666'
    const r = on ? 3 + Math.sin(t * 4) * 0.6 : 2.4
    ctx.beginPath()
    ctx.arc(w * (0.2 + i * 0.2), h * 0.94, r, 0, Math.PI * 2)
    ctx.fill()
  }
}

/** Gráfico que crece con el scroll: barras, línea de tendencia y lupa con "#1" al final. */
const growth: Draw = (ctx, w, h, t, p) => {
  const n = 9
  const bx = w * 0.08, bw = w * 0.7, base = h * 0.86
  const gap = bw / n
  const tops: [number, number][] = []
  // eje
  ctx.fillStyle = '#555'
  ctx.fillRect(bx, base, bw, 1.2)
  for (let i = 0; i < n; i++) {
    // cada barra crece en su propio tramo del progreso, con un leve rebote
    const local = Math.min(1, Math.max(0, (p * (n + 1) - i) / 1.6))
    const grow = local < 1 ? 1 - Math.pow(1 - local, 3) : 1
    const target = 0.12 + Math.pow(i / (n - 1), 1.6) * 0.62
    const hh = h * target * grow + (grow > 0 ? Math.sin(t * 2 + i) * 1.2 : 0)
    ctx.fillStyle = i === n - 1 ? '#fff' : '#777'
    ctx.fillRect(bx + i * gap + gap * 0.15, base - hh, gap * 0.7, Math.max(0, hh))
    tops.push([bx + i * gap + gap * 0.5, base - hh])
  }
  // línea de tendencia que se dibuja a medida que crecen las barras
  const drawn = Math.min(1, Math.max(0, p * 1.1 - 0.05))
  const segs = (n - 1) * drawn
  ctx.strokeStyle = '#fff'
  ctx.lineWidth = 1.6
  ctx.beginPath()
  for (let i = 0; i < n; i++) {
    const [x, y] = tops[i]
    if (i === 0) ctx.moveTo(x, y - 6)
    else if (i <= segs) ctx.lineTo(x, y - 6)
    else {
      const f = segs - (i - 1)
      if (f > 0) {
        const [px, py] = tops[i - 1]
        ctx.lineTo(px + (x - px) * f, py - 6 + (y - py) * f)
      }
      break
    }
  }
  ctx.stroke()
  // lupa con "#1": aparece sobre el final
  const show = Math.min(1, Math.max(0, (p - 0.78) / 0.18))
  if (show > 0) {
    // va arriba a la izquierda, donde las barras todavía son bajas
    const mx = w * 0.22, my = h * 0.34, mr = Math.min(w, h) * 0.12 * (0.6 + 0.4 * show)
    ctx.strokeStyle = `rgba(255,255,255,${show})`
    ctx.lineWidth = 2.2
    ctx.beginPath()
    ctx.arc(mx, my, mr, 0, Math.PI * 2)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(mx + mr * 0.7, my + mr * 0.7)
    ctx.lineTo(mx + mr * 1.5, my + mr * 1.5)
    ctx.stroke()
    const pr = mr * (1.2 + ((t * 0.6) % 1) * 0.8)
    ctx.strokeStyle = `rgba(255,255,255,${(1 - ((t * 0.6) % 1)) * show})`
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.arc(mx, my, pr, 0, Math.PI * 2)
    ctx.stroke()
    ctx.fillStyle = `rgba(255,255,255,${show})`
    ctx.font = `bold ${mr * 1.1}px sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('#1', mx, my + 1)
  }
}


/** Progreso local: 0 antes de `a`, 1 después de `b`, lineal en el medio. */
const ramp = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)))
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3)
/** Pseudoaleatorio determinista (misma dispersión en cada frame). */
const srand = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

/**
 * La marca que se construye (sigue el scroll):
 *  1. letras sueltas y desordenadas que se acomodan en el monograma "OV" y el nombre;
 *  2. la cuadrícula de construcción alrededor del logo, como en un manual de marca;
 *  3. el sistema: negativo, ícono de app, paleta y tipografía, a la derecha.
 */
const brandBuild: Draw = (ctx, w, h, t, p) => {
  const gather = easeOut(ramp(p, 0, 0.32))
  const grid = ramp(p, 0.3, 0.6)
  const sys = ramp(p, 0.6, 1)
  // el logo se corre a la izquierda para dejarle lugar al sistema
  const cx = w * (0.5 - 0.2 * easeOut(ramp(p, 0.58, 0.75)))
  const cy = h * 0.44
  const R = Math.min(w, h) * 0.42
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  // --- 1. letras: de dispersas a su lugar ---
  const mono = ['O', 'V']
  const word = ['S', 'T', 'U', 'D', 'I', 'O']
  const monoSize = R * 0.9
  const wordSize = R * 0.16
  ctx.font = `900 ${monoSize}px sans-serif`
  const monoW = ctx.measureText('OV').width
  const monoX = [cx - monoW * 0.26, cx + monoW * 0.26]
  ctx.font = `600 ${wordSize}px sans-serif`
  const wordW = ctx.measureText('STUDIO').width
  const wordY = cy + R * 0.62
  const letters = [
    ...mono.map((ch, i) => ({ ch, x: monoX[i], y: cy, size: monoSize, weight: 900 })),
    ...word.map((ch, i) => ({ ch, x: cx - wordW / 2 + (i + 0.5) * (wordW / word.length), y: wordY, size: wordSize, weight: 600 })),
  ]
  letters.forEach((l, i) => {
    const sx = w * (0.1 + srand(i) * 0.8), sy = h * (0.1 + srand(i + 20) * 0.8)
    const ssize = R * (0.12 + srand(i + 40) * 0.25)
    const rot = (srand(i + 60) - 0.5) * 1.6 * (1 - gather)
    const x = sx + (l.x - sx) * gather, y = sy + (l.y - sy) * gather
    const size = ssize + (l.size - ssize) * gather
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(rot)
    ctx.fillStyle = gather < 1 ? `rgba(255,255,255,${0.45 + 0.55 * gather})` : '#fff'
    ctx.font = `${l.weight} ${size}px sans-serif`
    ctx.fillText(l.ch, 0, 0)
    ctx.restore()
  })

  // --- 2. cuadrícula de construcción ---
  if (grid > 0) {
    const a = grid * (1 - ramp(p, 0.8, 0.95)) // se va cuando llega el sistema
    ctx.strokeStyle = `rgba(255,255,255,${0.45 * a})`
    ctx.lineWidth = 1
    ctx.setLineDash([2, 3])
    const top = cy - monoSize * 0.38, bottom = cy + monoSize * 0.38
    const left = cx - monoW / 2, right = cx + monoW / 2
    const lines: [number, number, number, number][] = [
      [left - w * 0.06, top, right + w * 0.06, top],
      [left - w * 0.06, bottom, right + w * 0.06, bottom],
      [left, top - h * 0.06, left, bottom + h * 0.06],
      [right, top - h * 0.06, right, bottom + h * 0.06],
      [cx, top - h * 0.06, cx, bottom + h * 0.06],
    ]
    lines.forEach(([x1, y1, x2, y2], i) => {
      const k = ramp(grid, i / lines.length, (i + 1) / lines.length)
      if (k <= 0) return
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x1 + (x2 - x1) * k, y1 + (y2 - y1) * k)
      ctx.stroke()
    })
    // círculo de la O y diagonales de la V
    const kc = ramp(grid, 0.5, 1)
    if (kc > 0) {
      ctx.beginPath()
      ctx.arc(monoX[0], cy, monoSize * 0.36, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * kc)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(monoX[1] - monoSize * 0.3, top)
      ctx.lineTo(monoX[1] - monoSize * 0.3 + monoSize * 0.3 * kc, top + (bottom - top) * kc)
      ctx.moveTo(monoX[1] + monoSize * 0.3, top)
      ctx.lineTo(monoX[1] + monoSize * 0.3 - monoSize * 0.3 * kc, top + (bottom - top) * kc)
      ctx.stroke()
    }
    ctx.setLineDash([])
    // cotas
    ctx.fillStyle = `rgba(255,255,255,${0.6 * a * ramp(grid, 0.7, 1)})`
    ctx.fillRect(left, top - h * 0.04, (right - left) * ramp(grid, 0.7, 1), 1)
  }

  // --- 3. sistema: negativo, ícono, paleta, tipografía ---
  if (sys > 0) {
    const x0 = w * 0.73, colW = w * 0.24
    const item = (i: number) => easeOut(ramp(sys, i * 0.2, i * 0.2 + 0.35))
    // negativo
    let k = item(0)
    if (k > 0) {
      const bh = h * 0.2
      ctx.fillStyle = `rgba(255,255,255,${k})`
      rr(ctx, x0, h * 0.08, colW * k, bh, 3)
      ctx.fill()
      ctx.fillStyle = '#000'
      ctx.font = `900 ${bh * 0.55}px sans-serif`
      ctx.fillText('OV', x0 + colW / 2, h * 0.08 + bh / 2)
    }
    // ícono de app
    k = item(1)
    if (k > 0) {
      const sz = h * 0.18
      ctx.strokeStyle = `rgba(255,255,255,${k})`
      ctx.lineWidth = 1.4
      rr(ctx, x0, h * 0.34, sz * 1.1, sz, 4)
      ctx.stroke()
      ctx.fillStyle = `rgba(255,255,255,${k})`
      ctx.font = `900 ${sz * 0.5}px sans-serif`
      ctx.fillText('OV', x0 + sz * 0.55, h * 0.34 + sz / 2)
      // punto rojo de notificación
      ctx.beginPath()
      ctx.arc(x0 + sz * 1.1, h * 0.34, 2.2, 0, Math.PI * 2)
      ctx.fill()
    }
    // paleta
    k = item(2)
    if (k > 0) {
      const sw = colW / 4
      ;[1, 0.7, 0.45, 0.25].forEach((v, i) => {
        ctx.fillStyle = `rgba(255,255,255,${v * k})`
        ctx.fillRect(x0 + i * sw, h * 0.6, sw * 0.85, h * 0.1)
      })
    }
    // tipografía: nombre y tres líneas de texto
    k = item(3)
    if (k > 0) {
      ctx.fillStyle = `rgba(255,255,255,${k})`
      ctx.font = `700 ${h * 0.055}px sans-serif`
      ctx.textAlign = 'left'
      ctx.fillText('Aa', x0, h * 0.8)
      ;[0.9, 0.7, 0.5].forEach((v, i) => {
        ctx.fillStyle = `rgba(255,255,255,${0.6 * k})`
        ctx.fillRect(x0 + colW * 0.3, h * (0.76 + i * 0.045), colW * 0.7 * v, 1.5)
      })
      ctx.textAlign = 'center'
    }
  }
  // respiración sutil del satélite para que no quede congelado
  const a = t * 1.1
  ctx.fillStyle = `rgba(255,255,255,${0.6 * gather})`
  ctx.beginPath()
  ctx.arc(cx + Math.cos(a) * R * 1.02, cy + Math.sin(a) * R * 0.82, 2, 0, Math.PI * 2)
  ctx.fill()
}


/**
 * Chat que sigue el scroll: cuatro globos (cliente a la derecha, yo a la izquierda) que se
 * van escribiendo a medida que avanza `p`, con los "tres puntitos" antes de cada respuesta
 * y la barra de mensaje abajo con el cursor latiendo.
 */
const chat: Draw = (ctx, w, h, t, p) => {
  const x = w * 0.06, y = h * 0.06, bw = w * 0.88, bh = h * 0.88
  ctx.lineWidth = 1.2
  ctx.strokeStyle = '#fff'
  rr(ctx, x, y, bw, bh, 4)
  ctx.stroke()
  // cabecera: avatar y nombre
  const hb = h * 0.1
  ctx.fillStyle = '#555'
  ctx.fillRect(x, y + hb, bw, 1)
  ctx.fillStyle = '#fff'
  ctx.beginPath()
  ctx.arc(x + w * 0.07, y + hb / 2, hb * 0.3, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillRect(x + w * 0.13, y + hb * 0.38, bw * 0.28, hb * 0.1)
  ctx.fillStyle = '#777'
  ctx.fillRect(x + w * 0.13, y + hb * 0.58, bw * 0.16, hb * 0.08)
  // barra de mensaje abajo
  const ib = h * 0.09
  const inputTop = y + bh - ib - h * 0.025
  ctx.strokeStyle = '#999'
  rr(ctx, x + w * 0.03, inputTop, bw * 0.78, ib, ib / 2)
  ctx.stroke()
  if (Math.floor(t * 2) % 2 === 0) {
    ctx.fillStyle = '#fff'
    ctx.fillRect(x + w * 0.07, inputTop + ib * 0.25, 1.5, ib * 0.5)
  }
  ctx.fillStyle = '#fff'
  ctx.beginPath()
  ctx.arc(x + bw - w * 0.08, inputTop + ib / 2, ib * 0.36, 0, Math.PI * 2)
  ctx.fill()
  // separador sobre la barra: el área de mensajes termina acá, pase lo que pase
  ctx.fillStyle = '#555'
  ctx.fillRect(x, inputTop - h * 0.03, bw, 1)
  // globos: [lado, ancho, líneas de texto]
  const bubbles: [('you' | 'me'), number, number][] = [
    ['you', 0.6, 2],
    ['me', 0.68, 3],
    ['you', 0.42, 1],
    ['me', 0.46, 1],
  ]
  // El stack de globos se escala para entrar siempre entre la cabecera y la barra de mensaje
  const top = y + hb + h * 0.04
  const bottom = inputTop - h * 0.06
  const unitLines = bubbles.reduce((a, b) => a + b[2], 0) // 7 líneas
  const natural = unitLines * 0.04 + bubbles.length * 0.048 + (bubbles.length - 1) * 0.028
  const k = Math.min(1, (bottom - top) / (natural * h))
  const lineH = h * 0.04 * k
  const padY = h * 0.024 * k
  const gap = h * 0.028 * k
  let cy = top
  bubbles.forEach(([side, wf, lines], i) => {
    const start = i / bubbles.length, end = (i + 1) / bubbles.length
    const local = Math.min(1, Math.max(0, (p - start) / (end - start)))
    const gh = lines * lineH + padY * 2
    const gw = bw * wf
    const gx = side === 'me' ? x + w * 0.03 : x + bw - w * 0.03 - gw
    // "escribiendo…" antes de una respuesta mía, mientras el globo anterior está terminando
    if (side === 'me' && p > start - 0.06 && local <= 0.02) {
      ctx.fillStyle = '#999'
      for (let d = 0; d < 3; d++) {
        const on = Math.floor(t * 4) % 3 === d
        ctx.beginPath()
        ctx.arc(gx + w * 0.04 + d * w * 0.035, cy + gh * 0.5, on ? 2.2 : 1.4, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    if (local > 0) {
      const grow = 1 - Math.pow(1 - Math.min(1, local * 3), 3) // el globo se abre rápido
      const cw = gw * grow, ch = gh * grow
      const ox = side === 'me' ? gx : gx + gw - cw
      ctx.fillStyle = side === 'me' ? '#fff' : '#5c5c5c'
      rr(ctx, ox, cy, cw, ch, 4)
      ctx.fill()
      // texto que se escribe: cada línea se llena en su tramo
      ctx.fillStyle = side === 'me' ? '#000' : '#ddd'
      for (let l = 0; l < lines; l++) {
        const lf = Math.min(1, Math.max(0, local * lines - l))
        const full = l === lines - 1 ? 0.55 : 0.88
        const tw = (gw - w * 0.06) * full * lf
        if (tw > 0) ctx.fillRect(ox + w * 0.03, cy + padY + l * lineH + lineH * 0.3, tw, lineH * 0.35)
      }
    }
    cy += gh + gap
  })
}

const SCENES: Record<AsciiScene, Draw> = { web, mobile, seo, brand, app, growth, brandBuild, chat }

/**
 * Ilustración hecha de caracteres. Cada escena se dibuja en un canvas chico
 * (una celda = un pixel) y el brillo de cada pixel elige el caracter que se imprime.
 * Al cambiar de escena, las celdas se "disuelven" de una a otra en orden aleatorio.
 */
export default function AsciiVisual({
  scene,
  className = '',
  progress,
}: {
  scene: AsciiScene
  className?: string
  /** Progreso externo (0..1) para escenas que siguen el scroll; se lee en cada frame, sin re-render. */
  progress?: { current: number }
}) {
  const progressRef = useRef(progress)
  progressRef.current = progress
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
    const ctx = canvas.getContext('2d')
    const off = document.createElement('canvas')
    const offB = document.createElement('canvas')
    const octx = off.getContext('2d', { willReadFrequently: true })
    const octxB = offB.getContext('2d', { willReadFrequently: true })
    if (!ctx || !octx || !octxB) return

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
      const p = progressRef.current?.current ?? 0
      c.setTransform(1, 0, 0, 1, 0, 0)
      c.fillStyle = '#000'
      c.fillRect(0, 0, cols, rows)
      // Las escenas se diseñan en un lienzo "cuadrado" en celdas; se compensa que una celda es más alta que ancha
      c.save()
      c.scale(1, cellW / cellH)
      SCENES[name](c, cols, rows * (cellH / cellW), t, p)
      c.restore()
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (!visible || !cols || !rows) return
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
