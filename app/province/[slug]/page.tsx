import { redirect } from 'next/navigation'
import { provinces, getProvinceBySlug } from '@/lib/provinces'
import type { Metadata } from 'next'

interface PageProps {
  params: { slug: string }
}

export async function generateStaticParams() {
  return provinces.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const province = getProvinceBySlug(params.slug)
  if (!province) return {}
  return {
    title: `Artisans isolation en ${province.nom} — Devis gratuit`,
    description: `Trouvez un artisan isolation certifié en ${province.nom}. Primes Renolution disponibles. Devis gratuit sous 24h.`,
  }
}

export default function OldProvinceRedirect({ params }: PageProps) {
  redirect(`/${params.slug}`)
}
