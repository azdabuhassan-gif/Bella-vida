import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter, Noto_Naskh_Arabic } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const notoArabic = Noto_Naskh_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600'],
  variable: '--font-arabic',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Bella',
  description: 'Private Townhouse Community — Al Barsha South, Dubai',
  metadataBase: new URL('https://bella.vercel.app'),
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'Bella — Private Townhouse Community',
    images: ['/images/hero.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body className={`${cormorant.variable} ${inter.variable} ${notoArabic.variable}`}>
        {children}
      </body>
    </html>
  )
}
