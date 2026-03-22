import { communes } from './communes'

export interface Artisan {
  nom: string
  slug: string
  commune: string
  province: string
  adresse: string
  tel: string
  email: string
  siteWeb: string
  certifications: string[]
  specialites: string[]
  note: number
  nbAvis: number
  description: string
  siret: string
  anneeCreation: number
}

const NOMS_ENTREPRISE_PREFIX = [
  'Isolation', 'ThermoIso', 'EcoIso', 'IsoTherm', 'RénoIso',
  'ThermoRéno', 'IsoPlus', 'ProIso', 'BioIso', 'IsoConfort',
  'IsoSolutions', 'ThermoExpert', 'IsoWall', 'EcoTherm', 'IsoService',
  'IsoTech', 'ThermoWallonie', 'RénoTherm', 'IsoQual', 'ConfortIso',
]

const NOMS_FAMILLE = [
  'Martin', 'Dupont', 'Lecomte', 'Renard', 'Simon', 'Lambert',
  'Dubois', 'Bernard', 'Moreau', 'Fontaine', 'Noël', 'Peeters',
  'Willems', 'Hansen', 'Jacobs', 'Leroy', 'Piron', 'Collin',
  'Denis', 'Schmitz', 'Collignon', 'Bastin', 'Bodart', 'Charlier',
  'Maes', 'Henry', 'Defays', 'Gilles', 'Deprez', 'Mertens',
  'Delvaux', 'Renaux', 'Carpentier', 'Goossens', 'Claes', 'Nys',
  'Gerard', 'Adam', 'Davenne', 'Bertrand',
]

const PRENOMS = [
  'Marc', 'Jean', 'Pierre', 'Thomas', 'Nicolas', 'Antoine',
  'François', 'Laurent', 'Stéphane', 'Patrick', 'David', 'Michaël',
  'Sébastien', 'Philippe', 'Christophe', 'Bernard', 'Alain', 'Daniel',
  'Eric', 'Pascal', 'Vincent', 'Frédéric', 'Olivier', 'Mathieu',
  'Guillaume', 'Julien', 'Romain', 'Alexandre', 'Maxime', 'Luc',
  'Henri', 'Jacques', 'Claude', 'Robert', 'Christian', 'André',
  'Michel', 'René', 'Serge', 'Yves',
]

const RUES = [
  'rue de la Station', 'rue du Centre', 'avenue de la Liberté',
  'chaussée de Namur', 'rue des Artisans', 'avenue de la Gare',
  "rue de l'Église", 'rue du Moulin', 'avenue des Tilleuls',
  'rue Saint-Pierre', 'chaussée de Liège', 'rue du Commerce',
  'avenue de la Paix', 'rue des Champs', 'allée des Roses',
  'rue de la Chapelle', 'avenue des Hêtres', 'rue de la Forêt',
  'chemin du Moulin', 'rue des Marronniers',
]

const CERTIFS_SETS: string[][] = [
  ['RGE', 'Qualibat'],
  ['RGE'],
  ['RGE', 'Qualienr'],
  ['RGE', 'Qualibat', 'Qualienr'],
  ['RGE', 'CSTB'],
]

const SPECS_SETS: string[][] = [
  ['Isolation combles', 'ITE', 'Isolation plancher'],
  ['Isolation combles', 'Isolation murs intérieurs'],
  ['ITE', 'Isolation murs intérieurs', 'Isolation plancher'],
  ['Isolation combles', 'Isolation fenêtres'],
  ['ITE', 'Isolation combles'],
  ['Isolation complète', 'ITE'],
  ['Isolation plancher', 'Isolation murs intérieurs'],
]

const DESCRIPTIONS = [
  "Artisan isolateur certifié RGE avec plus de 15 ans d'expérience. Spécialisé dans les travaux d'isolation thermique pour les particuliers et les professionnels en Wallonie.",
  "Expert en isolation thermique, notre entreprise intervient rapidement et efficacement pour améliorer le confort de votre habitation tout en réduisant vos factures énergétiques.",
  "Entreprise familiale spécialisée en isolation depuis plus de 10 ans. Certifiée RGE, nous vous accompagnons dans l'obtention des primes Renolution Wallonie.",
  "Artisan qualifié intervenant dans toute la région pour vos travaux d'isolation. Devis gratuit, réponse sous 24h et financement facilité grâce aux primes énergie.",
  "Spécialiste de l'isolation thermique et acoustique. Notre équipe certifiée vous propose les meilleures solutions pour améliorer le bilan énergétique de votre logement.",
  "Entreprise agréée proposant des solutions d'isolation complètes et sur mesure. Nous mettons notre expertise au service de votre confort et de vos économies d'énergie.",
]

const PHONE_PREFIXES = ['0471', '0473', '0475', '0478', '0495', '0499', '0472', '0496']

function hash(str: string): number {
  let h = 5381
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) + h + str.charCodeAt(i)) | 0
  }
  return Math.abs(h)
}

function slugify(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function pad(n: number, len: number): string {
  return String(n).padStart(len, '0')
}

export const artisans: Artisan[] = communes.flatMap((commune, cIdx) =>
  [0, 1, 2].map((ai): Artisan => {
    const s = hash(`${commune.slug}-${ai}`)
    const s2 = hash(`${commune.slug}-${ai}-extra`)

    const prenom = PRENOMS[s % PRENOMS.length]
    const nom = NOMS_FAMILLE[(s * 7 + ai * 13) % NOMS_FAMILLE.length]
    const prefix = NOMS_ENTREPRISE_PREFIX[(s2 + ai * 3) % NOMS_ENTREPRISE_PREFIX.length]

    const nomEntreprise = ai === 0
      ? `${prefix} ${nom} SPRL`
      : ai === 1
        ? `${nom} ${prefix}`
        : `${prenom} ${nom} – ${prefix}`

    const slugArtisan = `${slugify(prenom)}-${slugify(nom)}-${commune.slug}`

    const rueNum = (s % 99) + 1
    const rue = RUES[s % RUES.length]

    const noteBase = ai === 0 ? 47 : ai === 1 ? 44 : 42
    const note = (noteBase + (s % 3)) / 10

    const nbAvis = ai === 0
      ? 60 + (s % 90)
      : ai === 1
        ? 30 + (s % 50)
        : 15 + (s % 35)

    const anneeCreation = 1992 + (s % 28)
    const certifs = CERTIFS_SETS[(s + ai) % CERTIFS_SETS.length]
    const specs = SPECS_SETS[(s + ai * 3) % SPECS_SETS.length]
    const desc = DESCRIPTIONS[s % DESCRIPTIONS.length]

    const phonePrefix = PHONE_PREFIXES[s % PHONE_PREFIXES.length]
    const phoneBody = `${pad(s % 100, 2)} ${pad((s * 37 + 17) % 100, 2)} ${pad((s * 53 + 31) % 100, 2)}`

    const siretNum = (s % 900000000) + 100000000
    const siret = `0${String(siretNum).slice(0, 8)}.${pad((s % 900) + 100, 3)}.${pad((s2 % 900) + 100, 3)}`

    const emailSlug = `${slugify(prenom)}.${slugify(nom)}`
    const domainSlug = commune.slug

    return {
      nom: nomEntreprise,
      slug: slugArtisan,
      commune: commune.slug,
      province: commune.province,
      adresse: `${rueNum} ${rue}, ${commune.codePostal} ${commune.nom}`,
      tel: `${phonePrefix} ${phoneBody}`,
      email: `${emailSlug}@isolation-${domainSlug}.be`,
      siteWeb: `https://isolation-${domainSlug}.be`,
      certifications: certifs,
      specialites: specs,
      note,
      nbAvis,
      description: desc,
      siret,
      anneeCreation,
    }
  })
)

export function getArtisansByCommune(slug: string): Artisan[] {
  return artisans.filter((a) => a.commune === slug)
}

export function getArtisanBySlug(slug: string): Artisan | undefined {
  return artisans.find((a) => a.slug === slug)
}

export function getArtisansByProvince(province: string): Artisan[] {
  return artisans.filter((a) => a.province === province)
}

export function getAllArtisanSlugs(): { province: string; commune: string; slug: string }[] {
  return artisans.map((a) => ({ province: a.province, commune: a.commune, slug: a.slug }))
}
