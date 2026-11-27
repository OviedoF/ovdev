import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Portfolio de sitios web, apps y sistemas a medida',
    description: 'Más de 30 proyectos en uso: sitios web, apps móviles, tiendas online, marketplaces y sistemas de gestión a medida para clientes de Argentina, Chile, Uruguay, Bolivia, Colombia y México.',
    path: '/work',
  }),
  title: { default: 'Portfolio de sitios web, apps y sistemas a medida', template: '%s | OV Studio' },
}

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return children
}
