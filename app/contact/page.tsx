import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact – IsolationWallonie',
  description: 'Contactez l\'équipe IsolationWallonie pour toute question sur notre annuaire d\'artisans isolation en Wallonie.',
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Contact</h1>
          <p className="text-lg text-gray-600">Une question ? Contactez-nous.</p>
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl border border-gray-100 p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className="font-bold text-gray-900 mb-2">Email</h2>
              <a href="mailto:contact@isolation-wallonie.be" className="text-primary-600 hover:underline">
                contact@isolation-wallonie.be
              </a>
            </div>
            <div>
              <h2 className="font-bold text-gray-900 mb-2">Pour les artisans</h2>
              <p className="text-gray-600 text-sm">
                Vous êtes artisan et souhaitez figurer dans notre annuaire ?{' '}
                <a href="mailto:artisans@isolation-wallonie.be" className="text-primary-600 hover:underline">
                  artisans@isolation-wallonie.be
                </a>
              </p>
            </div>
          </div>
          <div className="bg-primary-50 rounded-xl p-6">
            <h3 className="font-bold text-primary-900 mb-2">Besoin d&apos;un devis ?</h3>
            <p className="text-primary-700 text-sm mb-3">
              Pour obtenir un devis gratuit d&apos;artisans isolation, utilisez notre formulaire dédié.
            </p>
            <a href="/devis" className="btn-primary inline-block text-sm">
              Demander un devis gratuit
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
