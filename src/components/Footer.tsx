import Link from 'next/link'
import NewsletterForm from './NewsletterForm'
import Logo from './Logo'
import { DocumentIcon, FacebookIcon, MailIcon } from './Icons'
import { getDictionary } from '@/lib/dictionary'
import type { Locale } from '@/lib/i18n'

function ColumnHeading({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 text-xl font-medium uppercase text-white mb-6">
      {icon}
      {children}
    </h2>
  )
}

export default function Footer({
  locale,
  logoSrc,
  facebookUrl,
  email,
}: {
  locale: Locale
  logoSrc?: string
  facebookUrl?: string
  email: string
}) {
  const t = getDictionary(locale)
  const legal = [
    { href: `/${locale}/legal-notice`, label: t.legalNotice },
    { href: `/${locale}/terms`, label: t.terms },
    { href: `/${locale}/privacy-policy`, label: t.privacyPolicy },
    { href: `/${locale}/cookie-settings`, label: t.cookieSettings },
    { href: `/${locale}/licenses`, label: t.licenses },
    { href: `/${locale}/site-map`, label: t.siteMap },
  ]

  return (
    <footer className="bg-brand text-white" id="newsletter">
      <div className="max-w-site mx-auto px-6 pt-[50px] pb-[25px]">
        <div className="grid gap-10 md:grid-cols-3 md:gap-[5.5%]">
          <div className="text-sm font-bold leading-[1.9]">
            <Link href={`/${locale}`} className="inline-block bg-white mb-5" aria-label="EquiConnected">
              {logoSrc ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={logoSrc} alt="EquiConnected" className="h-[100px] w-auto" />
              ) : (
                <span className="block p-2 text-brand">
                  <Logo className="h-16 w-16" />
                </span>
              )}
            </Link>
            <p>{t.founded.replace(/^EquiConnected — /, '')}</p>
            <p>
              <a href={`mailto:${email}`} className="inline-flex items-center gap-1.5 hover:underline">
                <MailIcon /> {email}
              </a>
            </p>
            {facebookUrl ? (
              <p>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  <FacebookIcon className="h-3.5 w-3.5" /> Facebook
                </a>
              </p>
            ) : null}
          </div>

          <div>
            <ColumnHeading icon={<DocumentIcon />}>{t.legalHeading}</ColumnHeading>
            <ul className="space-y-2 text-sm font-bold">
              {legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="underline underline-offset-2 hover:text-brand-darker">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ColumnHeading icon={<MailIcon className="h-5 w-5" />}>{t.newsletterHeading}</ColumnHeading>
            <NewsletterForm locale={locale} />
          </div>
        </div>

        <div className="mt-10 border-t border-white/70 pt-5 text-center text-sm italic">
          Copyright &copy; {new Date().getFullYear()} – {t.founded}
        </div>
      </div>
    </footer>
  )
}
