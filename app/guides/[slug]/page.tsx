import { notFound } from 'next/navigation'
import Link from 'next/link'
import LeadForm from '@/components/LeadForm'
import type { Metadata } from 'next'

interface GuideContent {
  slug: string
  title: string
  metaDescription: string
  icon: string
  prime: string
  readTime: string
  intro: string
  sections: { title: string; content: string }[]
  tags: string[]
}

const guides: GuideContent[] = [
  {
    slug: 'isolation-toiture',
    title: 'Isolation de la toiture et des combles en Wallonie',
    metaDescription: 'Guide complet sur l\'isolation de la toiture en Wallonie. Techniques, matériaux, prix et primes. Laine de verre, laine de roche, ouate de cellulose.',
    icon: '🏠',
    prime: '3 500 €',
    readTime: '7 min',
    intro: 'La toiture est le premier poste de déperdition thermique d\'une maison, pouvant représenter jusqu\'à 30% des pertes de chaleur. En Wallonie, isoler sa toiture permet non seulement de réaliser des économies substantielles sur sa facture énergétique, mais aussi de bénéficier de primes allant jusqu\'à 3 500 €.',
    sections: [
      {
        title: 'Techniques d\'isolation de la toiture',
        content: 'Il existe deux grandes approches pour isoler une toiture inclinée : l\'isolation par l\'intérieur (sarking inversé) et l\'isolation par l\'extérieur (sarking). Pour les combles perdus, l\'isolation en vrac soufflée ou en rouleaux entre les solives est la solution la plus économique. Pour les combles aménagés, l\'isolation entre et sous les chevrons est nécessaire.',
      },
      {
        title: 'Matériaux recommandés',
        content: 'Laine de verre (λ 0,032-0,044 W/m·K), laine de roche (λ 0,033-0,040 W/m·K), ouate de cellulose (λ 0,037-0,042 W/m·K), laine de bois (λ 0,038-0,050 W/m·K). Pour les toitures plates, on privilégie le PIR (polyisocyanurate) ou le XPS (polystyrène extrudé) pour leur résistance à l\'humidité.',
      },
      {
        title: 'Prix et coût en Wallonie',
        content: 'Le coût de l\'isolation de toiture varie entre 35 et 55 €/m² selon le matériau et la complexité du chantier. Pour une maison de 100 m² de combles, comptez entre 3 500 et 5 500 € hors primes. Après déduction des primes wallonnes, votre investissement peut être réduit de façon significative.',
      },
      {
        title: 'Primes disponibles en Wallonie',
        content: 'La prime énergie wallonne pour l\'isolation de toiture peut atteindre 3 500 € pour les revenus modestes, 2 000 € pour les revenus moyens et 800 € pour les revenus plus élevés. Ces montants s\'entendent pour un logement de référence. Des majorations sont possibles pour les grandes surfaces ou les bâtiments classés.',
      },
    ],
    tags: ['Laine de verre', 'Laine de roche', 'Ouate de cellulose', 'Sarking', 'Combles perdus'],
  },
  {
    slug: 'isolation-murs',
    title: 'Isolation des murs en Wallonie : ITI vs ITE',
    metaDescription: 'Guide complet sur l\'isolation des murs en Wallonie. Isolation par l\'intérieur (ITI) ou l\'extérieur (ITE) : comparatif, prix, primes.',
    icon: '🧱',
    prime: '3 000 €',
    readTime: '8 min',
    intro: 'Les murs représentent environ 20 à 25% des déperditions thermiques d\'une habitation. En Wallonie, deux grandes techniques s\'affrontent : l\'isolation thermique par l\'intérieur (ITI) et l\'isolation thermique par l\'extérieur (ITE). Chacune a ses avantages selon votre situation.',
    sections: [
      {
        title: 'Isolation par l\'intérieur (ITI)',
        content: 'L\'ITI consiste à placer un isolant contre la face interne des murs. Cette technique est moins coûteuse mais réduit légèrement la surface habitable et ne traite pas les ponts thermiques au niveau des planchers. Elle convient bien pour les appartements ou quand l\'aspect extérieur doit être préservé.',
      },
      {
        title: 'Isolation par l\'extérieur (ITE)',
        content: 'L\'ITE enveloppe entièrement la maison dans un manteau isolant. Elle supprime les ponts thermiques, améliore le confort acoustique et donne un coup de jeune à la façade. Coût plus élevé mais efficacité supérieure. La prime wallonne pour l\'ITE peut atteindre 3 000 €.',
      },
      {
        title: 'Matériaux et prix',
        content: 'Pour l\'ITI : plaques de polystyrène ou de laine minérale (15-25 €/m²). Pour l\'ITE : système complet avec enduit (35-60 €/m²) ou avec bardage (50-80 €/m²). L\'investissement se rentabilise généralement en 8 à 15 ans grâce aux économies d\'énergie.',
      },
      {
        title: 'Primes en Wallonie',
        content: 'La prime pour l\'isolation des murs atteint 3 000 € pour les revenus modestes. Elle exige une résistance thermique R ≥ 3,5 m²·K/W pour les murs extérieurs et R ≥ 1,5 m²·K/W pour les murs en contact avec un local non chauffé. L\'entreprise doit être agréée.',
      },
    ],
    tags: ['ITE', 'ITI', 'Enduit isolant', 'Bardage', 'Polystyrène', 'Laine de roche'],
  },
  {
    slug: 'isolation-sols',
    title: 'Isolation des sols et planchers en Wallonie',
    metaDescription: 'Guide isolation des sols en Wallonie. Chape flottante, vide sanitaire, plancher sur cave. Prix, matériaux et primes.',
    icon: '📐',
    prime: '2 000 €',
    readTime: '6 min',
    intro: 'L\'isolation des sols est souvent négligée mais peut représenter 7 à 10% des pertes de chaleur d\'une maison. Que vous ayez une dalle sur terre-plein, un plancher sur vide sanitaire ou sur cave, des solutions existent pour améliorer significativement le confort thermique de votre logement.',
    sections: [
      {
        title: 'Types de sols à isoler',
        content: 'Dalle sur terre-plein : isolation par chape flottante sur polystyrène ou laine de roche. Plancher sur vide sanitaire : isolation projetée sous le plancher (mousse PUR) ou plaques semi-rigides. Plancher sur cave : idem vide sanitaire. Chaque configuration nécessite une approche différente.',
      },
      {
        title: 'Matériaux recommandés',
        content: 'Polystyrène expansé (EPS) ou extrudé (XPS) : λ 0,031-0,038 W/m·K, idéal pour les charges importantes. Laine de roche semi-rigide : λ 0,033-0,040 W/m·K. Mousse polyuréthane projetée : λ 0,022-0,028 W/m·K, excellent rapport performance/épaisseur pour les vides sanitaires.',
      },
      {
        title: 'Coût et retour sur investissement',
        content: 'L\'isolation des sols coûte en moyenne 20 à 30 €/m² (hors chape). Pour une maison de 100 m², comptez 2 000 à 3 000 €. Après primes (jusqu\'à 2 000 €), votre investissement net est très attractif avec un retour sur investissement de 5 à 10 ans.',
      },
      {
        title: 'Prime wallonne pour l\'isolation des sols',
        content: 'La prime exige R ≥ 4,5 m²·K/W pour les planchers sur sol, vide sanitaire ou cave. Le montant atteint 2 000 € pour les revenus modestes. Attention : les travaux doivent être facturés par un entrepreneur enregistré.',
      },
    ],
    tags: ['Chape flottante', 'Vide sanitaire', 'Cave', 'XPS', 'EPS', 'PUR'],
  },
  {
    slug: 'double-vitrage',
    title: 'Double et triple vitrage : guide complet Wallonie',
    metaDescription: 'Tout savoir sur le double et triple vitrage en Wallonie. Comparatif, prix, primes et conseils pour bien choisir vos fenêtres.',
    icon: '🪟',
    prime: '900 €',
    readTime: '5 min',
    intro: 'Les fenêtres représentent 10 à 15% des déperditions énergétiques d\'une maison. Remplacer un simple vitrage par du double ou triple vitrage améliore considérablement le confort thermique et acoustique, tout en réduisant les factures de chauffage. En Wallonie, des primes sont disponibles pour ces travaux.',
    sections: [
      {
        title: 'Double vitrage vs triple vitrage',
        content: 'Le double vitrage (Ug ≈ 1,1 W/m²·K) convient pour la plupart des maisons. Le triple vitrage (Ug ≈ 0,6 W/m²·K) est conseillé pour les maisons passives ou basse énergie et les régions à hivers rigoureux (Hautes Fagnes, Ardennes). Le triple vitrage coûte 20 à 30% plus cher mais offre un meilleur confort.',
      },
      {
        title: 'Choix du châssis : PVC, aluminium ou bois',
        content: 'PVC : bon rapport qualité/prix, faible entretien, longévité 30-40 ans. Aluminium : esthétique moderne, résistant, mais conducteur thermique (nécessite une rupture de pont thermique). Bois : naturel, excellent isolant, mais entretien régulier. Chaque matériau a ses avantages selon vos priorités.',
      },
      {
        title: 'Prix des fenêtres en Wallonie',
        content: 'Comptez 350 à 600 € par unité installée pour du double vitrage PVC standard. Le triple vitrage coûte 450 à 800 € par unité. Ces prix incluent la pose. Demandez toujours au moins 3 devis comparatifs pour optimiser votre budget.',
      },
      {
        title: 'Prime wallonne pour le vitrage',
        content: 'La prime s\'applique au remplacement de simple vitrage par du vitrage haute performance (Ug ≤ 1,1 W/m²·K). Elle peut atteindre 900 € pour les revenus modestes. Les fenêtres installées doivent respecter des valeurs Uw (coefficient global de la fenêtre) conformes aux exigences wallonnes.',
      },
    ],
    tags: ['Double vitrage', 'Triple vitrage', 'PVC', 'Aluminium', 'Bois', 'Ug'],
  },
  {
    slug: 'ventilation-vmc',
    title: 'Ventilation VMC : guide pratique pour la Wallonie',
    metaDescription: 'Guide VMC en Wallonie. Simple flux ou double flux ? Installation, coût, primes et conseils pour une bonne ventilation.',
    icon: '💨',
    prime: '700 €',
    readTime: '6 min',
    intro: 'Dans une maison bien isolée, la ventilation devient essentielle pour garantir une bonne qualité de l\'air intérieur et éviter les problèmes d\'humidité et de moisissures. La VMC (Ventilation Mécanique Contrôlée) est la solution de référence recommandée par les normes wallonnes.',
    sections: [
      {
        title: 'VMC simple flux vs double flux',
        content: 'La VMC simple flux aspire l\'air vicié dans les pièces humides (salle de bain, cuisine, WC) et laisse entrer l\'air frais par des grilles dans les pièces de vie. La VMC double flux récupère la chaleur de l\'air extrait pour préchauffer l\'air entrant, économisant jusqu\'à 30% sur la consommation de chauffage.',
      },
      {
        title: 'Quand installer une VMC ?',
        content: 'Une VMC est obligatoire dans toute construction neuve en Wallonie depuis 1999. Dans l\'ancien, elle est fortement recommandée lors d\'une rénovation énergétique, car l\'amélioration de l\'étanchéité à l\'air rend la ventilation naturelle insuffisante.',
      },
      {
        title: 'Coût d\'installation',
        content: 'VMC simple flux : 800 à 1 500 € pour un logement individuel. VMC double flux : 3 000 à 6 000 €. Le surcoût de la double flux est amorti en 5 à 10 ans grâce aux économies de chauffage. L\'entretien annuel (nettoyage des filtres) est indispensable.',
      },
      {
        title: 'Prime wallonne VMC',
        content: 'La prime peut atteindre 700 € pour l\'installation d\'une VMC. Elle est souvent combinée aux autres primes isolation pour maximiser les aides. L\'installateur doit être certifié et les systèmes doivent respecter les débits réglementaires.',
      },
    ],
    tags: ['VMC simple flux', 'VMC double flux', 'Qualité air intérieur', 'Humidité', 'Récupérateur chaleur'],
  },
  {
    slug: 'audit-peb',
    title: 'Audit PEB en Wallonie : tout comprendre',
    metaDescription: 'Guide complet sur l\'audit PEB en Wallonie. Qu\'est-ce que c\'est ? Comment le réaliser ? Coût et utilité pour vos primes.',
    icon: '📊',
    prime: 'Requis',
    readTime: '5 min',
    intro: 'L\'audit PEB (Performance Énergétique des Bâtiments) est une évaluation complète de l\'efficacité énergétique de votre logement. En Wallonie, il est souvent requis pour accéder aux primes énergie les plus importantes et vous guide dans votre stratégie de rénovation.',
    sections: [
      {
        title: 'Qu\'est-ce que le PEB ?',
        content: 'Le certificat PEB classe votre logement de A (très performant) à G (très peu performant) en termes de consommation énergétique. L\'audit PEB va plus loin : il analyse en détail les points faibles de votre logement et propose un plan de rénovation priorisé.',
      },
      {
        title: 'Qui peut réaliser un audit PEB ?',
        content: 'En Wallonie, l\'audit logement doit être réalisé par un auditeur agréé par la Région wallonne. La liste des auditeurs agréés est disponible sur le site du SPW Énergie. Beaucoup de nos artisans partenaires sont eux-mêmes auditeurs agréés ou travaillent avec des auditeurs partenaires.',
      },
      {
        title: 'Coût d\'un audit PEB',
        content: 'Un audit logement complet coûte entre 300 et 600 € selon la taille et la complexité du bien. Ce coût est partiellement pris en charge par les primes : jusqu\'à 250 € de prime pour l\'audit lui-même. L\'investissement est largement rentabilisé par les économies réalisées grâce aux travaux recommandés.',
      },
      {
        title: 'Audit requis pour les primes',
        content: 'Depuis le 1er janvier 2024, un audit logement préalable est requis pour accéder aux primes les plus importantes (toiture, murs). L\'audit permet aussi d\'établir un "passeport de la rénovation" qui planifie les travaux sur plusieurs années pour optimiser les primes.',
      },
    ],
    tags: ['Certificat PEB', 'Audit logement', 'Auditeur agréé', 'Passeport rénovation', 'SPW Énergie'],
  },
]

interface PageProps {
  params: { slug: string }
}

export async function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const guide = guides.find((g) => g.slug === params.slug)
  if (!guide) return {}
  return {
    title: guide.title,
    description: guide.metaDescription,
  }
}

export default function GuidePage({ params }: PageProps) {
  const guide = guides.find((g) => g.slug === params.slug)
  if (!guide) notFound()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <nav className="text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-primary-600">Accueil</Link>
            <span className="mx-2">/</span>
            <Link href="/guides" className="hover:text-primary-600">Guides</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 truncate">{guide.title}</span>
          </nav>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">{guide.icon}</span>
            <div className="flex items-center gap-3">
              <span className="badge badge-green">Prime: {guide.prime}</span>
              <span className="text-sm text-gray-400">{guide.readTime} de lecture</span>
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">{guide.title}</h1>
          <p className="text-lg text-gray-600 max-w-3xl leading-relaxed">{guide.intro}</p>
          <div className="flex flex-wrap gap-2 mt-5">
            {guide.tags.map((tag) => (
              <span key={tag} className="text-sm bg-gray-100 text-gray-600 px-3 py-1 rounded-full">{tag}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            {guide.sections.map((section) => (
              <div key={section.title} className="bg-white rounded-2xl border border-gray-100 p-7">
                <h2 className="text-xl font-bold text-gray-900 mb-3">{section.title}</h2>
                <p className="text-gray-600 leading-relaxed">{section.content}</p>
              </div>
            ))}

            <div className="bg-primary-50 border border-primary-100 rounded-2xl p-7">
              <h2 className="text-xl font-bold text-primary-900 mb-3">Trouvez un artisan spécialisé</h2>
              <p className="text-primary-700 mb-5">
                Nos artisans certifiés en Wallonie maîtrisent toutes les techniques d&apos;isolation. Obtenez des devis gratuits et comparez les offres.
              </p>
              <Link href="/devis" className="btn-primary inline-block">
                Demander un devis gratuit
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h3 className="font-bold text-gray-900 text-lg mb-4">Devis gratuit</h3>
              <LeadForm />
            </div>

            <div className="bg-green-50 border border-green-200 rounded-2xl p-5">
              <h3 className="font-bold text-green-900 mb-2">Prime disponible</h3>
              <div className="text-3xl font-extrabold text-green-600 mb-1">{guide.prime}</div>
              <p className="text-green-700 text-sm">Prime maximale pour revenus modestes en Wallonie</p>
              <Link href="/primes" className="mt-3 text-green-600 text-sm font-medium underline block">
                Voir toutes les primes →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
