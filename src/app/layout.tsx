import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'AAROHAAN - Company Website',
  description: 'A modern, informative company website',
  metadataBase: new URL('https://aarohaan.in'),
  openGraph: {
    title: 'AAROHAAN',
    description: 'A modern, informative company website',
    url: 'https://aarohaan.in',
    siteName: 'AAROHAAN',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
