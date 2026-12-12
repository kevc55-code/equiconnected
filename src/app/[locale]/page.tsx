import Link from 'next/link'
import ImagePlaceholder from '@/components/ImagePlaceholder'
import SmartImage from '@/components/SmartImage'
import { BlockView, toneClass, toneFor } from '@/components/Blocks'
import { MailIcon } from '@/components/Icons'
import { getContent, type Block } from '@/lib/content'
import { getDictionary } from '@/lib/dictionary'
import { contactPath } from '@/lib/nav'
import type { Locale } from '@/lib/i18n'
import { pageMetadata, SITE_NAME, tagline } from '@/lib/metadata'

export function generateMetadata({ params }: { params: { locale: Locale } }) {
  const meta = pageMetadata(params.locale, '/', { slug: 'home' })
  return { ...meta, title: { absolute: `${SITE_NAME} — ${tagline[params.locale]}` } }
}

function FullWidthPhoto({ src, alt = '', className = '' }: { src?: string; alt?: string; className?: string }) {
  if (!src) return <ImagePlaceholder ratio="16/7" className="[&_figcaption]:hidden" />
  return (
    <div className={`w-full overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="w-full h-full object-cover" />
    </div>
  )
}

// Home page laid out like the original Horse naturally home page.
export default function HomePage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale
  const t = getDictionary(locale)
  const content = getContent(locale, 'home')
  const events = getContent(locale, 'events').blocks.find(
    (b): b is Extract<Block, { type: 'events' }> => b.type === 'events',
  )
  const quickLinks = content.quickLinks ?? []
  let plain = 0

  return (
    <div>
      {/* Title block */}
      <section className="bg-white px-6 pt-6 pb-8 text-center">
        <h1 className="text-[36px] md:text-[48px] leading-[1.4]">{content.hero.title}</h1>
        {content.banner ? <p className="font-heading font-medium text-[26px] md:text-[36px] leading-tight">{content.banner}</p> : null}
        <p className="mt-5">{content.hero.intro || tagline[locale]}</p>
      </section>

      {/* Big photo */}
      <FullWidthPhoto src={content.hero.image?.src} className="max-h-[680px]" />

      {/* What we do, as one big line of links */}
      {quickLinks.length ? (
        <section className="bg-white px-6 pt-[25px]">
          <h2 className="max-w-site mx-auto text-center text-[28px] md:text-[48px] leading-[1.4]">
            {quickLinks.map((link, i) => (
              <span key={link.href}>
                {i > 0 ? ' – ' : null}
                <Link href={`/${locale}${link.href}`} className="hover:text-brand">
                  {link.label}
                </Link>
              </span>
            ))}
          </h2>
        </section>
      ) : null}

      {content.blocks.map((block, i) => {
        // A lone photo becomes a full-width band, like the original's
        // forest-and-horse band under its introduction.
        if (block.type === 'image') {
          return block.image.src ? (
            <FullWidthPhoto
              key={i}
              src={block.image.src}
              alt={block.image.caption}
              className="h-[42vw] max-h-[475px]"
            />
          ) : (
            <div key={i} className="max-w-site mx-auto px-6 py-[50px]">
              <SmartImage image={block.image} />
            </div>
          )
        }
        const tone = toneFor(block, plain)
        if (tone !== 'green') plain++
        return (
          <section key={i} className={toneClass[tone]}>
            <div className="max-w-site mx-auto px-6 py-[50px]">
              <BlockView block={block} locale={locale} tone={tone} />
              {block.type === 'split' ? (
                <Link
                  href={`/${locale}${contactPath}`}
                  className="mt-4 inline-flex items-center gap-2 rounded-[20px] bg-brand-darker px-[15px] py-[5px] text-lg font-medium text-white transition-transform hover:scale-105"
                >
                  {t.contactUs} <MailIcon />
                </Link>
              ) : null}
            </div>
          </section>
        )
      })}

      {/* News: the coming events, on the dark olive band */}
      {events?.items.length ? (
        <section className="bg-brand-dark text-white">
          <div className="max-w-site mx-auto px-6 py-[50px]">
            <h2 className="text-[28px] md:text-[36px] leading-tight pb-2.5">{t.newsHeading}</h2>
            <p className="mt-2 flex flex-wrap items-center gap-3 text-sm">
              {t.newsletterTeaser}
              <a href="#newsletter" className="rounded-[20px] bg-white px-3 py-0.5 text-ink hover:bg-brand-light">
                {t.subscribeNewsletter}
              </a>
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {events.items.slice(0, 3).map((e) => (
                <article key={e.title + e.day}>
                  <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-[10px] bg-brand-darker shadow-card">
                    <span className="font-heading text-6xl font-medium leading-none">{e.day}</span>
                    <span className="mt-2 text-sm uppercase tracking-widest text-white/80">{e.month}</span>
                  </div>
                  <h3 className="mt-5 text-lg">{e.title}</h3>
                  <p className="mt-1 text-[15px]">{e.detail}</p>
                  <Link href={`/${locale}/events`} className="mt-4 inline-block text-sm italic underline">
                    {t.allEvents}…
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Photo band above the footer */}
      {content.bandImage?.src ? (
        <FullWidthPhoto src={content.bandImage.src} alt={content.bandImage.caption} className="h-[28vw] max-h-[352px]" />
      ) : null}
    </div>
  )
}
