export interface LeadFormData {
  nom: string
  prenom: string
  email: string
  telephone: string
  codePostal: string
  commune: string
  typeLogement: 'maison' | 'appartement' | 'autre'
  typeIsolation: string[]
  surfaceApprox: string
  anneeConstruction: string
  message: string
  acceptRgpd: boolean
}

export interface LeadResponse {
  success: boolean
  message: string
  leadId?: string
}

export interface SearchParams {
  commune?: string
  province?: string
  specialite?: string
  lat?: number
  lng?: number
  radius?: number
}
