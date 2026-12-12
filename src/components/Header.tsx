'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from './Logo'
import LanguageSwitcher from './LanguageSwitcher'
import { FacebookIcon, MailIcon } from './Icons'
import { contactPath, getHeaderNav, getPrimaryNav, getSecondaryNav, type NavItem } from '@/lib/nav'
import type { Locale } from '@/lib/i18n'
import { getDictionary } from '@/lib/dictionary'

function isActive(item: NavItem, pathname: string) {
  const hrefs = [item.href, ...(item.children ?? []).map((c) => c.href)]
  return hrefs.some((h) => pathname === h || pathname.startsWith(`${h}/`))
}

function DesktopNav({ items, pathname }: { items: NavItem[]; pathname: string }) {
  // Drop-downs open on hover and on keyboard focus (focus-within), so
  // keyboard users can reach the sub-pages too.
  return (
    <ul className="flex items-center">
      {items.map((item, i) => (
        <li key={item.label} className="relative group">
          <Link
            href={item.href}
            aria-haspopup={item.children ? 'true' : undefined}
            className={`block whitespace-nowrap px-[7px] 2xl:px-3 py-3 text-[15px] font-semibold tracking-[0.5px] transition-opacity hover:opacity-70 ${
              isActive(item, pathname) ? 'text-brand-darker' : 'text-white'
            }`}
          >
            {item.label}
          </Link>
          {item.children ? (
            <div className={`absolute ${i === items.length - 1 ? "right-0" : "left-0"} top-full z-30 hidden w-[260px] border-t-[3px] border-white bg-brand py-3 shadow-[0_2px_5px_rgba(0,0,0,0.1)] group-hover:block group-focus-within:block`}>
              {item.children.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className={`block px-5 py-1.5 text-sm font-semibold leading-snug hover:bg-white/10 ${
                    pathname === child.href ? 'text-brand-darker' : 'text-white'
                  }`}
                >
                  {child.label}
                </Link>
              ))}
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  )
}

function MobileNav({
  locale,
  facebookUrl,
  onNavigate,
}: {
  locale: Locale
  facebookUrl?: string
  onNavigate: () => void
}) {
  const t = getDictionary(locale)
  const all = [...getPrimaryNav(locale), ...getSecondaryNav(locale)]
  return (
    <div className="bg-brand border-t border-white/30 px-6 py-4 space-y-1 max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain">
      {all.map((item) => (
        <div key={item.label}>
          <Link href={item.href} onClick={onNavigate} className="block py-2 text-base font-semibold text-white">
            {item.label}
          </Link>
          {item.children ? (
            <div className="pl-4 border-l-2 border-white/40 space-y-1 mb-2">
              {item.children.map((child) => (
                <Link key={child.href} href={child.href} onClick={onNavigate} className="block py-1.5 text-sm text-white/90">
                  {child.label}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      ))}
      <div className="pt-4 pb-2 flex items-center gap-4">
        <Link
          href={`/${locale}${contactPath}`}
          onClick={onNavigate}
          className="inline-flex items-center gap-2 rounded-[20px] bg-brand-darker px-4 py-1.5 text-sm font-bold text-white"
        >
          {t.contact} <MailIcon />
        </Link>
        {facebookUrl ? (
          <a href={facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-white">
            <FacebookIcon className="h-5 w-5" />
          </a>
        ) : null}
      </div>
    </div>
  )
}

export default function Header({
  locale,
  logoSrc,
  facebookUrl,
}: {
  locale: Locale
  logoSrc?: string
  facebookUrl?: string
}) {
  const t = getDictionary(locale)
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const nav = getHeaderNav(locale)

  // Like the original, the bar and logo shrink once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const homeHref = `/${locale}`

  return (
    <header className="sticky top-0 z-40 bg-brand shadow-[0_0_7px_rgba(0,0,0,0.1)]" id="top">
      <div
        className={`flex items-center justify-between gap-4 px-4 sm:px-[30px] transition-[height] duration-300 ${
          scrolled ? 'h-[72px] xl:h-[85px]' : 'h-[80px] xl:h-[110px]'
        }`}
      >
        <Link href={homeHref} className="shrink-0 bg-white" aria-label={`EquiConnected — ${t.home}`}>
          {logoSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logoSrc}
              alt="EquiConnected"
              className={`w-auto object-contain transition-[height] duration-300 ${
                scrolled ? 'h-[60px] xl:h-[71px]' : 'h-[66px] xl:h-[92px]'
              }`}
            />
          ) : (
            <span className="flex items-center gap-2 px-2 py-1 text-brand">
              <Logo className="h-10 w-10" />
              <span className="font-heading font-semibold">EquiConnected</span>
            </span>
          )}
        </Link>

        <div className="hidden xl:flex items-center gap-[10px] 2xl:gap-4">
          <LanguageSwitcher locale={locale} />
          <Link
            href={homeHref}
            aria-label={t.home}
            className={`px-2 py-3 transition-opacity hover:opacity-70 ${pathname === homeHref ? 'text-brand-darker' : 'text-white'}`}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M12 3 2 11.5h3V21h5.5v-6h3v6H19v-9.5h3z" />
            </svg>
          </Link>
          <nav>
            <DesktopNav items={nav} pathname={pathname} />
          </nav>
          <Link
            href={`/${locale}${contactPath}`}
            className="ml-1 inline-flex items-center gap-2 whitespace-nowrap rounded-[20px] bg-brand-darker px-[15px] py-[6px] text-[15px] font-bold text-white transition-transform hover:scale-105"
          >
            {t.contact} <MailIcon />
          </Link>
          {facebookUrl ? (
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="ml-3 text-white hover:opacity-70"
            >
              <FacebookIcon />
            </a>
          ) : null}
        </div>

        <div className="xl:hidden flex items-center gap-1">
          <LanguageSwitcher locale={locale} compact />
          <button
            className="text-white p-2"
            aria-label={t.menuToggle}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? (
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>
      {mobileOpen ? <MobileNav locale={locale} facebookUrl={facebookUrl} onNavigate={() => setMobileOpen(false)} /> : null}
    </header>
  )
}
