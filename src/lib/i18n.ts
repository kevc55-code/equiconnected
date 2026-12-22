// French first: it is the association's working language and the default
// the bare domain redirects to (see public/index.html).
export const locales = ['fr', 'en', 'de'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'fr'

export const localeNames: Record<Locale, string> = {
  en: 'EN',
  fr: 'FR',
  de: 'DE',
}

// Links typed in Pages CMS: a page of this site ("/mountain-trail") or the
// full address of another site, which opens in a new tab.
export function cmsLink(locale: Locale, href: string) {
  return /^https?:\/\//.test(href)
    ? { href, target: '_blank', rel: 'noopener noreferrer' }
    : { href: `/${locale}${href}` }
}

export function localizePath(locale: Locale, path: string): string {
  return `/${locale}${path === '/' ? '' : path}`
}
