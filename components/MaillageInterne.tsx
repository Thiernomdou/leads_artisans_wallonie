import Link from 'next/link'
import type { Commune } from '@/lib/communes'
import type { Province } from '@/lib/provinces'

interface MaillageInterneProps {
  commune: Commune
  province: Province
  communesProvince: Commune[]
  communesProches: (Commune & { distance: number })[]
}

const TOP_VILLES = [
  { nom: 'Liège', slug: 'liege', province: 'liege' },
  { nom: 'Charleroi', slug: 'charleroi', province: 'hainaut' },
  { nom: 'Namur', slug: 'namur', province: 'namur' },
  { nom: 'Mons', slug: 'mons', province: 'hainaut' },
  { nom: 'La Louvière', slug: 'la-louviere', province: 'hainaut' },
  { nom: 'Seraing', slug: 'seraing', province: 'liege' },
  { nom: 'Verviers', slug: 'verviers', province: 'liege' },
  { nom: 'Tournai', slug: 'tournai', province: 'hainaut' },
  { nom: 'Wavre', slug: 'wavre', province: 'brabant-wallon' },
  { nom: 'Arlon', slug: 'arlon', province: 'luxembourg' },
]

export default function MaillageInterne({
  commune,
  province,
  communesProvince,
  communesProches,
}: MaillageInterneProps) {
  const otherCommunes = communesProvince
    .filter((c) => c.slug !== commune.slug)
    .slice(0, 12)

  return (
    <section className="bg-white py-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Colonne 1 : Top villes Wallonie */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-blue-600 rounded-full inline-block" />
              Top villes Wallonie
            </h3>
            <ul className="space-y-1">
              {TOP_VILLES.map((v) => (
                <li key={v.slug}>
                  <Link
                    href={`/${v.province}/${v.slug}`}
                    className="text-sm text-blue-700 hover:text-blue-900 hover:underline"
                  >
                    Isolation {v.nom}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 2 : Communes de la province */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-green-600 rounded-full inline-block" />
              Communes de {province.nom}
            </h3>
            <ul className="space-y-1">
              {otherCommunes.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/${province.slug}/${c.slug}`}
                    className="text-sm text-blue-700 hover:text-blue-900 hover:underline"
                  >
                    Isolation {c.nom}
                  </Link>
                </li>
              ))}
              {communesProvince.length > 13 && (
                <li>
                  <Link
                    href={`/${province.slug}/communes`}
                    className="text-sm text-gray-500 hover:text-blue-700 hover:underline"
                  >
                    Voir toutes les communes →
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Colonne 3 : Communes proches */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-orange-500 rounded-full inline-block" />
              Communes proches
            </h3>
            <ul className="space-y-1">
              {communesProches.slice(0, 10).map((c) => (
                <li key={c.slug} className="flex items-center justify-between">
                  <Link
                    href={`/${c.province}/${c.slug}`}
                    className="text-sm text-blue-700 hover:text-blue-900 hover:underline"
                  >
                    Isolation {c.nom}
                  </Link>
                  <span className="text-xs text-gray-500 ml-2">
                    {c.distance < 1 ? '< 1' : c.distance.toFixed(0)} km
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
