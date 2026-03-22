import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProvinceBySlug } from '@/lib/provinces'
import { getCommuneBySlug } from '@/lib/communes'
import { getArtisanBySlug, getAllArtisanSlugs } from '@/lib/artisans'
import DevisForm from '@/components/DevisForm'
import StarRating from '@/components/StarRating'
import JsonLdLocalBusiness from '@/components/JsonLdLocalBusiness'
import JsonLdBreadcrumb from '@/components/JsonLdBreadcrumb'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://isolation-wallonie.be'

interface Props {
  params: { province: string; commune: string; slug: string }
}

export async function generateStaticParams() {
  return getAllArtisanSlugs()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const artisan = getArtisanBySlug(params.slug)
  const commune = getCommuneBySlug(params.commune)
  const province = getProvinceBySlug(params.province)
  if (!artisan || !commune || !province) return {}

  const title = `${artisan.nom} — Artisan isolation à ${commune.nom} | IsolationWallonie`
  const description = `${artisan.nom}, artisan isolation certifié ${artisan.certifications.join(', ')} à ${commune.nom} (${province.nom}). ${artisan.description.slice(0, 100)}... Devis gratuit.`
  const url = `${BASE_URL}/${province.slug}/${commune.slug}/${artisan.slug}`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url },
  }
}

export default function ArtisanPage({ params }: Props) {
  const artisan = getArtisanBySlug(params.slug)
  const commune = getCommuneBySlug(params.commune)
  const province = getProvinceBySlug(params.province)

  if (!artisan || !commune || !province) notFound()

  const breadcrumbs = [
    { name: 'Accueil', url: BASE_URL },
    { name: province.nom, url: `${BASE_URL}/${province.slug}` },
    { name: commune.nom, url: `${BASE_URL}/${province.slug}/${commune.slug}` },
    { name: artisan.nom, url: `${BASE_URL}/${province.slug}/${commune.slug}/${artisan.slug}` },
  ]

  const anneesExperience = new Date().getFullYear() - artisan.anneeCreation

  return (
    <>
      <JsonLdLocalBusiness artisan={artisan} />
      <JsonLdBreadcrumb items={breadcrumbs} />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-gray-600">
            <Link href="/" className="hover:text-primary-600 transition-colors">Accueil</Link>
            <span className="mx-2 text-gray-300">›</span>
            <Link href={`/${province.slug}`} className="hover:text-primary-600 transition-colors">{province.nom}</Link>
            <span className="mx-2 text-gray-300">›</span>
            <Link href={`/${province.slug}/${commune.slug}`} className="hover:text-primary-600 transition-colors">{commune.nom}</Link>
            <span className="mx-2 text-gray-300">›</span>
            <span className="text-navy-900 font-semibold">{artisan.nom}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Colonne principale */}
          <div className="md:col-span-2 space-y-8">
            {/* En-tête artisan */}
            <div className="card p-7">
              <div className="flex items-start gap-5">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-800 font-bold text-2xl">{artisan.nom.charAt(0)}</span>
                </div>
                <div className="flex-1">
                  <h1 className="text-2xl font-bold text-gray-900">{artisan.nom}</h1>
                  <p className="text-gray-500 mt-0.5">
                    Artisan isolation · {commune.nom}, {province.nom}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <StarRating rating={artisan.note} />
                    <span className="font-bold text-navy-900">{artisan.note.toFixed(1)}/5</span>
                    <span className="text-sm text-gray-500">({artisan.nbAvis} avis vérifiés)</span>
                  </div>
                </div>
              </div>

              {/* Certifications */}
              <div className="flex flex-wrap gap-2 mt-5">
                {artisan.certifications.map((cert) => (
                  <span key={cert} className="bg-green-100 text-green-800 text-sm font-semibold px-3 py-1 rounded-full">
                    ✓ {cert}
                  </span>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="card p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-3">Présentation</h2>
              <p className="text-gray-600 leading-relaxed">{artisan.description}</p>
              <div className="grid grid-cols-2 gap-4 mt-5">
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-500">Fondé en</p>
                  <p className="text-xl font-bold text-gray-900">{artisan.anneeCreation}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-500">Expérience</p>
                  <p className="text-xl font-bold text-gray-900">{anneesExperience} ans</p>
                </div>
              </div>
            </div>

            {/* Spécialités */}
            <div className="card p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Spécialités</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {artisan.specialites.map((spec) => (
                  <div key={spec} className="flex items-center gap-2 bg-blue-50 rounded-xl px-4 py-3">
                    <svg className="w-4 h-4 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm font-medium text-blue-800">{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Avantages */}
            <div className="card p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Pourquoi choisir cet artisan ?</h2>
              <ul className="space-y-3">
                {[
                  `Certifié ${artisan.certifications.join(' & ')} — garantie qualité`,
                  `${anneesExperience} ans d'expérience en isolation thermique`,
                  'Accompagnement dans le montage de votre dossier de primes Renolution',
                  'Devis gratuit et sans engagement sous 24h',
                  'Matériaux conformes aux normes belges en vigueur',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                    <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Retour commune */}
            <div className="text-center">
              <Link
                href={`/${province.slug}/${commune.slug}`}
                className="text-blue-700 hover:text-blue-900 font-medium text-sm hover:underline"
              >
                ← Retour aux artisans de {commune.nom}
              </Link>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Formulaire devis */}
            <DevisForm
              codePostalDefault={commune.codePostal}
              communeDefault={commune.nom}
              provinceDefault={province.nom}
            />

            {/* Coordonnées */}
            <div className="card p-5">
              <h3 className="font-bold text-gray-900 mb-4">Coordonnées</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <svg className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-sm text-gray-700">{artisan.adresse}</span>
                </div>
                <a href={`tel:${artisan.tel}`} className="flex items-center gap-3 hover:text-primary-600 group">
                  <svg className="w-4 h-4 text-gray-400 group-hover:text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="text-sm font-medium text-navy-900">{artisan.tel}</span>
                </a>
                <a href={`mailto:${artisan.email}`} className="flex items-center gap-3 hover:text-primary-600 group">
                  <svg className="w-4 h-4 text-gray-400 group-hover:text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm text-gray-700 truncate">{artisan.email}</span>
                </a>
                <a
                  href={artisan.siteWeb}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-primary-600 group"
                >
                  <svg className="w-4 h-4 text-gray-400 group-hover:text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                  <span className="text-sm text-primary-600 font-medium truncate">Site web</span>
                </a>
              </div>
            </div>

            {/* Badge SIRET */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <p className="text-xs text-gray-500 mb-1">N° BCE entreprise</p>
              <p className="text-sm font-mono text-gray-700">{artisan.siret}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
