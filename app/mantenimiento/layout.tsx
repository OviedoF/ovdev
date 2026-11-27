import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'

export const metadata: Metadata = pageMeta({
  title: 'Mantenimiento mensual de sitios web, apps y sistemas',
  description: 'Planes mensuales de mantenimiento para sitios web, apps y sistemas: servidor, dominio, copias de seguridad, monitoreo, corrección de errores y ajustes. Desde USD 30 por mes, sin permanencia.',
  path: '/mantenimiento',
})

export default function MaintenanceLayout({ children }: { children: React.ReactNode }) {
  return children
}
