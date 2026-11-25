'use client'

import { motion } from 'framer-motion'

/** Entrada suave del contenido nuevo. Sin delay: los paneles ya cubren el cambio de ruta. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  )
}
