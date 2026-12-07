import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import CursorFollower from '@/components/cursor-follower'
import { TransitionProvider } from '@/lib/transition-context'
import TransitionOverlay from '@/components/transition-overlay'
import { I18nProvider } from '@/lib/i18n'
import { ThemeProvider } from '@/lib/theme'
import SmoothScroll from '@/components/smooth-scroll'
import { SITE_URL, SITE_NAME } from '@/lib/site'
import { PERSON_NAME, OG_LOCALE, rootJsonLd } from '@/lib/seo'
import JsonLd from '@/components/json-ld'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
// Serif itálica para remates editoriales (p. ej. "que vendan." en Qué hacemos)
const serifDisplay = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif-display" });

const HOME_TITLE = 'Desarrollador web y de apps freelance'
const DESCRIPTION = 'Federico Oviedo, desarrollador freelance. Hago sitios web, apps móviles y sistemas a medida para negocios de cualquier parte del mundo, con plan de mantenimiento mensual.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${HOME_TITLE} | ${SITE_NAME}`, template: `%s | ${SITE_NAME}` },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: PERSON_NAME, url: `${SITE_URL}/about` }],
  creator: PERSON_NAME,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: OG_LOCALE,
    url: SITE_URL,
    title: `${HOME_TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
  },
  twitter: { card: 'summary_large_image', title: `${HOME_TITLE} | ${SITE_NAME}`, description: DESCRIPTION },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFFFF' },
    { media: '(prefers-color-scheme: dark)', color: '#0A0A0A' },
  ],
  width: 'device-width',
  initialScale: 1,
}

const themeScript = `
(function(){
  try {
    var t = localStorage.getItem('portfolio-theme');
    if (t && ['paper-white','deep-forests','underwater','pink-horizon','cat-sunset','miracle-night','route-dream','no-angels','tomorrow'].indexOf(t) !== -1) {
      document.documentElement.setAttribute('data-theme', t);
    } else {
      document.documentElement.setAttribute('data-theme', 'paper-white');
    }
  } catch(e) {
    document.documentElement.setAttribute('data-theme', 'paper-white');
  }
})();
`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <JsonLd data={rootJsonLd()} />
      </head>
      <body className={`font-sans antialiased ${serifDisplay.variable}`}>
        <ThemeProvider>
          <I18nProvider>
            <TransitionProvider>
              <SmoothScroll>
                <CursorFollower />
                <TransitionOverlay />
                {children}
              </SmoothScroll>
            </TransitionProvider>
          </I18nProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
