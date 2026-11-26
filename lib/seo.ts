import type { Metadata } from 'next'
import { SITE_URL, SITE_NAME, EMAIL, WHATSAPP } from '@/lib/site'

/** Datos públicos que se repiten en metadatos y datos estructurados. */
export const PERSON_NAME = 'Federico Oviedo'
export const WORKANA_URL = 'https://www.workana.com/freelancer/d5784bf7cfedad314d2ca39fe1f24fa7'
export const CITY = 'Rafaela'
export const REGION = 'Santa Fe'
export const COUNTRY = 'AR'
export const OG_LOCALE = 'es_AR'

type PageMetaInput = {
  title: string
  description: string
  /** Ruta absoluta dentro del sitio, p. ej. "/about" */
  path: string
  type?: 'website' | 'article'
  /** Imagen de Open Graph. Si no se pasa, Next usa la de la raíz o la de la carpeta de la ruta. */
  image?: string
  publishedTime?: string
  /** true para no indexar (p. ej. una página de error) */
  noindex?: boolean
}

/**
 * Metadatos completos de una página: título, descripción, canónica, Open Graph y Twitter,
 * todos coherentes entre sí. Úsalo en vez de armar el objeto a mano en cada layout.
 */
export function pageMeta({ title, description, path, type = 'website', image, publishedTime, noindex }: PageMetaInput): Metadata {
  const url = `${SITE_URL}${path}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: OG_LOCALE,
      type,
      ...(image ? { images: [{ url: image }] } : {}),
      ...(type === 'article' && publishedTime ? { publishedTime, authors: [PERSON_NAME] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  }
}

/* ------------------------------------------------------------------ */
/* JSON-LD                                                             */
/* ------------------------------------------------------------------ */

type JsonLd = Record<string, unknown>

const personId = `${SITE_URL}/#person`
const orgId = `${SITE_URL}/#business`
const siteId = `${SITE_URL}/#website`

/** Quién está detrás del sitio. */
export function personJsonLd(): JsonLd {
  return {
    '@type': 'Person',
    '@id': personId,
    name: PERSON_NAME,
    url: `${SITE_URL}/about`,
    jobTitle: 'Desarrollador web y móvil',
    email: `mailto:${EMAIL}`,
    sameAs: [WORKANA_URL],
    worksFor: { '@id': orgId },
    address: { '@type': 'PostalAddress', addressLocality: CITY, addressRegion: REGION, addressCountry: COUNTRY },
  }
}

/** El estudio como servicio profesional, con lo que ofrece. */
export function businessJsonLd(): JsonLd {
  return {
    '@type': 'ProfessionalService',
    '@id': orgId,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/apple-icon.png`,
    image: `${SITE_URL}/opengraph-image`,
    email: EMAIL,
    telephone: `+${WHATSAPP}`,
    founder: { '@id': personId },
    address: { '@type': 'PostalAddress', addressLocality: CITY, addressRegion: REGION, addressCountry: COUNTRY },
    areaServed: ['AR', 'CL', 'UY', 'MX'],
    priceRange: '$$',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Diseño y desarrollo de sitios web' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Desarrollo de apps móviles' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sistemas a medida' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mantenimiento mensual', url: `${SITE_URL}/mantenimiento` } },
      ],
    },
  }
}

export function websiteJsonLd(): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': siteId,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: 'es',
    publisher: { '@id': orgId },
  }
}

/** Grafo de la raíz: persona, negocio y sitio, enlazados entre sí. */
export function rootJsonLd(): JsonLd {
  return { '@context': 'https://schema.org', '@graph': [personJsonLd(), businessJsonLd(), websiteJsonLd()] }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE_URL}${it.path}` })),
  }
}

export function blogPostingJsonLd(post: { slug: string; title: string; description: string; date: string; tags: string[] }): JsonLd {
  const url = `${SITE_URL}/blog/${post.slug}`
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#post`,
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: 'es',
    keywords: post.tags.join(', '),
    url,
    mainEntityOfPage: url,
    image: `${url}/opengraph-image`,
    author: { '@id': personId },
    publisher: { '@id': orgId },
  }
}

export function faqJsonLd(items: { q: string; a: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a } })),
  }
}
