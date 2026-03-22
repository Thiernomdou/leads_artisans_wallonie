import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  title: {
    default: 'Isolation Wallonie – Trouvez un artisan isolation près de chez vous',
    template: '%s | Isolation Wallonie',
  },
  description:
    'Annuaire des artisans isolation en Wallonie. Trouvez un spécialiste isolation toiture, murs, sols dans votre commune. Devis gratuit, primes disponibles.',
  keywords: [
    'isolation wallonie',
    'artisan isolation',
    'isolation toiture',
    'isolation murs',
    'primes isolation',
    'rénovation énergétique',
    'Hainaut',
    'Liège',
    'Namur',
    'Luxembourg',
    'Brabant wallon',
  ],
  authors: [{ name: 'Isolation Wallonie' }],
  creator: 'Isolation Wallonie',
  openGraph: {
    type: 'website',
    locale: 'fr_BE',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://isolation-wallonie.be',
    siteName: 'Isolation Wallonie',
    title: 'Isolation Wallonie – Artisans isolation près de chez vous',
    description:
      'Trouvez un artisan isolation certifié en Wallonie. Devis gratuit, primes disponibles.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Isolation Wallonie',
    description: 'Trouvez un artisan isolation certifié en Wallonie.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${jakarta.variable} ${playfair.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
