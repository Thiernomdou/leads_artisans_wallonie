'use client'

import { useForm } from 'react-hook-form'
import { useState } from 'react'

interface DevisFormData {
  nom: string
  email: string
  tel: string
  typeProjet: string
  codePostal: string
  commune: string
  province: string
}

interface DevisFormProps {
  codePostalDefault?: string
  communeDefault?: string
  provinceDefault?: string
}

export default function DevisForm({
  codePostalDefault = '',
  communeDefault = '',
  provinceDefault = '',
}: DevisFormProps) {
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<DevisFormData>({
    defaultValues: {
      codePostal: codePostalDefault,
      commune: communeDefault,
      province: provinceDefault,
    },
  })

  const onSubmit = async (data: DevisFormData) => {
    setSubmitting(true)
    setError(null)
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      if (json.success) {
        setSubmitted(true)
        reset()
      } else {
        setError(json.message || 'Une erreur est survenue.')
      }
    } catch {
      setError('Erreur réseau. Veuillez vérifier votre connexion.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-8 text-center">
        <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-7 h-7 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-display font-bold text-xl text-emerald-800 mb-2">Demande envoyée !</h3>
        <p className="text-emerald-700 text-sm leading-relaxed">
          Des artisans certifiés de votre région vous contacteront sous 24h avec leurs meilleures offres.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-5 text-xs font-medium text-emerald-600 underline underline-offset-2 hover:text-emerald-800 transition-colors"
        >
          Nouvelle demande
        </button>
      </div>
    )
  }

  return (
    <div id="devis-form" className="bg-white rounded-3xl shadow-hover p-6 border border-gray-100">
      <div className="mb-5">
        <h3 className="font-display font-bold text-xl text-navy-900 tracking-tight">
          Jusqu&apos;à 3 devis gratuits
        </h3>
        <p className="text-sm text-gray-400 mt-1">Réponse garantie sous 24h · Sans engagement</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
        <div>
          <label className="label">Nom / Prénom</label>
          <input
            {...register('nom', { required: 'Nom requis' })}
            className="input-field"
            placeholder="Jean Dupont"
          />
          {errors.nom && <p className="text-red-500 text-xs mt-1">{errors.nom.message}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="label">Email</label>
            <input
              {...register('email', {
                required: 'Email requis',
                pattern: { value: /^\S+@\S+\.\S+$/, message: 'Email invalide' },
              })}
              type="email"
              className="input-field"
              placeholder="jean@exemple.be"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="label">Téléphone</label>
            <input
              {...register('tel', {
                required: 'Téléphone requis',
                pattern: { value: /^[0-9+\s/.-]{9,15}$/, message: 'Numéro invalide' },
              })}
              type="tel"
              className="input-field"
              placeholder="0471 23 45 67"
            />
            {errors.tel && <p className="text-red-500 text-xs mt-1">{errors.tel.message}</p>}
          </div>
        </div>

        <div>
          <label className="label">Type de projet</label>
          <select
            {...register('typeProjet', { required: 'Sélectionnez un type' })}
            className="input-field"
          >
            <option value="">Sélectionnez...</option>
            <option value="Isolation combles">Isolation combles</option>
            <option value="Isolation murs intérieure">Isolation murs intérieure</option>
            <option value="ITE (isolation extérieure)">ITE (isolation extérieure)</option>
            <option value="Isolation plancher">Isolation plancher</option>
            <option value="Isolation complète">Isolation complète</option>
          </select>
          {errors.typeProjet && <p className="text-red-500 text-xs mt-1">{errors.typeProjet.message}</p>}
        </div>

        <div>
          <label className="label">Code postal</label>
          <input
            {...register('codePostal', { required: 'Code postal requis' })}
            className="input-field"
            placeholder="5000"
          />
          {errors.codePostal && <p className="text-red-500 text-xs mt-1">{errors.codePostal.message}</p>}
        </div>

        {/* Hidden fields */}
        <input type="hidden" {...register('commune')} />
        <input type="hidden" {...register('province')} />

        {error && (
          <div className="bg-red-50 border border-red-100 rounded-2xl p-3 text-red-700 text-xs">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full btn-amber py-4 text-base font-bold rounded-2xl flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {submitting ? (
            <>
              <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Envoi en cours…
            </>
          ) : (
            'Obtenir mes devis gratuits →'
          )}
        </button>

        <p className="text-xs text-center text-gray-400">
          ✓ Gratuit · ✓ Sans engagement · ✓ Réponse 24h
        </p>
      </form>
    </div>
  )
}
