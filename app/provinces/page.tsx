import { provinces } from '@/lib/provinces'
import { communes } from '@/lib/communes'
import { artisans } from '@/lib/artisans'
import ProvinceCard from '@/components/ProvinceCard'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Provinces Wallonnes – Artisans isolation par province',
  description:
    'Trouvez un artisan isolation dans votre province wallonne : Hainaut, Liège, Namur, Luxembourg, Brabant wallon. Devis gratuit et primes disponibles.',
}

export default function ProvincesPage() {
  const provinceStats = provinces.map((p) => ({
    ...p,
    communesCount: communes.filter((c) => c.province === p.slug).length,
    artisansCount: artisans.filter((a) => a.province === p.slug).length,
  }))

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <nav className="text-sm text-gray-500 mb-4">
            <a href="/" className="hover:text-primary-600">Accueil</a>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Provinces</span>
          </nav>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            Artisans isolation par province wallonne
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Sélectionnez votre province pour trouver les artisans isolation certifiés près de chez vous et découvrir les primes disponibles.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {provinceStats.map((province) => (
            <ProvinceCard
              key={province.slug}
              province={province}
              communesCount={province.communesCount}
              artisansCount={province.artisansCount}
            />
          ))}
        </div>

        {/* Info box */}
        <div className="mt-12 bg-primary-50 border border-primary-100 rounded-2xl p-8">
          <h2 className="text-xl font-bold text-primary-900 mb-3">
            Pourquoi les primes varient-elles selon la province ?
          </h2>
          <p className="text-primary-800 leading-relaxed">
            En Wallonie, les primes à l&apos;isolation sont octroyées par la Région wallonne via le mécanisme des primes énergie. Certaines communes ou provinces proposent des compléments de primes locaux. Les montants indiqués sont des maximums cumulés (primes Région wallonne + primes locales éventuelles). Le montant exact dépend de votre revenu, de votre statut de propriétaire/locataire et du type de travaux réalisés.
          </p>
        </div>
      </div>
    </div>
  )
}
