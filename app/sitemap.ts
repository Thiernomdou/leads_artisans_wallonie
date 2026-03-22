import { MetadataRoute } from 'next'
import { provinces } from '@/lib/provinces'
import { communes } from '@/lib/communes'
import { artisans } from '@/lib/artisans'

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://isolation-wallonie.be'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/devis`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/primes`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/guides`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${baseUrl}/mentions-legales`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${baseUrl}/confidentialite`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
  ]

  const provinceRoutes: MetadataRoute.Sitemap = provinces.flatMap((p) => [
    {
      url: `${baseUrl}/${p.slug}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/${p.slug}/communes`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
  ])

  const communeRoutes: MetadataRoute.Sitemap = communes.map((c) => ({
    url: `${baseUrl}/${c.province}/${c.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }))

  const artisanRoutes: MetadataRoute.Sitemap = artisans.map((a) => ({
    url: `${baseUrl}/${a.province}/${a.commune}/${a.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticRoutes, ...provinceRoutes, ...communeRoutes, ...artisanRoutes]
}
