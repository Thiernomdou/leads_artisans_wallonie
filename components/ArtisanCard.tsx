import Link from 'next/link'
import type { Artisan } from '@/lib/artisans'
import StarRating from './StarRating'

interface ArtisanCardProps {
  artisan: Artisan
  showDevisButton?: boolean
  onDevisClick?: () => void
}

export default function ArtisanCard({ artisan, showDevisButton = true, onDevisClick }: ArtisanCardProps) {
  const initials = artisan.nom
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-card hover:shadow-hover hover:-translate-y-0.5 transition-all duration-200 flex flex-col overflow-hidden">
      {/* Top strip */}
      <div className="h-1.5 bg-blue-gradient" />

      <div className="p-5 flex flex-col gap-4 flex-1">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-blue-gradient rounded-2xl flex items-center justify-center flex-shrink-0 shadow-soft">
            <span className="text-white font-bold text-sm tracking-wide">{initials}</span>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-navy-900 text-sm truncate leading-tight">{artisan.nom}</h3>
            <p className="text-xs text-gray-400 mt-0.5">Depuis {artisan.anneeCreation}</p>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <StarRating rating={artisan.note} size="sm" />
          <span className="text-sm font-bold text-navy-900">{artisan.note.toFixed(1)}</span>
          <span className="text-xs text-gray-400">({artisan.nbAvis} avis)</span>
        </div>

        {/* Certifications */}
        <div className="flex flex-wrap gap-1.5">
          {artisan.certifications.map((cert) => (
            <span key={cert} className="badge-green text-xs">
              ✓ {cert}
            </span>
          ))}
        </div>

        {/* Specialites */}
        <div className="flex flex-wrap gap-1.5">
          {artisan.specialites.slice(0, 2).map((spec) => (
            <span key={spec} className="badge-blue text-xs">{spec}</span>
          ))}
        </div>

        {/* Address */}
        <p className="text-xs text-gray-400 flex items-start gap-1.5 mt-auto">
          <svg className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="truncate">{artisan.adresse}</span>
        </p>

        {/* Action */}
        {showDevisButton && (
          <div className="pt-1">
            {onDevisClick ? (
              <button
                onClick={onDevisClick}
                className="w-full text-center btn-primary text-sm py-2.5"
              >
                Demander un devis
              </button>
            ) : (
              <Link
                href={`/${artisan.province}/${artisan.commune}/${artisan.slug}`}
                className="block w-full text-center btn-primary text-sm py-2.5"
              >
                Voir le profil →
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
