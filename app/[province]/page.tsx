import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProvinceBySlug, getAllProvinceSlugs } from '@/lib/provinces'
import { getCommunesByProvince } from '@/lib/communes'
import { getArtisansByProvince } from '@/lib/artisans'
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
    title: `Isolation en ${province.nom} 2025 — Artisans RGE | Devis Gratuit`,
    description: `Trouvez un artisan isolation certifié RGE en ${province.nom}. Primes Renolution disponibles. Devis gratuit en 24h dans toutes les communes de ${province.nom}.`,
    alternates: { canonical: `${BASE_URL}/${province.slug}` },
    openGraph: {
      title: `Isolation en ${province.nom} 2025 — Artisans RGE`,
      description: `Trouvez un artisan isolation certifié en ${province.nom}. Devis gratuit sous 24h.`,
      url: `${BASE_URL}/${province.slug}`,
    },
  }
}

export default function ProvincePage({ params }: Props) {
  const province = getProvinceBySlug(params.province)
  if (!province) notFound()

  const communesProvince = getCommunesByProvince(province.slug)
  const artisansProvince = getArtisansByProvince(province.slug)

  const maxPrime = Math.max(
    ...communesProvince.map((c) => c.primesIsolation.toiture)
  )

  const breadcrumbs = [
    { name: 'Accueil', url: BASE_URL },
    { name: province.nom, url: `${BASE_URL}/${province.slug}` },
  ]

  return (
    <>
      <JsonLdBreadcrumb items={breadcrumbs} />

      {/* HERO */}
      <section className="hero-gradient text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-white/60 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <span className="mx-2 text-white/30">›</span>
            <span className="text-white font-medium">{province.nom}</span>
          </nav>
          <h1 className="font-sans font-extrabold text-4xl md:text-5xl leading-tight tracking-tight mb-4">
            Isolation en {province.nom}
          </h1>
          <p className="text-lg text-white/75 mb-8 max-w-2xl font-light leading-relaxed">
            Trouvez un artisan isolation certifié RGE dans votre commune.
            Primes Renolution jusqu&apos;à{' '}
            <strong className="text-white font-semibold">{maxPrime.toLocaleString('fr-BE')} €</strong>.
            Devis gratuit sous 24h.
          </p>
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-5 py-3 text-center border border-white/10">
              <p className="text-2xl font-bold text-white">{communesProvince.length}</p>
              <p className="text-xs text-white/60 mt-0.5">communes</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-5 py-3 text-center border border-white/10">
              <p className="text-2xl font-bold text-white">{artisansProvince.length}</p>
              <p className="text-xs text-white/60 mt-0.5">artisans certifiés</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-5 py-3 text-center border border-white/10">
              <p className="text-2xl font-bold text-amber-300">4.8/5</p>
              <p className="text-xs text-white/60 mt-0.5">note moyenne</p>
            </div>
          </div>
          <Link href="/devis" className="btn-amber text-base py-3.5 px-8">
            Obtenir mon devis gratuit →
          </Link>
        </div>
      </section>

      {/* COMMUNES */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-sans font-bold text-2xl text-navy-900">
                Communes de {province.nom}
              </h2>
              <p className="text-gray-500 mt-1 text-sm">
                {communesProvince.length} communes avec artisans certifiés RGE
              </p>
            </div>
            <Link
              href={`/${province.slug}/communes`}
              className="text-blue-700 hover:text-blue-900 font-medium text-sm hidden md:block"
            >
              Voir toutes les communes →
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {communesProvince.map((commune) => (
              <Link
                key={commune.slug}
                href={`/${province.slug}/${commune.slug}`}
                className="card p-4 hover:border-blue-300 group"
              >
                <h3 className="font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                  {commune.nom}
                </h3>
                <p className="text-sm text-gray-500 mt-1">CP {commune.codePostal}</p>
                <p className="text-xs text-green-700 mt-2 font-medium">
                  Prime toiture : {commune.primesIsolation.toiture.toLocaleString('fr-BE')} €
                </p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-6 md:hidden">
            <Link
              href={`/${province.slug}/communes`}
              className="text-blue-700 hover:text-blue-900 font-medium"
            >
              Voir toutes les communes →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="hero-gradient text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-sans font-extrabold text-2xl md:text-3xl mb-3">
            Besoin d&apos;un artisan isolation en {province.nom} ?
          </h2>
          <p className="text-white/75 mb-6 max-w-xl mx-auto text-base leading-relaxed">
            Recevez jusqu&apos;à 3 devis gratuits d&apos;artisans certifiés RGE dans votre commune.
            Réponse garantie sous 24h.
          </p>
          <Link href="/devis" className="btn-amber text-base py-3.5 px-8">
            Obtenir mon devis gratuit →
          </Link>
        </div>
      </section>

      {/* FOOTER SEO */}
      <section className="py-8 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Chef-lieu</h3>
              <p className="text-gray-600 text-sm">{province.chefLieu}</p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Provinces voisines</h3>
              <div className="flex flex-wrap gap-2">
                {province.provincesVoisines.map((p) => (
                  <Link
                    key={p}
                    href={`/${p}`}
                    className="text-sm text-blue-700 hover:underline capitalize"
                  >
                    {p.replace('-', ' ')}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
