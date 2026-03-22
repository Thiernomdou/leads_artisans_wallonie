import { notFound, redirect } from 'next/navigation'
import { communes, getCommuneBySlug } from '@/lib/communes'
import type { Metadata } from 'next'

interface PageProps {
  params: { slug: string }
}

export async function generateStaticParams() {
  return communes.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const commune = getCommuneBySlug(params.slug)
  if (!commune) return {}
  return {
    title: `Isolation à ${commune.nom} — Artisans RGE | IsolationWallonie`,
    description: `Trouvez un artisan isolation certifié RGE à ${commune.nom}. Devis gratuit sous 24h. Primes Renolution disponibles.`,
  }
}

export default function CommuneRedirectPage({ params }: PageProps) {
  const commune = getCommuneBySlug(params.slug)
  if (!commune) notFound()

  // Redirect to new route structure
  redirect(`/${commune.province}/${commune.slug}`)
}
