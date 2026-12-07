/** Datos de contacto y URL del sitio, compartidos entre páginas, metadata y sitemap. */

export const EMAIL = 'oviedofederico39@gmail.com'
export const WHATSAPP = '543492621665'

/** URL pública. El dominio propio es el valor por defecto; NEXT_PUBLIC_SITE_URL lo pisa (p. ej. en un preview). */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://ovstudio.tech'

/** Galería de templates listas para usar. */
export const TEMPLATES_URL = 'https://templates.ovstudio.tech'

export const SITE_NAME = 'OV Studio'
export const TAGLINE = 'Vos la idea, yo el resto'

export function waLink(text: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`
}
