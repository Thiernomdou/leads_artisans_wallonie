/**
 * Génère data/communes.json depuis lib/communes.ts
 * Utilisation : npx tsx scripts/generate-communes.ts
 */
import { communes } from '../lib/communes'
import { writeFileSync, mkdirSync, existsSync } from 'fs'
import { join } from 'path'

const dataDir = join(process.cwd(), 'data')
if (!existsSync(dataDir)) mkdirSync(dataDir, { recursive: true })

const data = communes.map((c) => ({
  nom: c.nom,
  slug: c.slug,
  province: c.province,
  lat: c.lat,
  lng: c.lng,
  codePostal: c.codePostal,
}))

const outputPath = join(dataDir, 'communes.json')
writeFileSync(outputPath, JSON.stringify(data, null, 2), 'utf-8')
console.log(`✅ ${data.length} communes exportées → data/communes.json`)
