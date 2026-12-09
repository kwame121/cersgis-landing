import { Analytics } from '@vercel/analytics/next'
import type { Viewport } from 'next'

import { OrganizationJsonLd } from '@/components/seo/organization-json-ld'
import { rootMetadata } from '@/lib/seo'
import './globals.css'

export const metadata = rootMetadata

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <OrganizationJsonLd />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
