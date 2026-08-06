import './globals.css'
import { Inter } from 'next/font/google'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  metadataBase: new URL('https://tekalis.com'),
  title: {
    default: 'Tekalis — Boutique Électronique & High-Tech au Sénégal | Dakar',
    template: '%s | Tekalis Sénégal',
  },
  description: 'Tekalis, votre spécialiste en électronique et high-tech à Dakar. Ordinateurs, smartphones, TV, électroménager. Livraison rapide au Sénégal. Prix compétitifs, garantie incluse.',
  keywords: [
    'électronique Sénégal', 'high-tech Dakar', 'ordinateur portable', 'smartphone Dakar',
    'TV Dakar', 'électroménager Sénégal', 'boutique tech Dakar', 'Tekalis',
  ],
  openGraph: {
    type: 'website',
    locale: 'fr_SN',
    url: 'https://tekalis.com',
    siteName: 'Tekalis',
    title: 'Tekalis — Électronique & High-Tech au Sénégal',
    description: 'Smartphones, laptops, TV, électroménager à Dakar. Livraison rapide, garantie incluse.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Store',
  name: 'Tekalis',
  description: 'Boutique spécialisée en électronique et high-tech à Dakar, Sénégal',
  url: 'https://tekalis.com',
  telephone: '+221786346946',
  email: 'contact@tekalis.com',
  priceRange: '$$',
  currenciesAccepted: 'XOF',
  paymentAccepted: 'Cash, Mobile Money, Wave, Orange Money',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dakar',
    addressRegion: 'Dakar',
    addressCountry: 'SN',
  },
  openingHours: 'Mo-Fr 08:00-19:00 Sa 09:00-17:00',
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
