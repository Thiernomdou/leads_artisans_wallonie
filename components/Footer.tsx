import Link from 'next/link'

const provinces = [
  { href: '/hainaut',        label: 'Hainaut' },
  { href: '/liege',          label: 'Liège' },
  { href: '/namur',          label: 'Namur' },
  { href: '/luxembourg',     label: 'Luxembourg' },
  { href: '/brabant-wallon', label: 'Brabant wallon' },
]

const services = [
  { href: '/guides/isolation-toiture', label: 'Isolation toiture' },
  { href: '/guides/isolation-murs',    label: 'Isolation murs' },
  { href: '/guides/isolation-sols',    label: 'Isolation sols' },
  { href: '/primes',                   label: 'Primes & aides' },
  { href: '/devis',                    label: 'Devis gratuit' },
]

const infos = [
  { href: '/contact',          label: 'Contact' },
  { href: '/mentions-legales', label: 'Mentions légales' },
  { href: '/confidentialite',  label: 'Confidentialité' },
  { href: '/sitemap.xml',      label: 'Plan du site' },
]

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-gray-400">
      {/* Top accent line */}
      <div className="h-0.5 bg-blue-gradient opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-5 group">
              <div className="w-9 h-9 bg-blue-gradient rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <span className="font-display font-bold text-white text-lg tracking-tight">
                IsolationWallonie
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-500">
              L&apos;annuaire de référence des artisans isolation en Wallonie. Devis gratuits et primes disponibles.
            </p>
            <div className="flex gap-3 mt-5">
              <div className="flex items-center gap-1.5 bg-navy-800 rounded-xl px-3 py-2">
                <span className="text-amber-400 font-bold text-sm">4.8</span>
                <span className="text-amber-400 text-sm">★</span>
                <span className="text-gray-500 text-xs">Note moyenne</span>
              </div>
            </div>
          </div>

          {/* Provinces */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Provinces</h3>
            <ul className="space-y-2.5">
              {provinces.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-gray-500 hover:text-white transition-colors flex items-center gap-1.5 group">
                    <span className="w-1 h-1 rounded-full bg-primary-600 group-hover:bg-amber-400 transition-colors" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Services</h3>
            <ul className="space-y-2.5">
              {services.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-gray-500 hover:text-white transition-colors flex items-center gap-1.5 group">
                    <span className="w-1 h-1 rounded-full bg-primary-600 group-hover:bg-amber-400 transition-colors" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Informations */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Informations</h3>
            <ul className="space-y-2.5">
              {infos.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-gray-500 hover:text-white transition-colors flex items-center gap-1.5 group">
                    <span className="w-1 h-1 rounded-full bg-primary-600 group-hover:bg-amber-400 transition-colors" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-navy-800 mt-10 pt-7 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} IsolationWallonie.be — Tous droits réservés
          </p>
          <p className="text-xs text-gray-600">
            Site conforme RGPD · Données personnelles protégées
          </p>
        </div>
      </div>
    </footer>
  )
}
