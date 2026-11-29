import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/sonner'
import { Footer } from '@/components/ui/footer'
import { ThemeProvider } from '@/components/theme-provider'
import { pageSeo, site, siteUrl } from '@/lib/site'
import { openGraphDefaults } from '@/lib/seo'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: pageSeo['/'].title,
    template: `%s · ${site.name}`,
  },
  description: pageSeo['/'].description,
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  openGraph: {
    ...openGraphDefaults,
    title: pageSeo['/'].title,
    description: pageSeo['/'].description,
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: pageSeo['/'].title,
    description: pageSeo['/'].description,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
