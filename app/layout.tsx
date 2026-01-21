import type React from 'react'
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { LocaleProvider } from '@/contexts/locale-context'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { generateStructuredData, defaultMetadata } from '@/lib/seo'

const geist = Geist({ subsets: ['latin'] })
const geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = defaultMetadata

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const personStructuredData = generateStructuredData('person', {})
  const websiteStructuredData = generateStructuredData('website', {})

  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personStructuredData),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteStructuredData),
          }}
        />
      </head>
      <body className={`font-sans antialiased flex flex-col min-h-screen`}>
        <LocaleProvider>
          <Header />
          <main id="main-content" className="flex-1 w-full">
            <div className="w-full max-w-screen-2xl mx-auto">{children}</div>
          </main>
          <Footer />
        </LocaleProvider>
        <Analytics />
      </body>
    </html>
  )
}
