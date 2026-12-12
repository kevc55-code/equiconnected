import Link from 'next/link'
import PageHero from '@/components/PageHero'
import { getPrimaryNav, getSecondaryNav } from '@/lib/nav'
import type { Locale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'

const titles: Record<Locale, string> = {
  en: 'Site Map',
  fr: 'Plan du site',
  de: 'Sitemap',
}

export function generateMetadata({ params }: { params: { locale: Locale } }) {
  return pageMetadata(params.locale, '/site-map', { title: ({ fr: 'Plan du site', en: 'Site Map', de: 'Sitemap' })[params.locale] })
}

export default function SiteMapPage({ params }: { params: { locale: Locale } }) {
  const all = [...getPrimaryNav(params.locale), ...getSecondaryNav(params.locale)]
  return (
    <div>
      <PageHero title={titles[params.locale]} />
      <div className="max-w-site mx-auto px-6 py-[50px] grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {all.map((item) => (
          <div key={item.label}>
            <Link href={item.href} className="font-heading text-xl font-medium hover:text-brand">
              {item.label}
            </Link>
            {item.children ? (
              <ul className="mt-2 space-y-1">
                {item.children.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} className="font-bold text-brand-darker underline underline-offset-2 hover:text-brand">
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  )
}
