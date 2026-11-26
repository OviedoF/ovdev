import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Contacto',
  description: 'Contame tu idea en dos líneas. Te respondo en menos de 24 horas con cómo lo haría, cuánto sale y cuánto tarda.',
  path: '/contact',
})

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
