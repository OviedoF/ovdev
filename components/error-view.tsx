'use client'

import { useEffect } from 'react'

const CHUNK_RE = /ChunkLoadError|Loading chunk|Loading CSS chunk|Failed to fetch dynamically imported module|importing a module script failed/i

/**
 * Pantalla de error autocontenida (no depende de i18n, tema ni navegación: puede renderizarse cuando eso falló).
 * - Si el fallo es de un chunk (deploy nuevo con HTML/JS en caché, típico al abrir un link desde una app), recarga una sola vez.
 * - Si no, muestra el mensaje real para poder diagnosticarlo desde el celular.
 */
export default function ErrorView({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error('[app-error]', error)
    const isChunk = CHUNK_RE.test(`${error?.name} ${error?.message}`)
    if (isChunk) {
      try {
        if (sessionStorage.getItem('chunk-reloaded') !== '1') {
          sessionStorage.setItem('chunk-reloaded', '1')
          window.location.reload()
        }
      } catch {
        /* sin storage: se muestra la pantalla */
      }
    }
  }, [error])

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '24px', fontFamily: 'system-ui, sans-serif', background: '#fff', color: '#111' }}>
      <p style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12, opacity: 0.6 }}>— error</p>
      <h1 style={{ fontSize: 32, fontWeight: 800, margin: '12px 0' }}>Algo salió mal</h1>
      <p style={{ opacity: 0.7, maxWidth: 480 }}>Probá recargar la página. Si sigue pasando, escribime y lo arreglo.</p>
      <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
        <button onClick={() => reset()} style={{ padding: '12px 20px', background: '#111', color: '#fff', border: 0, borderRadius: 999, fontWeight: 600 }}>
          Reintentar
        </button>
        <a href="/" style={{ padding: '12px 20px', border: '1px solid #111', borderRadius: 999, color: '#111', textDecoration: 'none', fontWeight: 600 }}>
          Ir al inicio
        </a>
      </div>
      <pre style={{ marginTop: 28, fontSize: 11, opacity: 0.5, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
        {error?.name}: {error?.message}
        {error?.digest ? `\ndigest: ${error.digest}` : ''}
      </pre>
    </main>
  )
}
