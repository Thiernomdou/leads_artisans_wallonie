import LeadForm from '@/components/LeadForm'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Devis gratuit isolation Wallonie – Réponse sous 24h',
  description:
    'Demandez un devis gratuit pour vos travaux d\'isolation en Wallonie. Des artisans certifiés vous contactent sous 24h. Sans engagement.',
}

const benefits = [
  { icon: '🆓', title: 'Totalement gratuit', desc: 'Notre service de mise en relation est 100% gratuit pour les particuliers.' },
  { icon: '⚡', title: 'Réponse rapide', desc: 'Des artisans de votre région vous contactent sous 24 heures ouvrables.' },
  { icon: '🏅', title: 'Artisans certifiés', desc: 'Tous nos partenaires sont vérifiés, certifiés et agréés primes wallonnes.' },
  { icon: '💰', title: 'Primes maximisées', desc: 'Nos artisans vous aident à obtenir toutes les primes auxquelles vous avez droit.' },
  { icon: '🔒', title: 'Sans engagement', desc: 'Vous n\'êtes jamais obligé d\'accepter une offre. Comparez librement.' },
  { icon: '🌿', title: 'Matériaux éco', desc: 'Nos artisans proposent des solutions écologiques et durable sur demande.' },
]

export default function DevisPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="hero-gradient text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Devis isolation gratuit
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Remplissez ce formulaire et recevez jusqu&apos;à 3 devis d&apos;artisans certifiés de votre région. Service gratuit, sans engagement.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm">
            <span className="bg-white/10 rounded-full px-4 py-1.5">✓ Gratuit</span>
            <span className="bg-white/10 rounded-full px-4 py-1.5">✓ Sans engagement</span>
            <span className="bg-white/10 rounded-full px-4 py-1.5">✓ Réponse sous 24h</span>
            <span className="bg-white/10 rounded-full px-4 py-1.5">✓ Artisans certifiés</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Votre demande de devis</h2>
              <p className="text-gray-500 mb-6">Tous les champs marqués * sont obligatoires.</p>
              <LeadForm />
            </div>
          </div>

          {/* Benefits */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h3 className="font-bold text-gray-900 text-lg mb-5">Pourquoi utiliser notre service ?</h3>
              <div className="space-y-4">
                {benefits.map((b) => (
                  <div key={b.title} className="flex items-start gap-3">
                    <span className="text-2xl flex-shrink-0">{b.icon}</span>
                    <div>
                      <div className="font-semibold text-gray-800 text-sm">{b.title}</div>
                      <div className="text-gray-500 text-xs mt-0.5">{b.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
              <h3 className="font-bold text-green-900 mb-3">Primes disponibles en Wallonie</h3>
              <ul className="space-y-2 text-sm text-green-800">
                <li className="flex justify-between">
                  <span>Isolation toiture</span>
                  <span className="font-semibold">jusqu&apos;à 3 500 €</span>
                </li>
                <li className="flex justify-between">
                  <span>Isolation murs</span>
                  <span className="font-semibold">jusqu&apos;à 3 000 €</span>
                </li>
                <li className="flex justify-between">
                  <span>Isolation sols</span>
                  <span className="font-semibold">jusqu&apos;à 2 000 €</span>
                </li>
                <li className="flex justify-between">
                  <span>Fenêtres / vitrage</span>
                  <span className="font-semibold">jusqu&apos;à 900 €</span>
                </li>
                <li className="flex justify-between">
                  <span>Ventilation VMC</span>
                  <span className="font-semibold">jusqu&apos;à 700 €</span>
                </li>
              </ul>
              <p className="text-xs text-green-600 mt-3">* Montants indicatifs soumis à conditions de revenus</p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
              <h3 className="font-bold text-blue-900 mb-2">Comment ça marche ?</h3>
              <ol className="space-y-2 text-sm text-blue-800 list-decimal list-inside">
                <li>Remplissez le formulaire (2 minutes)</li>
                <li>Nous transmettons votre demande aux artisans locaux</li>
                <li>Vous recevez jusqu&apos;à 3 devis sous 24h</li>
                <li>Comparez et choisissez librement</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
