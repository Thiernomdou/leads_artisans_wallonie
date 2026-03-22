import { notFound, redirect } from 'next/navigation'
import { artisans, getArtisanBySlug } from '@/lib/artisans'
import type { Metadata } from 'next'

interface PageProps {
  params: { slug: string }
}

export async function generateStaticParams() {
  return artisans.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const artisan = getArtisanBySlug(params.slug)
  if (!artisan) return {}
  return {
    title: `${artisan.nom} — Artisan isolation à ${artisan.commune}`,
    description: artisan.description,
  }
}

export default function ArtisanRedirectPage({ params }: PageProps) {
  const artisan = getArtisanBySlug(params.slug)
  if (!artisan) notFound()

  // Redirect to new route structure
  redirect(`/${artisan.province}/${artisan.commune}/${artisan.slug}`)
}
