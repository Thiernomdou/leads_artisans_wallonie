import Link from 'next/link'
import type { Province } from '@/lib/provinces'

interface ProvinceCardProps {
  province: Province
  communesCount?: number
  artisansCount?: number
}

export default function ProvinceCard({ province, communesCount, artisansCount }: ProvinceCardProps) {
  return (
    <Link href={`/${province.slug}`} className="group block bg-white rounded-3xl border border-gray-100 shadow-card hover:shadow-hover hover:-translate-y-0.5 transition-all duration-200 overflow-hidden">
      {/* Colored top bar */}
      <div className="h-1 bg-blue-gradient opacity-50 group-hover:opacity-100 transition-opacity" />

      <div className="p-6">
        <div className="flex items-start justify-between mb-5">
          <div>
            <h3 className="font-display font-bold text-xl text-navy-900 tracking-tight group-hover:text-primary-600 transition-colors">
              {province.nom}
            </h3>
            <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              {province.chefLieu}
            </p>
          </div>
          <div className="w-10 h-10 bg-primary-50 rounded-2xl flex items-center justify-center group-hover:bg-primary-100 transition-colors">
            <svg className="w-5 h-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="bg-surface rounded-2xl p-3.5">
            <p className="text-xs text-gray-400 font-medium">Communes</p>
            <p className="text-xl font-bold text-navy-900 mt-0.5">{communesCount ?? province.nbCommunes}</p>
          </div>
          <div className="bg-surface rounded-2xl p-3.5">
            <p className="text-xs text-gray-400 font-medium">Artisans</p>
            <p className="text-xl font-bold text-emerald-600 mt-0.5">{artisansCount ?? '—'}</p>
          </div>
        </div>

        <div className="text-primary-600 text-sm font-semibold flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
          Voir les artisans
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  )
}
