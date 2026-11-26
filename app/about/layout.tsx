import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Sobre mí',
  description: 'Soy Federico Oviedo. Hace más de cuatro años hago apps móviles, sitios y sistemas web para emprendedores, clínicas, comercios y empresas. Hablás con una sola persona, de principio a fin.',
  path: '/about',
})

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children
}
