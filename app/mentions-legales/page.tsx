import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mentions légales – IsolationWallonie',
  description: 'Mentions légales du site IsolationWallonie.be',
}

export default function MentionsLegalesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-extrabold text-gray-900">Mentions légales</h1>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl border border-gray-100 p-8 prose prose-gray max-w-none">
          <h2>Éditeur du site</h2>
          <p>
            Le site IsolationWallonie.be est édité par une société de droit belge.<br />
            Adresse : Wallonie, Belgique<br />
            Email : contact@isolation-wallonie.be
          </p>

          <h2>Hébergement</h2>
          <p>
            Ce site est hébergé sur des serveurs situés au sein de l&apos;Union européenne, conformément au RGPD.
          </p>

          <h2>Propriété intellectuelle</h2>
          <p>
            L&apos;ensemble du contenu de ce site (textes, images, logos, structure) est protégé par le droit d&apos;auteur. Toute reproduction est interdite sans autorisation préalable écrite.
          </p>

          <h2>Responsabilité</h2>
          <p>
            IsolationWallonie.be est un annuaire de mise en relation. Les informations sur les artisans sont fournies à titre indicatif. Nous ne pouvons être tenus responsables des prestations réalisées par les artisans référencés.
          </p>

          <h2>Données personnelles</h2>
          <p>
            Les données collectées via les formulaires sont utilisées uniquement pour mettre en relation les particuliers avec des artisans. Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification et de suppression de vos données. Consultez notre{' '}
            <a href="/confidentialite">politique de confidentialité</a>.
          </p>

          <h2>Droit applicable</h2>
          <p>
            Le présent site est soumis au droit belge. En cas de litige, les tribunaux de Bruxelles sont seuls compétents.
          </p>
        </div>
      </div>
    </div>
  )
}
