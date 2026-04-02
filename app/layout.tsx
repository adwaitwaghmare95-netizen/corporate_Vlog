import type { Metadata } from 'next'
import { Inter, Merriweather } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap'
})

const merriweather = Merriweather({ 
  subsets: ["latin"],
  weight: ['300', '400', '700', '900'],
  variable: '--font-merriweather',
  display: 'swap'
})

export const metadata: Metadata = {
  title: {
    default: 'The Corporate Blog | Tech Insights & Innovation',
    template: '%s | The Corporate Blog'
  },
  description: 'Discover expert insights on technology, design, engineering, and business strategy from industry leaders.',
  keywords: ['tech blog', 'corporate blog', 'technology insights', 'engineering', 'design systems', 'business strategy'],
  authors: [{ name: 'TCB Editorial Team' }],
  creator: 'The Corporate Blog',
  publisher: 'The Corporate Blog',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'The Corporate Blog',
    title: 'The Corporate Blog | Tech Insights & Innovation',
    description: 'Discover expert insights on technology, design, engineering, and business strategy from industry leaders.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Corporate Blog',
    description: 'Tech Insights & Innovation',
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${merriweather.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
