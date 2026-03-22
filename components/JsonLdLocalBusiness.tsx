import type { Artisan } from '@/lib/artisans'

interface JsonLdLocalBusinessProps {
  artisan: Artisan
}

export default function JsonLdLocalBusiness({ artisan }: JsonLdLocalBusinessProps) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://isolation-wallonie.be'

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: artisan.nom,
    description: artisan.description,
    url: `${siteUrl}/${artisan.province}/${artisan.commune}/${artisan.slug}`,
    telephone: artisan.tel,
    email: artisan.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: artisan.adresse.split(',')[0],
      addressLocality: artisan.commune,
      addressRegion: 'Wallonie',
      addressCountry: 'BE',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: artisan.note.toFixed(1),
      reviewCount: artisan.nbAvis,
      bestRating: '5',
      worstRating: '1',
    },
    hasCredential: artisan.certifications.map((cert) => ({
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: cert,
    })),
    foundingDate: String(artisan.anneeCreation),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
