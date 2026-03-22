import type { Commune } from '@/lib/communes'

interface PrimesBlockProps {
  commune: Commune
}

const primeTypes = [
  { key: 'toiture' as const, label: 'Isolation toiture / combles', icon: '🏠', color: 'bg-orange-50 border-orange-200 text-orange-700' },
  { key: 'murs' as const, label: 'Isolation des murs', icon: '🧱', color: 'bg-blue-50 border-blue-200 text-blue-700' },
  { key: 'plancher' as const, label: 'Isolation du plancher', icon: '⬛', color: 'bg-gray-50 border-gray-200 text-gray-700' },
  { key: 'ite' as const, label: 'Isolation thermique extérieure', icon: '🏗️', color: 'bg-green-50 border-green-200 text-green-700' },
]

export default function PrimesBlock({ commune }: PrimesBlockProps) {
  return (
    <div className="my-6">
      <h3 className="text-lg font-bold text-gray-900 mb-3">
        Primes énergie disponibles à {commune.nom}
      </h3>
      <p className="text-sm text-gray-600 mb-4">
        Via le programme <strong>Renolution Wallonie</strong>, vous pouvez bénéficier d'aides
        financières significatives pour vos travaux d'isolation. Montants indicatifs pour revenus moyens.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {primeTypes.map((pt) => (
          <div key={pt.key} className={`border rounded-xl p-4 ${pt.color}`}>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xl">{pt.icon}</span>
              <p className="font-medium text-sm">{pt.label}</p>
            </div>
            <p className="text-2xl font-bold">
              {commune.primesIsolation[pt.key].toLocaleString('fr-BE')} €
            </p>
            <p className="text-xs opacity-75 mt-0.5">prime maximale disponible</p>
          </div>
        ))}
      </div>
      <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-xl">
        <p className="text-sm text-green-800">
          <strong>✓ Bon à savoir :</strong> Les primes Renolution sont cumulables avec le crédit
          d'impôt fédéral. Un artisan RGE peut vous accompagner dans le montage de votre dossier.
        </p>
      </div>
    </div>
  )
}
