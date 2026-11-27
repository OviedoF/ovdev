import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Federico Oviedo, desarrollador web freelance',
  description: 'Desarrollador full stack freelance en Rafaela, Santa Fe. Hace más de cuatro años hago sitios web, apps móviles y sistemas a medida para emprendedores, clínicas, comercios y empresas. Hablás con una sola persona, de principio a fin.',
  path: '/about',
})

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children
}
