import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProvinceBySlug } from '@/lib/provinces'
import { getCommuneBySlug, getCommunesByProvince, communes } from '@/lib/communes'
import { getArtisansByCommune } from '@/lib/artisans'
import { getCommunesProches } from '@/lib/utils/haversine'
import DevisForm from '@/components/DevisForm'
import ReassuranceBand from '@/components/ReassuranceBand'
import PrixTable from '@/components/PrixTable'
import PrimesBlock from '@/components/PrimesBlock'
import ArtisanCard from '@/components/ArtisanCard'
import MaillageInterne from '@/components/MaillageInterne'
import JsonLdBreadcrumb from '@/components/JsonLdBreadcrumb'
import JsonLdFaq from '@/components/JsonLdFaq'
import JsonLdScript from '@/components/JsonLdScript'
import StarRating from '@/components/StarRating'
import { loadEntreprisesForCommune, generateLocalBusinessJsonLd } from '@/lib/utils/generateJsonLd'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://isolation-wallonie.be'

interface Props {
  params: { province: string; commune: string }
}

export async function generateStaticParams() {
  const { getAllCommuneSlugs } = await import('@/lib/communes')
  return getAllCommuneSlugs()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const commune = getCommuneBySlug(params.commune)
  const province = getProvinceBySlug(params.province)
  if (!commune || !province) return {}

  const title = `Isolation ${commune.nom} 2025 — Artisans RGE | Devis Gratuit`
  const description = `Trouvez un artisan isolation certifié RGE à ${commune.nom} (${province.nom}). Primes Renolution jusqu'à ${commune.primesIsolation.toiture.toLocaleString('fr-BE')} €. Devis gratuit en 24h.`
  const url = `${BASE_URL}/${province.slug}/${commune.slug}`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export default async function CommunePage({ params }: Props) {
  const commune = getCommuneBySlug(params.commune)
  const province = getProvinceBySlug(params.province)

  if (!commune || !province || commune.province !== province.slug) {
    notFound()
  }

  const artisansCommune = getArtisansByCommune(commune.slug)
  const entreprises = await loadEntreprisesForCommune(commune.slug)
  const localBusinessJsonLd = generateLocalBusinessJsonLd(entreprises, {
    nom: commune.nom,
    slug: commune.slug,
    codePostal: commune.codePostal,
    province: commune.province,
  })
  const communesProvince = getCommunesByProvince(province.slug)
  const communesProches = getCommunesProches(commune, communes, 10)

  const breadcrumbs = [
    { name: 'Accueil', url: BASE_URL },
    { name: province.nom, url: `${BASE_URL}/${province.slug}` },
    { name: commune.nom, url: `${BASE_URL}/${province.slug}/${commune.slug}` },
  ]

  const faqItems = [
    {
      question: `Quelles primes pour l'isolation à ${commune.nom} en 2025 ?`,
      answer: `À ${commune.nom}, vous pouvez obtenir jusqu'à ${commune.primesIsolation.toiture.toLocaleString('fr-BE')} € pour l'isolation de la toiture, ${commune.primesIsolation.murs.toLocaleString('fr-BE')} € pour les murs, ${commune.primesIsolation.plancher.toLocaleString('fr-BE')} € pour le plancher et ${commune.primesIsolation.ite.toLocaleString('fr-BE')} € pour l'ITE via les primes Renolution de la Région wallonne.`,
    },
    {
      question: `Quel est le prix de l'isolation à ${commune.nom} ?`,
      answer: `À ${commune.nom}, le prix de l'isolation des combles varie entre 20 et 50 €/m², l'isolation des murs entre 60 et 120 €/m², l'ITE entre 100 et 200 €/m² et l'isolation du plancher entre 15 et 40 €/m². Obtenez un devis gratuit pour un prix exact selon votre logement.`,
    },
    {
      question: `Comment trouver un artisan RGE à ${commune.nom} ?`,
      answer: `IsolationWallonie vous met en relation avec des artisans certifiés RGE à ${commune.nom}. Remplissez le formulaire de devis gratuit et recevez jusqu'à 3 offres sous 24h de professionnels qualifiés de votre région.`,
    },
  ]

  const seoText = `L'isolation thermique est un investissement incontournable à ${commune.nom}, en province de ${province.nom}. Grâce aux primes Renolution de la Région wallonne, vous pouvez bénéficier d'une aide financière pouvant atteindre ${commune.primesIsolation.toiture.toLocaleString('fr-BE')} € pour l'isolation de votre toiture. En améliorant l'isolation de votre logement, vous réduisez votre consommation d'énergie de 20 à 40 %, ce qui représente une économie significative sur vos factures de chauffage. Les artisans certifiés RGE référencés à ${commune.nom} sont sélectionnés pour leur sérieux, la qualité de leurs travaux et leurs certifications officielles. Que vous souhaitiez isoler votre toiture, vos murs intérieurs, réaliser une isolation thermique par l'extérieur (ITE) ou isoler votre plancher, nos partenaires vous proposent des solutions adaptées à votre logement et votre budget. Obtenez jusqu'à 3 devis gratuits en 24h et maximisez vos primes Renolution.`

  return (
    <>
      {/* JSON-LD */}
      <JsonLdBreadcrumb items={breadcrumbs} />
      <JsonLdFaq items={faqItems} />
      {entreprises.length > 0 && <JsonLdScript data={localBusinessJsonLd} />}

      {/* ── SECTION 1 : Header via layout (logo + nav globale) ── */}
      {/* ── SECTION 2 : HERO ── */}
      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="text-sm text-white/60 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <span className="mx-2 text-white/30">›</span>
            <Link href={`/${province.slug}`} className="hover:text-white transition-colors">{province.nom}</Link>
            <span className="mx-2 text-white/30">›</span>
            <span className="text-white font-medium">{commune.nom}</span>
          </nav>

          <div className="grid md:grid-cols-2 gap-10 items-start">
            {/* Colonne gauche */}
            <div>
              <h1 className="font-sans font-extrabold text-3xl md:text-4xl leading-tight tracking-tight mb-3">
                Isolation à {commune.nom} —<br />
                Artisans certifiés RGE
              </h1>
              <p className="text-white/75 text-base mb-6 font-light">
                Obtenez jusqu&apos;à 3 devis gratuits en 24h
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm">
                  <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Artisans certifiés RGE Wallonie
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Devis gratuit sans engagement
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Réponse sous 24h garantie
                </li>
              </ul>
              <div className="flex items-center gap-3">
                <StarRating rating={4.8} size="lg" />
                <span className="font-bold text-lg">4.8/5</span>
                <span className="text-blue-200 text-sm">(127 avis)</span>
              </div>
            </div>

            {/* Colonne droite : formulaire */}
            <div>
              <DevisForm
                codePostalDefault={commune.codePostal}
                communeDefault={commune.nom}
                provinceDefault={province.nom}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3 : RÉASSURANCE ── */}
      <ReassuranceBand />

      {/* ── SECTION 4 : CONTENU SEO ── */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10">
            {/* Colonne gauche : contenu SEO + tableaux */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Isolation à {commune.nom} : prix et artisans en 2025
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">{seoText}</p>

              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Prix isolation à {commune.nom} en 2025
              </h3>
              <PrixTable commune={commune} />

              <PrimesBlock commune={commune} />
            </div>

            {/* Colonne droite : immobilier + image */}
            <div>
              <div className="card p-6 mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Immobilier à {commune.nom}
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                    <div>
                      <p className="text-sm text-gray-500">Prix m² appartement</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {commune.prixAppt.toLocaleString('fr-BE')} €
                      </p>
                    </div>
                    <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                      <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                    <div>
                      <p className="text-sm text-gray-500">Prix m² maison</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {commune.prixMaison.toLocaleString('fr-BE')} €
                      </p>
                    </div>
                    <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">Loyer mensuel moyen</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {commune.loyerMoyen.toLocaleString('fr-BE')} €/mois
                      </p>
                    </div>
                    <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                      <svg className="w-5 h-5 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Info card */}
              <div className="w-full bg-navy-900 rounded-2xl p-6 flex flex-col justify-between min-h-[140px]">
                <p className="text-white/50 text-xs uppercase tracking-widest font-semibold mb-3">Isolation à {commune.nom}</p>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-white/60 text-sm">Prime toiture max.</p>
                    <p className="text-amber-300 font-extrabold text-3xl leading-tight">
                      {commune.primesIsolation.toiture.toLocaleString('fr-BE')} €
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-white/60 text-sm">Prime ITE max.</p>
                    <p className="text-white font-bold text-2xl leading-tight">
                      {commune.primesIsolation.ite.toLocaleString('fr-BE')} €
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 5 : ARTISANS ── */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Artisans isolation certifiés à {commune.nom}
          </h2>
          <p className="text-gray-500 text-sm mb-8">
            {artisansCommune.length} artisan{artisansCommune.length > 1 ? 's' : ''} certifié{artisansCommune.length > 1 ? 's' : ''} RGE disponible{artisansCommune.length > 1 ? 's' : ''} dans votre commune
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {artisansCommune.map((artisan) => (
              <ArtisanCard key={artisan.slug} artisan={artisan} />
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 6 : SECOND CTA ── */}
      <section className="hero-gradient text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-sans font-extrabold text-2xl md:text-3xl mb-3">
            Besoin d&apos;un artisan isolation à {commune.nom} ?
          </h2>
          <p className="text-white/75 mb-6 max-w-lg mx-auto text-base leading-relaxed">
            Recevez jusqu&apos;à 3 devis gratuits d&apos;artisans certifiés RGE.
            Primes Renolution jusqu&apos;à {commune.primesIsolation.toiture.toLocaleString('fr-BE')} €.
          </p>
          <a href="#devis-form" className="btn-amber text-base py-3.5 px-8">
            Obtenir mon devis gratuit
          </a>
        </div>
      </section>

      {/* ── SECTION 7 : MAILLAGE INTERNE ── */}
      <MaillageInterne
        commune={commune}
        province={province}
        communesProvince={communesProvince}
        communesProches={communesProches}
      />

      {/* ── SECTION 8 : FOOTER ── */}
      <footer className="bg-gray-900 text-gray-400 py-8 text-center text-sm">
        <p>
          © 2025 IsolationWallonie.be ·{' '}
          <Link href="/mentions-legales" className="hover:text-white">Mentions légales</Link>
          {' · '}
          <Link href="/cgu" className="hover:text-white">CGU</Link>
          {' · '}
          <Link href="/confidentialite" className="hover:text-white">Politique de confidentialité</Link>
        </p>
      </footer>
    </>
  )
}
