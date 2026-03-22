/**
 * Génère le JSON-LD schema.org pour les entreprises scrappées
 * d'une commune (LocalBusiness + ItemList)
 */

export interface EntrepriseScrapee {
  name: string
  address: string
  phone: string
  website: string
  rating: number
  reviews_count: number
  latitude: number | null
  longitude: number | null
  category: string
  place_id?: string
  cid?: string
}

export interface CommuneInfo {
  nom: string
  slug: string
  codePostal?: string
  province?: string
}

/**
 * Génère un JSON-LD ItemList de LocalBusiness
 * À injecter dans le <head> de la page commune
 */
export function generateLocalBusinessJsonLd(
  entreprises: EntrepriseScrapee[],
  commune: CommuneInfo
): Record<string, unknown> {
  const itemListElement = entreprises
    .filter((e) => e.name)
    .map((e, index) => {
      const item: Record<string, unknown> = {
        '@type': 'LocalBusiness',
        name: e.name,
        description: e.category || 'Artisan isolation thermique certifié',
        address: {
          '@type': 'PostalAddress',
          streetAddress: e.address || '',
          addressLocality: commune.nom,
          addressCountry: 'BE',
          ...(commune.codePostal ? { postalCode: commune.codePostal } : {}),
        },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: commune.nom,
        },
      }

      if (e.website) item.url = e.website
      if (e.phone) item.telephone = e.phone

      if (e.latitude != null && e.longitude != null) {
        item.geo = {
          '@type': 'GeoCoordinates',
          latitude: e.latitude,
          longitude: e.longitude,
        }
      }

      if (e.rating > 0) {
        item.aggregateRating = {
          '@type': 'AggregateRating',
          ratingValue: e.rating.toFixed(1),
          reviewCount: Math.max(e.reviews_count, 1),
          bestRating: '5',
          worstRating: '1',
        }
      }

      return {
        '@type': 'ListItem',
        position: index + 1,
        item,
      }
    })

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Artisans isolation à ${commune.nom}`,
    description: `Liste des artisans isolation certifiés à ${commune.nom}, Wallonie`,
    numberOfItems: itemListElement.length,
    itemListElement,
  }
}

/**
 * Génère le JSON-LD BreadcrumbList
 */
export function generateBreadcrumbJsonLd(
  items: Array<{ name: string; url: string }>
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

/**
 * Génère le JSON-LD FAQPage
 */
export function generateFaqJsonLd(
  items: Array<{ question: string; answer: string }>
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

/**
 * Charge les entreprises scrappées pour une commune
 * (à utiliser côté serveur Next.js uniquement)
 */
export async function loadEntreprisesForCommune(
  communeSlug: string
): Promise<EntrepriseScrapee[]> {
  try {
    // Dynamic import pour éviter de charger le fichier côté client
    const { readFileSync, existsSync } = await import('fs')
    const { join } = await import('path')

    const filePath = join(process.cwd(), 'data', 'entreprises.json')
    if (!existsSync(filePath)) return []

    const raw = readFileSync(filePath, 'utf-8')
    const data = JSON.parse(raw) as Record<string, EntrepriseScrapee[]>
    return data[communeSlug] || []
  } catch {
    return []
  }
}

/**
 * Retourne les N meilleures entreprises triées par rating
 */
export function getTopEntreprises(
  entreprises: EntrepriseScrapee[],
  limit = 3
): EntrepriseScrapee[] {
  return [...entreprises]
    .sort((a, b) => b.rating - a.rating || b.reviews_count - a.reviews_count)
    .slice(0, limit)
}
