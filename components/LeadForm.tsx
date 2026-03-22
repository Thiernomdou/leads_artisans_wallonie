'use client'

import { useForm } from 'react-hook-form'
import { useState } from 'react'
import type { LeadFormData } from '@/lib/types'

interface LeadFormProps {
  communePreselect?: string
  provincePreselect?: string
}

export default function LeadForm({ communePreselect, provincePreselect }: LeadFormProps) {
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LeadFormData>({
    defaultValues: {
      commune: communePreselect || '',
      typeIsolation: [],
    },
  })

  const onSubmit = async (data: LeadFormData) => {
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
        setError(json.message || 'Une erreur est survenue. Veuillez réessayer.')
      }
    } catch {
      setError('Erreur réseau. Veuillez vérifier votre connexion.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-green-800 mb-2">Demande envoyée !</h3>
        <p className="text-green-700">
          Merci pour votre demande. Des artisans qualifiés de votre région vous contacteront sous 24h avec leurs meilleures offres.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-4 text-green-600 underline text-sm"
        >
          Faire une nouvelle demande
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="label">Prénom *</label>
          <input
            {...register('prenom', { required: 'Prénom requis' })}
            className="input-field"
            placeholder="Jean"
          />
          {errors.prenom && <p className="text-red-500 text-xs mt-1">{errors.prenom.message}</p>}
        </div>
        <div>
          <label className="label">Nom *</label>
          <input
            {...register('nom', { required: 'Nom requis' })}
            className="input-field"
            placeholder="Dupont"
          />
          {errors.nom && <p className="text-red-500 text-xs mt-1">{errors.nom.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="label">Email *</label>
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
          <label className="label">Téléphone *</label>
          <input
            {...register('telephone', {
              required: 'Téléphone requis',
              pattern: { value: /^[0-9+\s/-]{9,15}$/, message: 'Numéro invalide' },
            })}
            type="tel"
            className="input-field"
            placeholder="04xx / 0x xx xx xx"
          />
          {errors.telephone && <p className="text-red-500 text-xs mt-1">{errors.telephone.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="label">Code postal *</label>
          <input
            {...register('codePostal', { required: 'Code postal requis' })}
            className="input-field"
            placeholder="5000"
          />
          {errors.codePostal && <p className="text-red-500 text-xs mt-1">{errors.codePostal.message}</p>}
        </div>
        <div>
          <label className="label">Commune *</label>
          <input
            {...register('commune', { required: 'Commune requise' })}
            className="input-field"
            placeholder="Namur"
          />
          {errors.commune && <p className="text-red-500 text-xs mt-1">{errors.commune.message}</p>}
        </div>
      </div>

      <div>
        <label className="label">Type de logement *</label>
        <select {...register('typeLogement', { required: true })} className="input-field">
          <option value="">Sélectionnez...</option>
          <option value="maison">Maison</option>
          <option value="appartement">Appartement</option>
          <option value="autre">Autre</option>
        </select>
      </div>

      <div>
        <label className="label">Type(s) d&apos;isolation souhaités *</label>
        <div className="grid grid-cols-2 gap-2 mt-2">
          {[
            'Isolation toiture / combles',
            'Isolation murs intérieur',
            'Isolation murs extérieur (ITE)',
            'Isolation sols / planchers',
            'Fenêtres / double vitrage',
            'Ventilation VMC',
          ].map((type) => (
            <label key={type} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                value={type}
                {...register('typeIsolation', { required: 'Sélectionnez au moins un type' })}
                className="w-4 h-4 text-primary-600 rounded border-gray-300 focus:ring-primary-500"
              />
              <span className="text-sm text-gray-700 group-hover:text-gray-900">{type}</span>
            </label>
          ))}
        </div>
        {errors.typeIsolation && (
          <p className="text-red-500 text-xs mt-1">Sélectionnez au moins un type d&apos;isolation</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="label">Surface approximative</label>
          <select {...register('surfaceApprox')} className="input-field">
            <option value="">Inconnue</option>
            <option value="moins-50">Moins de 50 m²</option>
            <option value="50-100">50 – 100 m²</option>
            <option value="100-150">100 – 150 m²</option>
            <option value="150-200">150 – 200 m²</option>
            <option value="plus-200">Plus de 200 m²</option>
          </select>
        </div>
        <div>
          <label className="label">Année de construction</label>
          <select {...register('anneeConstruction')} className="input-field">
            <option value="">Inconnue</option>
            <option value="avant-1945">Avant 1945</option>
            <option value="1945-1970">1945 – 1970</option>
            <option value="1970-1990">1970 – 1990</option>
            <option value="1990-2010">1990 – 2010</option>
            <option value="apres-2010">Après 2010</option>
          </select>
        </div>
      </div>

      <div>
        <label className="label">Message complémentaire</label>
        <textarea
          {...register('message')}
          rows={3}
          className="input-field resize-none"
          placeholder="Décrivez votre projet, vos contraintes, vos questions..."
        />
      </div>

      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            {...register('acceptRgpd', { required: 'Vous devez accepter la politique de confidentialité' })}
            className="mt-0.5 w-4 h-4 text-primary-600 rounded border-gray-300 focus:ring-primary-500"
          />
          <span className="text-sm text-gray-600">
            J&apos;accepte que mes données soient transmises aux artisans partenaires pour traitement de ma demande, conformément à la{' '}
            <a href="/confidentialite" className="text-primary-600 underline" target="_blank">
              politique de confidentialité
            </a>
            . *
          </span>
        </label>
        {errors.acceptRgpd && <p className="text-red-500 text-xs mt-1">{errors.acceptRgpd.message}</p>}
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full btn-amber flex items-center justify-center gap-2 text-base py-4"
      >
        {submitting ? (
          <>
            <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Envoi en cours...
          </>
        ) : (
          <>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
            Recevoir mes devis gratuits
          </>
        )}
      </button>

      <p className="text-xs text-center text-gray-500 leading-relaxed">
        ✓ Service 100% gratuit &nbsp;·&nbsp; ✓ Sans engagement &nbsp;·&nbsp; ✓ Réponse sous 24h
      </p>
    </form>
  )
}
