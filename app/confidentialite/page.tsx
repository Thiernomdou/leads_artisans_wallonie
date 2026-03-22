import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politique de confidentialité – IsolationWallonie',
  description: 'Politique de confidentialité et protection des données personnelles du site IsolationWallonie.be',
}

export default function ConfidentialitePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-extrabold text-gray-900">Politique de confidentialité</h1>
          <p className="text-gray-500 mt-2">Dernière mise à jour : janvier 2024</p>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl border border-gray-100 p-8 prose prose-gray max-w-none">
          <h2>1. Responsable du traitement</h2>
          <p>
            IsolationWallonie.be est responsable du traitement de vos données personnelles conformément au Règlement Général sur la Protection des Données (RGPD – UE 2016/679).
          </p>

          <h2>2. Données collectées</h2>
          <p>Nous collectons les données suivantes via nos formulaires de demande de devis :</p>
          <ul>
            <li>Nom et prénom</li>
            <li>Adresse email</li>
            <li>Numéro de téléphone</li>
            <li>Code postal et commune</li>
            <li>Informations sur le logement et les travaux envisagés</li>
          </ul>

          <h2>3. Finalité du traitement</h2>
          <p>Vos données sont utilisées exclusivement pour :</p>
          <ul>
            <li>Transmettre votre demande de devis aux artisans partenaires de votre région</li>
            <li>Vous envoyer une confirmation de réception de votre demande</li>
            <li>Améliorer nos services de mise en relation</li>
          </ul>

          <h2>4. Partage des données</h2>
          <p>
            Vos données sont partagées uniquement avec les artisans isolation partenaires de votre région, dans le but de répondre à votre demande de devis. Nous ne vendons jamais vos données à des tiers.
          </p>

          <h2>5. Durée de conservation</h2>
          <p>
            Vos données sont conservées pendant 12 mois après votre demande, puis supprimées automatiquement.
          </p>

          <h2>6. Vos droits</h2>
          <p>Conformément au RGPD, vous disposez des droits suivants :</p>
          <ul>
            <li>Droit d&apos;accès à vos données</li>
            <li>Droit de rectification</li>
            <li>Droit à l&apos;effacement (droit à l&apos;oubli)</li>
            <li>Droit à la portabilité</li>
            <li>Droit d&apos;opposition</li>
          </ul>
          <p>
            Pour exercer ces droits, contactez-nous à : <a href="mailto:rgpd@isolation-wallonie.be">rgpd@isolation-wallonie.be</a>
          </p>

          <h2>7. Sécurité</h2>
          <p>
            Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données contre tout accès non autorisé, modification ou suppression.
          </p>

          <h2>8. Cookies</h2>
          <p>
            Ce site utilise des cookies essentiels au fonctionnement. Aucun cookie publicitaire n&apos;est déposé sans votre consentement.
          </p>

          <h2>9. Contact DPO</h2>
          <p>
            Pour toute question relative à vos données : <a href="mailto:rgpd@isolation-wallonie.be">rgpd@isolation-wallonie.be</a>
          </p>
        </div>
      </div>
    </div>
  )
}
