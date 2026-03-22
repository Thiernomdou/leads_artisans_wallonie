import { NextRequest, NextResponse } from 'next/server'
import { v4 as uuidv4 } from 'uuid'
import nodemailer from 'nodemailer'
import fs from 'fs'
import path from 'path'
import { getCommuneBySlug, communes } from '@/lib/communes'
import type { EntrepriseScrapee } from '@/lib/utils/generateJsonLd'

// ── Types ──────────────────────────────────────────────────────────────────────

interface LeadData {
  nom: string
  email: string
  tel: string
  typeProjet: string
  codePostal: string
  commune: string
  province: string
  prenom?: string
  telephone?: string
  typeIsolation?: string | string[]
  message?: string
}

interface ArtisanMatche {
  name: string
  phone: string
  website: string
  rating: number
  reviews_count: number
  address: string
  category: string
}

interface LeadRecord extends LeadData {
  id: string
  timestamp: string
  statut: 'envoyé' | 'erreur_email' | 'sauvegardé'
  artisansMatchés: ArtisanMatche[]
}

// ── Utilitaires fichiers ───────────────────────────────────────────────────────

function readJson<T>(filePath: string, fallback: T): T {
  try {
    if (!fs.existsSync(filePath)) return fallback
    return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as T
  } catch {
    return fallback
  }
}

function writeJson(filePath: string, data: unknown): void {
  try {
    const dir = path.dirname(filePath)
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8')
  } catch (err) {
    console.error('[writeJson] Erreur:', err)
  }
}

// ── Matching artisans ──────────────────────────────────────────────────────────

function findCommuneByCodePostal(codePostal: string): string {
  const commune = communes.find((c) => c.codePostal === codePostal)
  return commune?.slug ?? ''
}

function getTopArtisans(communeSlug: string, limit = 3): ArtisanMatche[] {
  try {
    const filePath = path.join(process.cwd(), 'data', 'entreprises.json')
    if (!fs.existsSync(filePath)) return []

    const data = readJson<Record<string, EntrepriseScrapee[]>>(filePath, {})
    const entreprises = data[communeSlug] || []

    return entreprises
      .filter((e) => e.name)
      .sort((a, b) => b.rating - a.rating || b.reviews_count - a.reviews_count)
      .slice(0, limit)
      .map((e) => ({
        name: e.name,
        phone: e.phone || 'Non renseigné',
        website: e.website || '',
        rating: e.rating,
        reviews_count: e.reviews_count,
        address: e.address,
        category: e.category,
      }))
  } catch {
    return []
  }
}

function getPrimeForCommune(communeSlug: string, typeProjet: string): number {
  const commune = getCommuneBySlug(communeSlug)
  if (!commune) return 0
  const t = typeProjet.toLowerCase()
  if (t.includes('toiture') || t.includes('combles')) return commune.primesIsolation.toiture
  if (t.includes('ite') || t.includes('extérieure') || t.includes('exterieure')) return commune.primesIsolation.ite
  if (t.includes('murs') || t.includes('intérieure')) return commune.primesIsolation.murs
  if (t.includes('plancher') || t.includes('sol')) return commune.primesIsolation.plancher
  return Math.max(commune.primesIsolation.toiture, commune.primesIsolation.ite)
}

// ── Transporteur email ─────────────────────────────────────────────────────────

function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_PORT === '465',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })
}

// ── Templates email ────────────────────────────────────────────────────────────

function buildProspectEmail(
  lead: LeadRecord,
  artisans: ArtisanMatche[],
  prime: number
): string {
  const prenom = lead.prenom || lead.nom.split(' ')[0] || 'cher client'
  const communeDisplay = lead.commune || lead.codePostal
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://isolation-wallonie.be'

  const artisansHtml = artisans.length > 0
    ? artisans.map((a, i) => `
        <tr style="background:${i % 2 === 0 ? '#ffffff' : '#f9fafb'};">
          <td style="padding:12px;border-bottom:1px solid #e5e7eb;">
            <strong style="color:#1e3a8a;">${i + 1}. ${a.name}</strong>
            ${a.address ? `<br><span style="color:#6b7280;font-size:13px;">📍 ${a.address}</span>` : ''}
            ${a.category ? `<br><span style="color:#6b7280;font-size:12px;">${a.category}</span>` : ''}
          </td>
          <td style="padding:12px;border-bottom:1px solid #e5e7eb;white-space:nowrap;">
            ${a.phone !== 'Non renseigné' ? `<a href="tel:${a.phone}" style="color:#1e3a8a;font-weight:600;">${a.phone}</a>` : '<span style="color:#9ca3af;">—</span>'}
          </td>
          <td style="padding:12px;border-bottom:1px solid #e5e7eb;text-align:center;">
            ${a.rating > 0 ? `<span style="color:#f59e0b;">★</span> <strong>${a.rating.toFixed(1)}</strong>/5<br><span style="color:#9ca3af;font-size:12px;">(${a.reviews_count} avis)</span>` : '—'}
          </td>
        </tr>`).join('')
    : `<tr><td colspan="3" style="padding:16px;text-align:center;color:#6b7280;">
        Un artisan de votre région vous contactera sous 24h.
      </td></tr>`

  return `
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:Arial,sans-serif;">
  <div style="max-width:600px;margin:32px auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.08);">

    <!-- Header -->
    <div style="background:linear-gradient(135deg,#1e3a8a,#1d4ed8);padding:32px 24px;text-align:center;">
      <h1 style="color:#ffffff;margin:0;font-size:22px;">Votre demande de devis isolation</h1>
      <p style="color:#bfdbfe;margin:8px 0 0;font-size:14px;">à ${communeDisplay} — Réponse sous 24h</p>
    </div>

    <!-- Corps -->
    <div style="padding:28px 24px;">
      <p style="color:#374151;font-size:16px;">Bonjour <strong>${prenom}</strong>,</p>
      <p style="color:#4b5563;">Nous avons bien reçu votre demande pour :</p>

      <div style="background:#eff6ff;border-left:4px solid #1d4ed8;padding:14px 18px;border-radius:0 8px 8px 0;margin:16px 0;">
        <strong style="color:#1e3a8a;">${lead.typeProjet || 'Isolation thermique'}</strong>
        <br><span style="color:#3b82f6;font-size:13px;">📍 ${communeDisplay} (${lead.codePostal})</span>
      </div>

      ${artisans.length > 0 ? `
      <h2 style="color:#1e3a8a;font-size:17px;margin:24px 0 12px;">
        ${artisans.length} artisan${artisans.length > 1 ? 's' : ''} certifié${artisans.length > 1 ? 's' : ''} va${artisans.length > 1 ? '' : ''} vous contacter :
      </h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <thead>
          <tr style="background:#1e3a8a;color:#ffffff;">
            <th style="padding:10px 12px;text-align:left;">Entreprise</th>
            <th style="padding:10px 12px;text-align:left;">Téléphone</th>
            <th style="padding:10px 12px;text-align:center;">Note</th>
          </tr>
        </thead>
        <tbody>${artisansHtml}</tbody>
      </table>
      ` : `
      <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;padding:16px;margin:16px 0;">
        <p style="color:#166534;margin:0;">
          ✅ Des artisans certifiés de <strong>${communeDisplay}</strong> vous contacteront sous <strong>24h</strong>.
        </p>
      </div>
      `}

      ${prime > 0 ? `
      <div style="background:#fefce8;border:1px solid #fde68a;border-radius:10px;padding:18px;margin:20px 0;">
        <h3 style="color:#92400e;margin:0 0 8px;font-size:15px;">💰 Primes disponibles pour votre projet</h3>
        <p style="color:#78350f;margin:0;font-size:14px;">
          Prime Renolution Wallonie : <strong>jusqu'à ${prime.toLocaleString('fr-BE')} €</strong><br>
          <span style="font-size:12px;color:#92400e;">Un artisan RGE vous accompagne dans le montage de votre dossier.</span>
        </p>
      </div>
      ` : ''}

      <p style="color:#6b7280;font-size:13px;margin-top:24px;">
        Questions ? Contactez-nous à
        <a href="mailto:${process.env.NOTIF_EMAIL}" style="color:#1d4ed8;">${process.env.NOTIF_EMAIL}</a>
      </p>
    </div>

    <!-- Footer -->
    <div style="background:#f9fafb;border-top:1px solid #e5e7eb;padding:16px 24px;text-align:center;">
      <p style="color:#9ca3af;font-size:12px;margin:0;">
        © 2025 <a href="${siteUrl}" style="color:#6b7280;">IsolationWallonie.be</a> —
        <a href="${siteUrl}/confidentialite" style="color:#6b7280;">Politique de confidentialité</a>
      </p>
    </div>
  </div>
</body>
</html>`
}

function buildNotifEmail(lead: LeadRecord, artisans: ArtisanMatche[]): string {
  const communeDisplay = lead.commune || lead.codePostal
  const tel = lead.tel || lead.telephone || '—'

  const artisansSection = artisans.length > 0
    ? artisans.map((a, i) => `
        <tr style="background:${i % 2 === 0 ? '#ffffff' : '#f9fafb'};">
          <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;">${i + 1}. <strong>${a.name}</strong></td>
          <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;">${a.phone}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;text-align:center;">${a.rating > 0 ? `★ ${a.rating.toFixed(1)} (${a.reviews_count} avis)` : '—'}</td>
        </tr>`).join('')
    : '<tr><td colspan="3" style="padding:8px;color:#9ca3af;">Aucun artisan matché</td></tr>'

  return `
<div style="font-family:Arial,sans-serif;max-width:600px;">
  <div style="background:#1e3a8a;color:white;padding:20px;border-radius:8px 8px 0 0;">
    <h2 style="margin:0;">LEAD — ${communeDisplay}</h2>
    <p style="margin:6px 0 0;opacity:0.8;font-size:13px;">ID: ${lead.id} · ${new Date(lead.timestamp).toLocaleString('fr-BE')}</p>
  </div>
  <div style="background:white;padding:24px;border:1px solid #e5e7eb;border-top:none;border-radius:0 0 8px 8px;">

    <h3 style="color:#374151;font-size:14px;text-transform:uppercase;letter-spacing:0.05em;margin:0 0 12px;">Prospect</h3>
    <table style="width:100%;border-collapse:collapse;font-size:14px;">
      <tr><td style="padding:6px;color:#6b7280;width:40%;">Nom</td><td style="padding:6px;font-weight:600;">${lead.nom}</td></tr>
      <tr style="background:#f9fafb;"><td style="padding:6px;color:#6b7280;">Email</td><td style="padding:6px;"><a href="mailto:${lead.email}">${lead.email}</a></td></tr>
      <tr><td style="padding:6px;color:#6b7280;">Téléphone</td><td style="padding:6px;"><a href="tel:${tel}">${tel}</a></td></tr>
      <tr style="background:#f9fafb;"><td style="padding:6px;color:#6b7280;">Commune</td><td style="padding:6px;">${communeDisplay} (${lead.codePostal})</td></tr>
      <tr><td style="padding:6px;color:#6b7280;">Province</td><td style="padding:6px;">${lead.province || '—'}</td></tr>
      <tr style="background:#f9fafb;"><td style="padding:6px;color:#6b7280;">Projet</td><td style="padding:6px;font-weight:600;color:#1e3a8a;">${lead.typeProjet || '—'}</td></tr>
      ${lead.message ? `<tr><td style="padding:6px;color:#6b7280;">Message</td><td style="padding:6px;">${lead.message}</td></tr>` : ''}
    </table>

    <h3 style="color:#374151;font-size:14px;text-transform:uppercase;letter-spacing:0.05em;margin:20px 0 12px;">Artisans matchés</h3>
    <table style="width:100%;border-collapse:collapse;font-size:14px;">
      <thead><tr style="background:#f3f4f6;">
        <th style="padding:8px 12px;text-align:left;">Entreprise</th>
        <th style="padding:8px 12px;text-align:left;">Téléphone</th>
        <th style="padding:8px 12px;text-align:center;">Note</th>
      </tr></thead>
      <tbody>${artisansSection}</tbody>
    </table>
  </div>
</div>`
}

// ── Handler principal ──────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const data: LeadData = await req.json()

    // Validation des champs obligatoires
    const nom = data.nom?.trim() || (data.prenom ? `${data.prenom} ${data.nom}` : '').trim()
    const tel = data.tel?.trim() || data.telephone?.trim() || ''
    const email = data.email?.trim() || ''
    const codePostal = data.codePostal?.trim() || ''
    const typeProjet = data.typeProjet?.trim() || ''

    if (!nom || !email || !tel || !codePostal) {
      return NextResponse.json(
        { success: false, message: 'Veuillez remplir tous les champs obligatoires.' },
        { status: 400 }
      )
    }

    // Résolution de la commune depuis le code postal
    const communeSlug = data.commune
      ? data.commune.toLowerCase().replace(/\s+/g, '-')
      : findCommuneByCodePostal(codePostal)
    const communeData = getCommuneBySlug(communeSlug)
    const communeNom = communeData?.nom || data.commune || codePostal

    // Récupération des meilleurs artisans de la zone
    const artisansMatchés = getTopArtisans(communeSlug, 3)

    // Prime applicable
    const prime = getPrimeForCommune(communeSlug, typeProjet)

    // Construction du lead
    const leadId = uuidv4().substring(0, 8).toUpperCase()
    const lead: LeadRecord = {
      ...data,
      nom,
      tel,
      email,
      codePostal,
      commune: communeNom,
      province: data.province || communeData?.province || '',
      typeProjet,
      id: leadId,
      timestamp: new Date().toISOString(),
      statut: 'sauvegardé',
      artisansMatchés,
    }

    // Envoi des emails
    const smtpConfigured =
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.NOTIF_EMAIL

    if (smtpConfigured) {
      try {
        const transporter = createTransporter()

        // Envoi simultané des 2 emails
        await Promise.all([
          // EMAIL 1 — Prospect
          transporter.sendMail({
            from: `"IsolationWallonie" <${process.env.SMTP_USER}>`,
            to: email,
            subject: `Votre demande de devis isolation à ${communeNom}`,
            html: buildProspectEmail(lead, artisansMatchés, prime),
          }),

          // EMAIL 2 — Notification admin
          transporter.sendMail({
            from: `"IsolationWallonie" <${process.env.SMTP_USER}>`,
            to: process.env.NOTIF_EMAIL!,
            subject: `LEAD ${communeNom} — ${typeProjet || 'isolation'}`,
            html: buildNotifEmail(lead, artisansMatchés),
          }),
        ])

        lead.statut = 'envoyé'
        console.log(`[Lead ${leadId}] Emails envoyés — ${communeNom} — ${artisansMatchés.length} artisans matchés`)
      } catch (emailError) {
        console.error(`[Lead ${leadId}] Erreur email:`, emailError)
        lead.statut = 'erreur_email'
      }
    } else {
      console.log(`[Lead ${leadId}]`, {
        nom, email, tel, codePostal, commune: communeNom, typeProjet,
        artisans: artisansMatchés.map((a) => a.name),
        prime,
      })
    }

    // Sauvegarde dans leads.json
    const leadsPath = path.join(process.cwd(), 'data', 'leads.json')
    const leads = readJson<LeadRecord[]>(leadsPath, [])
    leads.push(lead)
    writeJson(leadsPath, leads)

    return NextResponse.json({
      success: true,
      message: 'Votre demande a bien été envoyée. Vous serez contacté sous 24h.',
      leadId,
      artisansMatchés: artisansMatchés.length,
    })
  } catch (error) {
    console.error('[API leads] Erreur:', error)
    return NextResponse.json(
      { success: false, message: "Une erreur est survenue. Veuillez réessayer." },
      { status: 500 }
    )
  }
}
