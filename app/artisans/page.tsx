import { artisans } from '@/lib/artisans'
import { provinces } from '@/lib/provinces'
import ArtisanCard from '@/components/ArtisanCard'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tous les artisans isolation en Wallonie',
  description:
    'Annuaire complet des artisans isolation certifiés en Wallonie. Trouvez un spécialiste toiture, murs, sols près de chez vous.',
}

export default function ArtisansPage() {
  const artisansByProvince = provinces.map((p) => ({
    province: p,
    artisans: artisans.filter((a) => a.province === p.slug),
  }))

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <nav className="text-sm text-gray-500 mb-4">
            <a href="/" className="hover:text-primary-600">Accueil</a>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Artisans</span>
          </nav>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            Artisans isolation en Wallonie
          </h1>
          <p className="text-lg text-gray-600">
            {artisans.length} artisans certifiés répartis dans les 5 provinces wallonnes.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
        {artisansByProvince.map(({ province, artisans: provArtisans }) => (
          <section key={province.slug}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Province de {province.nom}
                <span className="ml-2 text-base font-normal text-gray-400">
                  ({provArtisans.length} artisans)
                </span>
              </h2>
              <a
                href={`/${province.slug}`}
                className="text-primary-600 text-sm font-medium hover:underline"
              >
                Voir la province →
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {provArtisans.map((artisan) => (
                <ArtisanCard key={artisan.slug} artisan={artisan} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
