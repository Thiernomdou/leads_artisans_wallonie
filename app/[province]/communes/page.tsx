import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProvinceBySlug, getAllProvinceSlugs } from '@/lib/provinces'
import { getCommunesByProvince } from '@/lib/communes'
import JsonLdBreadcrumb from '@/components/JsonLdBreadcrumb'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://isolation-wallonie.be'

interface Props {
  params: { province: string }
}

export async function generateStaticParams() {
  return getAllProvinceSlugs().map((slug) => ({ province: slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const province = getProvinceBySlug(params.province)
  if (!province) return {}

  return {
    title: `Communes de ${province.nom} — Artisans isolation RGE | IsolationWallonie`,
    description: `Liste des communes de ${province.nom} avec artisans isolation certifiés RGE. Primes Renolution disponibles. Devis gratuit sous 24h.`,
    alternates: { canonical: `${BASE_URL}/${province.slug}/communes` },
  }
}

export default function CommunesProvincePage({ params }: Props) {
  const province = getProvinceBySlug(params.province)
  if (!province) notFound()

  const communesProvince = getCommunesByProvince(province.slug)

  const breadcrumbs = [
    { name: 'Accueil', url: BASE_URL },
    { name: province.nom, url: `${BASE_URL}/${province.slug}` },
    { name: 'Communes', url: `${BASE_URL}/${province.slug}/communes` },
  ]

  return (
    <>
      <JsonLdBreadcrumb items={breadcrumbs} />

      {/* Header */}
      <section className="hero-gradient text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-white/60 mb-4">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <span className="mx-2 text-white/30">›</span>
            <Link href={`/${province.slug}`} className="hover:text-white transition-colors">{province.nom}</Link>
            <span className="mx-2 text-white/30">›</span>
            <span className="text-white">Communes</span>
          </nav>
          <h1 className="font-sans font-extrabold text-3xl md:text-4xl leading-tight tracking-tight mb-3">
            Communes de {province.nom}
          </h1>
          <p className="text-white/75 max-w-xl text-base font-light leading-relaxed">
            {communesProvince.length} communes avec artisans isolation certifiés RGE.
            Primes Renolution disponibles dans chaque commune.
          </p>
        </div>
      </section>

      {/* Liste communes */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {communesProvince.map((commune) => (
              <Link
                key={commune.slug}
                href={`/${province.slug}/${commune.slug}`}
                className="card p-5 hover:border-blue-300 group"
              >
                <h2 className="font-bold text-gray-900 group-hover:text-blue-700 transition-colors mb-1">
                  {commune.nom}
                </h2>
                <p className="text-sm text-gray-500 mb-3">
                  CP {commune.codePostal} · {commune.population.toLocaleString('fr-BE')} hab.
                </p>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Prime toiture</span>
                    <span className="font-semibold text-green-700">
                      {commune.primesIsolation.toiture.toLocaleString('fr-BE')} €
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Prime ITE</span>
                    <span className="font-semibold text-green-700">
                      {commune.primesIsolation.ite.toLocaleString('fr-BE')} €
                    </span>
                  </div>
                </div>
                <p className="text-xs text-blue-600 mt-3 font-medium group-hover:underline">
                  Voir les artisans →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="hero-gradient text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-sans font-extrabold text-2xl mb-3">
            Vous ne trouvez pas votre commune ?
          </h2>
          <p className="text-white/75 mb-5 text-base leading-relaxed">
            Remplissez notre formulaire de devis et nous vous mettons en relation avec
            des artisans certifiés dans votre secteur.
          </p>
          <Link href="/devis" className="btn-amber py-3 px-8">
            Obtenir mon devis gratuit →
          </Link>
        </div>
      </section>
    </>
  )
}
