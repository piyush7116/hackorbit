import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'HackOrbit | Build. Innovate. Disrupt.',
  description: 'Join the most exciting hackathon of the year. Collaborate with brilliant minds, build groundbreaking projects, and compete for $50,000+ in prizes.',
  keywords: ['hackathon', 'coding', 'innovation', 'tech', 'competition', 'AI', 'Web3', 'HealthTech', 'FinTech'],
  authors: [{ name: 'HackOrbit Team' }],
  openGraph: {
    title: 'HackOrbit | Build. Innovate. Disrupt.',
    description: 'Join the most exciting hackathon of the year. Collaborate with brilliant minds, build groundbreaking projects, and compete for $50,000+ in prizes.',
    type: 'website',
    siteName: 'HackOrbit',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HackOrbit | Build. Innovate. Disrupt.',
    description: 'Join the most exciting hackathon of the year. 48 hours of innovation, $50,000+ in prizes.',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a12',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
