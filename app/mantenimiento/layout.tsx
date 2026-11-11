import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mantenimiento',
  description:
    'Planes mensuales de mantenimiento para sitios web, apps y sistemas: servidor, dominio, copias de seguridad, monitoreo, corrección de errores y ajustes. Desde USD 30 por mes, sin permanencia.',
  alternates: { canonical: '/mantenimiento' },
}

export default function MaintenanceLayout({ children }: { children: React.ReactNode }) {
  return children
}
