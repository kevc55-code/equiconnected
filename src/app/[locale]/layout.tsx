import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ComingSoon from '@/components/ComingSoon'
import BackToTop from '@/components/BackToTop'
import { isComingSoon, isPreview } from '@/lib/launch'
import { DEFAULT_EMAIL, getSettings } from '@/lib/content'
import { locales, type Locale } from '@/lib/i18n'
import { SITE_NAME, SITE_URL, siteDescription, tagline } from '@/lib/metadata'
import '../globals.css'

// Fonts are stored in the repo (src/fonts, latin subset) so the build never
// depends on a Google Fonts download. Roboto for text, Poppins for headings,
// as on the original Horse naturally site.
const roboto = localFont({
  src: [
    { path: '../../fonts/roboto-variable.woff2', weight: '100 900', style: 'normal' },
    { path: '../../fonts/roboto-italic-variable.woff2', weight: '100 900', style: 'italic' },
  ],
  variable: '--font-roboto',
  display: 'swap',
})

const poppins = localFont({
  src: [
    { path: '../../fonts/poppins-400.woff2', weight: '400', style: 'normal' },
    { path: '../../fonts/poppins-500.woff2', weight: '500', style: 'normal' },
    { path: '../../fonts/poppins-600.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-poppins',
  display: 'swap',
})

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export function generateMetadata({ params }: { params: { locale: Locale } }): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${SITE_NAME} — ${tagline[params.locale]}`,
      template: `%s | ${SITE_NAME}`,
    },
    description: siteDescription[params.locale],
    icons: { icon: '/icon.svg' },
    // Keep search engines away from the coming-soon page and the private preview.
    ...(isComingSoon() || isPreview ? { robots: { index: false, follow: false } } : {}),
  }
}

// Each locale is its own root layout so <html lang> matches the page language.
export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { locale: Locale }
}) {
  const settings = getSettings()
  const bodyClass = `${roboto.variable} ${poppins.variable} font-sans antialiased bg-white text-ink`

  // Pre-launch: every public page shows the coming-soon page in its language.
  if (isComingSoon()) {
    return (
      <html lang={params.locale}>
        <body className={bodyClass}>
          <ComingSoon locale={params.locale} logoSrc={settings.logo || undefined} email={settings.email || DEFAULT_EMAIL} />
        </body>
      </html>
    )
  }

  return (
    <html lang={params.locale}>
      <body className={bodyClass}>
        <Header locale={params.locale} logoSrc={settings.logo || undefined} facebookUrl={settings.facebook || undefined} />
        <main>{children}</main>
        <Footer
          locale={params.locale}
          logoSrc={settings.logo || undefined}
          facebookUrl={settings.facebook || undefined}
          email={settings.email || DEFAULT_EMAIL}
        />
        <BackToTop />
      </body>
    </html>
  )
}
