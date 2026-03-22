import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Primes isolation Wallonie 2024 – Guide complet',
  description:
    'Guide complet des primes à l\'isolation en Wallonie 2024. Primes énergie, primes de réhabilitation, éco-chèques. Calculez vos aides.',
}

const primesTypes = [
  {
    title: 'Primes Énergie Wallonie',
    description: 'Les primes énergie sont octroyées par la Région wallonne pour les travaux d\'amélioration de la performance énergétique de votre logement.',
    montants: [
      { type: 'Isolation toiture ou combles', bas: '800 €', moyen: '2 000 €', haut: '3 500 €' },
      { type: 'Isolation des murs', bas: '600 €', moyen: '1 500 €', haut: '3 000 €' },
      { type: 'Isolation du sol', bas: '400 €', moyen: '1 000 €', haut: '2 000 €' },
      { type: 'Remplacement de vitrage', bas: '200 €', moyen: '500 €', haut: '900 €' },
      { type: 'Ventilation mécanique (VMC)', bas: '150 €', moyen: '350 €', haut: '700 €' },
    ],
    conditions: [
      'Être propriétaire ou locataire avec accord du bailleur',
      'Logement datant de plus de 10 ans',
      'Travaux réalisés par un entrepreneur agréé',
      'Matériaux conformes aux exigences techniques',
      'Introduction de la demande dans les 12 mois suivant la fin des travaux',
    ],
  },
]

const categories = [
  { label: 'Revenus modestes', desc: 'Revenu de référence < seuil BIM', couleur: 'bg-green-100 text-green-800', note: 'Montant maximum' },
  { label: 'Revenus moyens', desc: 'Revenus entre seuils BIM et plafond', couleur: 'bg-blue-100 text-blue-800', note: 'Montant intermédiaire' },
  { label: 'Revenus élevés', desc: 'Revenus supérieurs au plafond', couleur: 'bg-gray-100 text-gray-800', note: 'Montant de base' },
]

const steps = [
  { num: '1', title: 'Audit énergétique', desc: 'Faites réaliser un audit PEB de votre logement pour identifier les priorités.' },
  { num: '2', title: 'Devis d\'artisan', desc: 'Obtenez un devis d\'un artisan agréé (certifié Qualibat, Certibeau, etc.).' },
  { num: '3', title: 'Réalisation des travaux', desc: 'Les travaux sont effectués par l\'artisan selon les exigences techniques.' },
  { num: '4', title: 'Demande de prime', desc: 'Introduisez votre demande via le portail Mon Espace Wallonie dans les 12 mois.' },
  { num: '5', title: 'Paiement', desc: 'La prime est versée sur votre compte après traitement de votre dossier (4-8 semaines).' },
]

export default function PrimesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <nav className="text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-primary-600">Accueil</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Primes isolation</span>
          </nav>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            Primes isolation en Wallonie 2024
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl">
            La Région wallonne propose des primes énergie attractives pour financer vos travaux d&apos;isolation. Découvrez les montants auxquels vous avez droit et comment les obtenir.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">

        {/* Categories de revenus */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Montants selon votre situation</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {categories.map((cat) => (
              <div key={cat.label} className={`rounded-2xl p-5 ${cat.couleur.replace('text-', 'border border-').split(' ')[0]} bg-white border`}>
                <div className={`badge ${cat.couleur} mb-3`}>{cat.label}</div>
                <div className="text-sm text-gray-600 mb-1">{cat.desc}</div>
                <div className="text-xs font-semibold text-gray-500">{cat.note}</div>
              </div>
            ))}
          </div>

          {/* Table primes */}
          {primesTypes.map((prime) => (
            <div key={prime.title} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h3 className="font-bold text-gray-900 text-lg">{prime.title}</h3>
                <p className="text-gray-600 text-sm mt-1">{prime.description}</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left py-3 px-6 font-semibold text-gray-700">Type d&apos;isolation</th>
                      <th className="text-center py-3 px-4 font-semibold text-green-700">Revenus modestes</th>
                      <th className="text-center py-3 px-4 font-semibold text-blue-700">Revenus moyens</th>
                      <th className="text-center py-3 px-4 font-semibold text-gray-700">Revenus élevés</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {prime.montants.map((row) => (
                      <tr key={row.type} className="hover:bg-gray-50">
                        <td className="py-3 px-6 text-gray-800 font-medium">{row.type}</td>
                        <td className="py-3 px-4 text-center font-bold text-green-600">{row.haut}</td>
                        <td className="py-3 px-4 text-center font-semibold text-blue-600">{row.moyen}</td>
                        <td className="py-3 px-4 text-center text-gray-600">{row.bas}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="p-6 bg-gray-50 border-t border-gray-100">
                <h4 className="font-semibold text-gray-700 mb-3">Conditions d&apos;éligibilité :</h4>
                <ul className="space-y-1">
                  {prime.conditions.map((cond) => (
                    <li key={cond} className="flex items-start gap-2 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {cond}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </section>

        {/* Étapes */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Comment obtenir vos primes ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {steps.map((step, index) => (
              <div key={step.num} className="relative">
                <div className="bg-white rounded-2xl border border-gray-100 p-5 h-full">
                  <div className="w-10 h-10 bg-primary-600 text-white rounded-xl flex items-center justify-center font-bold text-lg mb-3">
                    {step.num}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 text-sm">{step.title}</h3>
                  <p className="text-xs text-gray-600">{step.desc}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-2 w-4 h-0.5 bg-primary-200 z-10" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary-600 text-white rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-extrabold mb-4">Maximisez vos primes dès maintenant</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Nos artisans partenaires connaissent parfaitement le système de primes wallon. Ils vous aident à constituer votre dossier et à obtenir le maximum d&apos;aides.
          </p>
          <Link
            href="/devis"
            className="inline-block bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold py-4 px-10 rounded-xl transition-colors text-lg"
          >
            Demander un devis gratuit
          </Link>
          <p className="mt-3 text-blue-200 text-sm">Service gratuit · Sans engagement · Réponse sous 24h</p>
        </section>
      </div>
    </div>
  )
}
