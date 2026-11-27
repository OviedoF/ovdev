import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Presupuesto para tu sitio web, app o sistema',
  description: 'Pedí un presupuesto para tu sitio web, app móvil o sistema a medida. Contame la idea en dos líneas y te respondo en menos de 24 horas con cómo lo haría, cuánto sale y cuánto tarda.',
  path: '/contact',
})

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
