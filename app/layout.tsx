import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'Cabin Retreat - Your Perfect Mountain Getaway',
  description: 'Discover our mountain, forest, and lakeside properties. Experience exceptional hospitality in our thoughtfully designed cabin retreats.',
  keywords: 'cabin rental, mountain retreat, vacation rental, forest cabin, mountain cabin, getaway',
  authors: [{ name: 'Cabin Retreat' }],
  openGraph: {
    title: 'Cabin Retreat - Your Perfect Mountain Getaway',
    description: 'Discover our mountain, forest, and lakeside properties. Experience exceptional hospitality in our thoughtfully designed cabin retreats.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}
