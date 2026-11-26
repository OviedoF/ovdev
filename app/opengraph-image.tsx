import { ImageResponse } from 'next/og'
import { SITE_NAME, TAGLINE } from '@/lib/site'
import { geistFonts } from '@/lib/og-fonts'

export const alt = `${SITE_NAME} | ${TAGLINE}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'


export default async function OpenGraphImage() {
  const fonts = await geistFonts()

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
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          <div
            style={{
              width: 132,
              height: 132,
              borderRadius: 34,
              background: '#0A0A0A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="84" height="84" viewBox="0 0 64 64" fill="none">
              <circle cx="21" cy="34" r="13" stroke="#FFFFFF" strokeWidth="8" />
              <path d="M34 16l11 34 11-34" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 30, letterSpacing: 6, color: '#3D3D3D', textTransform: 'uppercase' }}>{SITE_NAME}</div>
            <div style={{ fontSize: 24, color: '#6B6B6B', marginTop: 8 }}>Webs y apps · apps móviles · SEO · marca</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1, letterSpacing: -4 }}>Vos la idea,</div>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1, letterSpacing: -4, color: '#6B6B6B', marginTop: 8 }}>yo el resto.</div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 26, color: '#3D3D3D' }}>
          <div style={{ display: 'flex' }}>Diseño, desarrollo y mantenimiento</div>
          <div style={{ display: 'flex', color: '#0A0A0A' }}>Argentina · remoto</div>
        </div>
      </div>
    ),
    { ...size, fonts },
  )
}
