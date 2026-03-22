import Link from 'next/link'
import { provinces } from '@/lib/provinces'
import { communes } from '@/lib/communes'
import { artisans } from '@/lib/artisans'
import ProvinceCard from '@/components/ProvinceCard'
import LeadForm from '@/components/LeadForm'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Isolation Wallonie – Trouvez un artisan isolation près de chez vous',
  description:
    'Annuaire des artisans isolation en Wallonie. Trouvez un spécialiste isolation toiture, murs, sols dans votre commune. Devis gratuit, primes disponibles.',
}

const stats = [
  { value: '240+',    label: 'Artisans certifiés' },
  { value: '80+',     label: 'Communes couvertes' },
  { value: '12 000+', label: 'Devis envoyés' },
  { value: '4.8/5',   label: 'Note moyenne' },
]

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Artisans certifiés',
    desc: 'Tous nos artisans sont vérifiés, certifiés et agréés pour les primes wallonnes.',
    accent: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75" />
      </svg>
    ),
    title: 'Devis 100% gratuit',
    desc: 'Recevez plusieurs devis comparatifs sans aucun engagement de votre part.',
    accent: 'bg-primary-50 text-primary-600',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: 'Primes maximisées',
    desc: 'Nos artisans connaissent toutes les primes wallonnes pour maximiser vos aides.',
    accent: 'bg-amber-50 text-amber-600',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Réponse sous 24h',
    desc: 'Un artisan de votre région vous contacte dans les 24 heures pour discuter de votre projet.',
    accent: 'bg-violet-50 text-violet-600',
  },
]

const isolationTypes = [
  {
    slug: 'toiture',
    title: 'Isolation toiture',
    desc: 'Réduisez jusqu\'à 30% de vos pertes de chaleur en isolant votre toiture ou vos combles perdus.',
    prime: '3 500 €',
    tag: 'Plus populaire',
    gradient: 'from-primary-600 to-primary-800',
  },
  {
    slug: 'murs',
    title: 'Isolation murs',
    desc: 'Isolation par l\'intérieur ou par l\'extérieur (ITE) pour un confort thermique optimal toute l\'année.',
    prime: '3 000 €',
    tag: null,
    gradient: 'from-navy-700 to-navy-900',
  },
  {
    slug: 'sols',
    title: 'Isolation sols',
    desc: 'Isolez votre plancher ou votre cave pour une maison chaude des pieds à la tête.',
    prime: '2 000 €',
    tag: null,
    gradient: 'from-emerald-600 to-emerald-800',
  },
]

export default function HomePage() {
  const provinceStats = provinces.map((p) => ({
    ...p,
    communesCount: communes.filter((c) => c.province === p.slug).length,
    artisansCount: artisans.filter((a) => a.province === p.slug).length,
  }))

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero-gradient noise text-white py-20 md:py-28">
        <div className="container-pad relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

            {/* Left col */}
            <div className="animate-fade-up">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-7 text-xs font-semibold text-white/80 border border-white/10">
                <span className="relative flex h-2 w-2">
                  <span className="pulse-ring bg-green-400 inline-flex h-2 w-2 rounded-full" />
                  <span className="relative bg-green-400 inline-flex h-2 w-2 rounded-full" />
                </span>
                Artisans disponibles en Wallonie
              </div>

              <h1 className="font-sans font-extrabold text-4xl md:text-5xl lg:text-6xl leading-[1.15] tracking-tight mb-6">
                Trouvez un artisan isolation{' '}
                <span className="text-amber-300">certifié</span>{' '}
                près de chez vous
              </h1>

              <p className="text-lg text-white/75 mb-9 leading-loose max-w-lg font-light">
                Devis gratuit · Artisans RGE · Primes Renolution jusqu&apos;à 3 500 €
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                <Link href="/devis" className="btn-amber text-sm md:text-base py-3 px-7">
                  Devis gratuit maintenant
                </Link>
                <Link href="/provinces" className="btn-ghost text-sm md:text-base py-3 px-7">
                  Voir les provinces
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-sans font-bold text-2xl text-amber-300">{stat.value}</div>
                    <div className="text-xs text-white/55 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right col — form */}
            <div className="animate-fade-up-2 bg-white rounded-3xl shadow-hover p-6 md:p-8">
              <div className="mb-5">
                <h2 className="font-sans font-bold text-xl text-navy-900 tracking-tight">Obtenez votre devis gratuit</h2>
                <p className="text-sm text-gray-500 mt-1">Des artisans certifiés vous répondent sous 24h.</p>
              </div>
              <LeadForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="text-center mb-12">
            <h2 className="section-title">Pourquoi choisir IsolationWallonie ?</h2>
            <p className="section-subtitle">
              La plateforme de référence pour trouver un artisan isolation qualifié en Wallonie.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f) => (
              <div key={f.title} className="card p-6 text-center">
                <div className={`w-12 h-12 ${f.accent} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  {f.icon}
                </div>
                <h3 className="font-semibold text-navy-900 mb-2 text-base">{f.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TYPES D'ISOLATION ── */}
      <section className="section-pad bg-surface">
        <div className="container-pad">
          <div className="text-center mb-12">
            <h2 className="section-title">Nos types d&apos;isolation</h2>
            <p className="section-subtitle">
              Découvrez les solutions d&apos;isolation disponibles et les primes auxquelles vous avez droit.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {isolationTypes.map((type) => (
              <Link
                key={type.slug}
                href={`/guides/isolation-${type.slug}`}
                className="group relative bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-card hover:shadow-hover hover:-translate-y-1 transition-all duration-300"
              >
                {/* Gradient bar */}
                <div className={`h-1.5 bg-gradient-to-r ${type.gradient}`} />
                <div className="p-6">
                  {type.tag && (
                    <span className="badge-amber text-xs mb-3 inline-flex">{type.tag}</span>
                  )}
                  <h3 className="font-display font-bold text-xl text-navy-900 mb-2 group-hover:text-primary-600 transition-colors">
                    {type.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-5">
                    {type.desc}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="bg-emerald-50 rounded-xl px-3 py-2">
                      <p className="text-xs text-emerald-600 font-medium">Prime jusqu&apos;à</p>
                      <p className="font-bold text-emerald-700 text-lg leading-tight">{type.prime}</p>
                    </div>
                    <span className="text-primary-600 text-sm font-semibold flex items-center gap-1 group-hover:gap-2.5 transition-all">
                      Découvrir
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROVINCES ── */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="text-center mb-12">
            <h2 className="section-title">Trouvez un artisan par province</h2>
            <p className="section-subtitle">
              Sélectionnez votre province wallonne pour découvrir les artisans isolation de votre région.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {provinceStats.map((province) => (
              <ProvinceCard
                key={province.slug}
                province={province}
                communesCount={province.communesCount}
                artisansCount={province.artisansCount}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="hero-gradient noise py-20 text-white">
        <div className="container-pad relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-amber-300 font-semibold text-sm uppercase tracking-wider mb-4">
              Prêt à passer à l&apos;action ?
            </p>
            <h2 className="font-sans font-extrabold text-3xl md:text-4xl lg:text-5xl leading-[1.2] tracking-tight mb-6">
              Prêt à réduire vos factures{' '}
              <span className="text-amber-300">d&apos;énergie</span> ?
            </h2>
            <p className="text-white/75 text-lg mb-9 leading-relaxed font-light">
              Obtenez jusqu&apos;à 3 devis gratuits d&apos;artisans certifiés dans votre commune.
              Réponse garantie sous 24h.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/devis" className="btn-amber text-base py-4 px-10">
                Demander mes devis gratuits
              </Link>
              <Link href="/primes" className="btn-ghost text-base py-4 px-8">
                Calculer mes primes
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── SEO CONTENT ── */}
      <section className="section-pad bg-surface">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-2xl text-navy-900 mb-5 tracking-tight">
            L&apos;isolation en Wallonie : tout ce qu&apos;il faut savoir
          </h2>
          <div className="space-y-4 text-gray-600 text-base leading-relaxed">
            <p>
              La Wallonie encourage activement la rénovation énergétique de son parc immobilier grâce à un système de primes attractif. Que vous souhaitiez isoler votre toiture, vos murs ou vos sols, des aides financières importantes sont disponibles via la Région wallonne.
            </p>
            <p>
              Notre annuaire recense plus de 240 artisans certifiés répartis dans les 5 provinces wallonnes : le Hainaut, Liège, Namur, le Luxembourg et le Brabant wallon. Tous sont vérifiés, assurés et habilités à vous faire bénéficier des primes wallonnes.
            </p>
            <p>
              En faisant isoler votre logement, vous pouvez espérer des économies annuelles de 1 000 à 2 000 € sur votre facture énergétique, tout en améliorant votre confort et en valorisant votre bien immobilier.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
