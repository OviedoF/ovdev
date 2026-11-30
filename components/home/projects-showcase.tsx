'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import HomeProjects from './projects'

// El carrusel WebGL se carga sólo en el cliente y sólo si vale la pena
const Projects3D = dynamic(() => import('./projects-3d'), { ssr: false, loading: () => <div className="h-[100svh]" /> })

function supportsWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

/**
 * Sección de trabajos del home.
 * Desktop con WebGL y sin reduced-motion → anillo 3D (R3F). Si no → carrusel horizontal clásico.
 */
export default function HomeProjectsShowcase() {
  const [mode, setMode] = useState<'pending' | '3d' | 'fallback'>('pending')
  const placeholder = useRef<HTMLElement>(null)

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!(desktop && !reduce && supportsWebGL())) {
      setMode('fallback')
      return
    }
    // three.js pesa y tarda en arrancar: se descarga recién cuando la sección está a una pantalla de distancia,
    // no al cargar la home (antes sumaba ~0,9 s de JavaScript y bajaba el puntaje de rendimiento en desktop).
    const el = placeholder.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setMode('3d')
          io.disconnect()
        }
      },
      { rootMargin: '100% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  if (mode === 'pending') return <section ref={placeholder} className="h-[100svh]" aria-hidden />
  return mode === '3d' ? <Projects3D /> : <HomeProjects />
}
