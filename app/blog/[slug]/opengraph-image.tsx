import { ImageResponse } from 'next/og'
import { getPost } from '@/lib/blog'
import { SITE_NAME } from '@/lib/site'
import { geistFonts } from '@/lib/og-fonts'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** Imagen de Open Graph por nota: marca arriba, título grande, fecha y lectura abajo. */
export default async function PostOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  const fonts = await geistFonts()
  const title = post?.title ?? SITE_NAME
  const big = title.length > 70
  const date = post ? new Date(post.date).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : ''

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#FFFFFF',
          color: '#0A0A0A',
          fontFamily: 'Geist, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <div style={{ width: 72, height: 72, borderRadius: 20, background: '#0A0A0A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="46" height="46" viewBox="0 0 64 64" fill="none">
              <circle cx="21" cy="34" r="13" stroke="#FFFFFF" strokeWidth="8" />
              <path d="M34 16l11 34 11-34" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div style={{ fontSize: 26, letterSpacing: 5, color: '#3D3D3D', textTransform: 'uppercase' }}>{`${SITE_NAME} · Notas`}</div>
        </div>

        <div style={{ display: 'flex', fontSize: big ? 56 : 68, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2.5, maxWidth: 1000 }}>{title}</div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 24, color: '#3D3D3D', borderTop: '2px solid #D4D4D4', paddingTop: 28 }}>
          <div style={{ display: 'flex' }}>{date}</div>
          <div style={{ display: 'flex', color: '#0A0A0A' }}>{post ? `${post.readingMinutes} min de lectura` : ''}</div>
        </div>
      </div>
    ),
    { ...size, fonts },
  )
}
