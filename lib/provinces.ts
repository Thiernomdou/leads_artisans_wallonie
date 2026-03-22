export interface Province {
  code: string
  nom: string
  slug: string
  chefLieu: string
  lat: number
  lng: number
  nbCommunes: number
  provincesVoisines: string[]
}

export const provinces: Province[] = [
  {
    code: 'HAI',
    nom: 'Hainaut',
    slug: 'hainaut',
    chefLieu: 'Mons',
    lat: 50.4542,
    lng: 3.9520,
    nbCommunes: 69,
    provincesVoisines: ['namur', 'brabant-wallon', 'liege'],
  },
  {
    code: 'LIE',
    nom: 'Liège',
    slug: 'liege',
    chefLieu: 'Liège',
    lat: 50.6326,
    lng: 5.5797,
    nbCommunes: 84,
    provincesVoisines: ['hainaut', 'namur', 'luxembourg', 'brabant-wallon'],
  },
  {
    code: 'LUX',
    nom: 'Luxembourg',
    slug: 'luxembourg',
    chefLieu: 'Arlon',
    lat: 49.6833,
    lng: 5.8167,
    nbCommunes: 44,
    provincesVoisines: ['liege', 'namur'],
  },
  {
    code: 'NAM',
    nom: 'Namur',
    slug: 'namur',
    chefLieu: 'Namur',
    lat: 50.4669,
    lng: 4.8674,
    nbCommunes: 38,
    provincesVoisines: ['hainaut', 'liege', 'luxembourg', 'brabant-wallon'],
  },
  {
    code: 'BW',
    nom: 'Brabant wallon',
    slug: 'brabant-wallon',
    chefLieu: 'Wavre',
    lat: 50.7167,
    lng: 4.6000,
    nbCommunes: 27,
    provincesVoisines: ['hainaut', 'namur', 'liege'],
  },
]

export function getProvinceBySlug(slug: string): Province | undefined {
  return provinces.find((p) => p.slug === slug)
}

export function getAllProvinceSlugs(): string[] {
  return provinces.map((p) => p.slug)
}
