import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Trabajos',
    description: 'Sitios web, apps móviles, tiendas online y sistemas a medida que hoy están en uso. Proyectos entregados en Argentina, Chile, Uruguay y México.',
    path: '/work',
  }),
  title: { default: 'Trabajos', template: '%s | OV Studio' },
}

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return children
}
