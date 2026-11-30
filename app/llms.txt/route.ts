import { projects } from '@/lib/projects'
import { SITE_URL, SITE_NAME, EMAIL, WHATSAPP } from '@/lib/site'
import { PERSON_NAME, CITY, REGION } from '@/lib/seo'

/**
 * /llms.txt: resumen del sitio en Markdown para modelos de lenguaje (ChatGPT, Claude, Perplexity…).
 * Se arma con los mismos datos del sitio, así la lista de casos no queda vieja.
 * Formato propuesto en https://llmstxt.org
 */
export const dynamic = 'force-static'

export function GET() {
  const cases = projects
    .map((p) => `- [${p.title}](${SITE_URL}/work/${p.slug}): ${p.subtitle}`)
    .join('\n')

  const body = `# ${SITE_NAME}

> Estudio de ${PERSON_NAME}, desarrollador full stack freelance de ${CITY}, ${REGION} (Argentina). Diseña, desarrolla y mantiene sitios web, apps móviles y sistemas a medida para negocios de Argentina, Chile, Uruguay, México, Bolivia, Colombia, España y El Salvador. El cliente habla con una sola persona de principio a fin.

## Servicios

- Diseño y desarrollo de sitios web: institucionales, landings y tiendas online.
- Apps móviles para iOS y Android.
- Sistemas a medida: gestión, turnos, facturación electrónica (AFIP/ARCA en Argentina, CFDI 4.0 en México), marketplaces y paneles de administración.
- SEO local, ficha de Google Maps y campañas de Google Ads y Meta Ads.
- Mantenimiento mensual: servidor, dominio, copias de seguridad, monitoreo, corrección de errores y ajustes.

## Precios y plazos

- Desarrollo: precio cerrado antes de empezar, según el alcance.
- Plazos de referencia: una web simple, una o dos semanas; una tienda online, de dos a cuatro semanas; una app, de uno a dos meses; un sistema a medida, de dos a tres meses.
- Mantenimiento mensual, sin permanencia: Básico USD 30, Completo USD 50, Visibilidad USD 80 y Crecimiento USD 130 por mes. Detalle en ${SITE_URL}/mantenimiento

## Páginas principales

- [Inicio](${SITE_URL}/)
- [Sobre mí](${SITE_URL}/about): quién es, cómo trabaja y preguntas frecuentes.
- [Trabajos](${SITE_URL}/work): portfolio completo.
- [Planes de mantenimiento](${SITE_URL}/mantenimiento)
- [Software para clínicas dentales](${SITE_URL}/odontologos)
- [Software para estudios jurídicos](${SITE_URL}/estudios-juridicos)
- [Blog](${SITE_URL}/blog): guías para quien va a contratar una web, una app o un sistema.
- [Contacto y presupuesto](${SITE_URL}/contact)

## Casos de estudio

${cases}

## Contacto

- Email: ${EMAIL}
- WhatsApp: +${WHATSAPP}
`

  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
}
