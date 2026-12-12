import Link from 'next/link'
import Logo from './Logo'
import Flag from './Flag'
import { languageNames, locales, type Locale } from '@/lib/i18n'

const text: Record<Locale, { heading: string; body: string; contact: string }> = {
  fr: {
    heading: 'Bientôt disponible',
    body: 'Notre nouveau site est en cours de construction. Merci de votre patience, nous revenons très vite !',
    contact: 'Pour nous contacter en attendant :',
  },
  en: {
    heading: 'Coming soon',
    body: 'Our new website is under construction. Thank you for your patience, we will be back very soon!',
    contact: 'To contact us in the meantime:',
  },
  de: {
    heading: 'Demnächst verfügbar',
    body: 'Unsere neue Website befindet sich im Aufbau. Vielen Dank für Ihre Geduld, wir sind bald wieder da!',
    contact: 'So erreichen Sie uns in der Zwischenzeit:',
  },
}

export default function ComingSoon({ locale, logoSrc, email }: { locale: Locale; logoSrc?: string; email: string }) {
  const t = text[locale]
  return (
    <main className="min-h-screen bg-brand text-white flex flex-col items-center justify-center px-4 py-16 text-center">
      {logoSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logoSrc} alt="EquiConnected" className="h-32 w-auto bg-white" />
      ) : (
        <>
          <Logo className="h-20 w-20" />
          <p className="mt-4 font-heading text-2xl font-medium">EquiConnected</p>
        </>
      )}
      <h1 className="mt-10 text-4xl md:text-5xl">{t.heading}</h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed">{t.body}</p>
      <p className="mt-10 text-sm font-bold">{t.contact}</p>
      <a
        href={`mailto:${email}`}
        className="mt-3 inline-block rounded-[20px] bg-brand-darker px-4 py-1.5 font-bold hover:scale-105 transition-transform"
      >
        {email}
      </a>
      <nav className="mt-12 flex gap-2" aria-label="Language">
        {locales.map((l) => (
          <Link
            key={l}
            href={`/${l}`}
            hrefLang={l}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-[20px] text-sm font-semibold ${
              l === locale ? 'bg-white text-ink' : 'text-white hover:bg-white/15'
            }`}
          >
            <Flag locale={l} />
            {languageNames[l]}
          </Link>
        ))}
      </nav>
    </main>
  )
}
