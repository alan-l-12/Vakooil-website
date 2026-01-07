import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'


const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})


export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: 'Vako Oil - Premium Motor Oil & Lubricants',
  description:
    'High-performance motor oils and lubricants for your vehicle. Trusted quality and superior engine protection.',
  keywords: ['motor oil', 'lubricants', 'engine oil', 'TurboOil', 'automotive'],
  authors: [{ name: 'TurboOil' }],
  openGraph: {
    title: 'TurboOil - Premium Motor Oil & Lubricants',
    description: 'High-performance motor oils and lubricants for your vehicle.',
    type: 'website',
  },
}


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  )
}
