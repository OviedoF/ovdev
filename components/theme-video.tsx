'use client'

import { useEffect, useState } from 'react'
import { isLocalMedia, themeThumbUrl, themeVideoUrls, type ThemeData } from '@/lib/theme'

type Props = {
  theme: ThemeData
  className?: string
  /** Ancho del poster (thumbnail JPG) que se ve mientras carga el video */
  posterWidth?: number
  style?: React.CSSProperties
} & Record<`data-${string}`, string | boolean | undefined>

/* ---------- Primera interacción ----------
 * Los GIF locales no tienen versión en video y pesan (paper-white.gif: 2,4 MB). Hasta que la persona
 * mueve el mouse, scrollea o toca una tecla se muestra el JPG estático; recién ahí se pide el GIF.
 * Así no compite con la carga inicial ni con el LCP.
 */
let interacted = false
const waiting = new Set<() => void>()
const EVENTS = ['pointermove', 'pointerdown', 'scroll', 'keydown', 'touchstart', 'wheel'] as const

function onFirstInteraction() {
  interacted = true
  EVENTS.forEach((ev) => window.removeEventListener(ev, onFirstInteraction))
  waiting.forEach((fn) => fn())
  waiting.clear()
}

function useAfterInteraction(enabled: boolean) {
  const [ready, setReady] = useState(interacted)
  useEffect(() => {
    if (!enabled || interacted) {
      setReady(true)
      return
    }
    const fn = () => setReady(true)
    waiting.add(fn)
    EVENTS.forEach((ev) => window.addEventListener(ev, onFirstInteraction, { passive: true, once: true }))
    return () => {
      waiting.delete(fn)
    }
  }, [enabled])
  return ready
}

/**
 * Reemplazo liviano del GIF de tema: <video> muteado en loop (decodificación por hardware)
 * con poster JPG optimizado. Mismo look, ~1% del peso y casi cero CPU.
 */
export default function ThemeVideo({ theme, className = '', posterWidth = 640, style, ...data }: Props) {
  const local = isLocalMedia(theme)
  const animate = useAfterInteraction(local)

  // Temas con GIF local: no hay versión en video; JPG estático hasta la primera interacción y después el GIF.
  if (local) {
    return (
      <img
        key={theme.code}
        {...data}
        src={animate ? theme.gifUrl : theme.imageUrl}
        alt=""
        className={className}
        style={style}
        decoding="async"
        aria-hidden
      />
    )
  }
  const { mp4, webm } = themeVideoUrls(theme)
  return (
    <video
      key={theme.code}
      {...data}
      className={className}
      style={style}
      poster={themeThumbUrl(theme, posterWidth)}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      aria-hidden
    >
      <source src={webm} type="video/webm" />
      <source src={mp4} type="video/mp4" />
    </video>
  )
}
