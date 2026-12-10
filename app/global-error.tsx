'use client'

import ErrorView from '@/components/error-view'

export default function GlobalError(props: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="es">
      <body>
        <ErrorView {...props} />
      </body>
    </html>
  )
}
