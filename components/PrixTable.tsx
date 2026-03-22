import type { Commune } from '@/lib/communes'

interface PrixTableProps {
  commune: Commune
}

export default function PrixTable({ commune }: PrixTableProps) {
  const { primesIsolation } = commune

  const rows = [
    {
      type: 'Isolation combles / toiture',
      prix: '20 – 50 €/m²',
      prime: primesIsolation.toiture,
      reste: Math.max(0, 1500 - primesIsolation.toiture),
    },
    {
      type: 'Isolation murs intérieurs',
      prix: '60 – 120 €/m²',
      prime: primesIsolation.murs,
      reste: Math.max(0, 2000 - primesIsolation.murs),
    },
    {
      type: 'ITE (isolation extérieure)',
      prix: '100 – 200 €/m²',
      prime: primesIsolation.ite,
      reste: Math.max(0, 4000 - primesIsolation.ite),
    },
    {
      type: 'Isolation plancher',
      prix: '15 – 40 €/m²',
      prime: primesIsolation.plancher,
      reste: Math.max(0, 800 - primesIsolation.plancher),
    },
  ]

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 my-6">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-blue-900 text-white">
            <th className="text-left px-4 py-3 font-semibold">Type</th>
            <th className="text-right px-4 py-3 font-semibold">Prix moyen</th>
            <th className="text-right px-4 py-3 font-semibold">Prime Wallonie</th>
            <th className="text-right px-4 py-3 font-semibold">Reste à charge*</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.type} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="px-4 py-3 font-medium text-gray-800">{row.type}</td>
              <td className="px-4 py-3 text-right text-gray-700">{row.prix}</td>
              <td className="px-4 py-3 text-right font-semibold text-green-700">
                jusqu'à {row.prime.toLocaleString('fr-BE')} €
              </td>
              <td className="px-4 py-3 text-right text-gray-600">
                {row.reste > 0
                  ? `dès ${row.reste.toLocaleString('fr-BE')} €`
                  : 'Couvert par la prime'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-gray-500 px-4 py-2 bg-gray-50 border-t border-gray-200">
        * Reste à charge estimé pour 50 m². Montants variables selon revenus et superficie. Demandez un devis personnalisé.
      </p>
    </div>
  )
}
