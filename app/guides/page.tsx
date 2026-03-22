import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Guides isolation – Conseils et informations pratiques',
  description:
    'Guides pratiques sur l\'isolation thermique en Wallonie : toiture, murs, sols, fenêtres. Conseils d\'experts et informations sur les primes.',
}

const guides = [
  {
    slug: 'isolation-toiture',
    title: 'Isolation de la toiture et des combles',
    excerpt: 'La toiture représente jusqu\'à 30% des déperditions thermiques d\'une maison. Découvrez les meilleures techniques et matériaux pour isoler votre toit.',
    readTime: '7 min',
    prime: '3 500 €',
    icon: '🏠',
    tags: ['Laine de verre', 'Laine de roche', 'Combles perdus', 'Toiture plate'],
  },
  {
    slug: 'isolation-murs',
    title: 'Isolation des murs intérieurs et extérieurs',
    excerpt: 'Isolation par l\'intérieur (ITI) ou par l\'extérieur (ITE) : quelle solution choisir pour vos murs ? Guide complet avec comparatif des techniques.',
    readTime: '8 min',
    prime: '3 000 €',
    icon: '🧱',
    tags: ['ITE', 'ITI', 'Enduit isolant', 'Bardage'],
  },
  {
    slug: 'isolation-sols',
    title: 'Isolation des sols et planchers',
    excerpt: 'Un sol bien isolé évite jusqu\'à 10% de pertes de chaleur. Techniques pour dalles, planchers sur vide sanitaire et caves.',
    readTime: '6 min',
    prime: '2 000 €',
    icon: '📐',
    tags: ['Dalle béton', 'Vide sanitaire', 'Chape flottante', 'Sous-sol'],
  },
  {
    slug: 'double-vitrage',
    title: 'Double et triple vitrage : guide complet',
    excerpt: 'Fenêtres simple, double ou triple vitrage ? Apprenez à choisir le bon type de vitrage selon votre budget et votre région.',
    readTime: '5 min',
    prime: '900 €',
    icon: '🪟',
    tags: ['Double vitrage', 'Triple vitrage', 'PVC', 'Aluminium', 'Bois'],
  },
  {
    slug: 'ventilation-vmc',
    title: 'Ventilation VMC : pourquoi et comment ?',
    excerpt: 'Une maison bien isolée doit aussi bien respirer. Tout sur la ventilation mécanique contrôlée (VMC simple ou double flux).',
    readTime: '6 min',
    prime: '700 €',
    icon: '💨',
    tags: ['VMC simple flux', 'VMC double flux', 'Qualité air', 'Humidité'],
  },
  {
    slug: 'audit-peb',
    title: 'Audit PEB : évaluer la performance de votre logement',
    excerpt: 'L\'audit PEB (Performance Énergétique des Bâtiments) est le point de départ de toute rénovation énergétique efficace en Wallonie.',
    readTime: '5 min',
    prime: 'Obligatoire',
    icon: '📊',
    tags: ['Certificat PEB', 'Classe énergie', 'Auditeur agréé'],
  },
]

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <nav className="text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-primary-600">Accueil</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Guides</span>
          </nav>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            Guides isolation en Wallonie
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Tout ce que vous devez savoir sur l&apos;isolation thermique, les matériaux, les techniques et les primes wallonnes.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.map((guide) => (
            <Link key={guide.slug} href={`/guides/${guide.slug}`} className="card p-6 group block">
              <div className="text-4xl mb-4">{guide.icon}</div>
              <div className="flex items-center gap-2 mb-3">
                <span className="badge badge-green text-xs">Prime: {guide.prime}</span>
                <span className="text-xs text-gray-400">{guide.readTime} de lecture</span>
              </div>
              <h2 className="font-bold text-gray-900 text-lg mb-2 group-hover:text-primary-600 transition-colors">
                {guide.title}
              </h2>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">{guide.excerpt}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {guide.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              <span className="text-primary-600 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                Lire le guide
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
