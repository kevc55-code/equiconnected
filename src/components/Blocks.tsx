import Link from 'next/link'
import SmartImage from './SmartImage'
import QuoteCard from './QuoteCard'
import Galleries from './Galleries'
import VideoEmbed from './VideoEmbed'
import Team from './Team'
import { Markdown } from '@/lib/markdown'
import { getDictionary } from '@/lib/dictionary'
import type { Block } from '@/lib/content'
import type { Locale } from '@/lib/i18n'

// Each block sits in its own full-width band, as on the original Horse
// naturally pages: white and pale sage alternate, and "cards" and
// "highlight" blocks get the green band with white headings.
export type Tone = 'white' | 'pale' | 'green' | 'olive'

export const toneClass: Record<Tone, string> = {
  white: 'bg-white',
  pale: 'bg-brand-light',
  green: 'bg-brand on-dark',
  olive: 'bg-brand-dark on-dark',
}

// Cards stand out from the band they sit on.
export function cardClass(tone: Tone) {
  return tone === 'pale' ? 'bg-white' : 'bg-brand-light'
}

function SectionHeading({ children, tone, className = '' }: { children: React.ReactNode; tone: Tone; className?: string }) {
  const onDark = tone === 'green' || tone === 'olive'
  return (
    <h2
      className={`text-[28px] md:text-[36px] leading-tight pb-2.5 mb-4 ${
        onDark ? 'text-white font-semibold' : 'text-ink'
      } ${className}`}
    >
      {children}
    </h2>
  )
}

function BlockView({ block, locale, tone }: { block: Block; locale: Locale; tone: Tone }) {
  const t = getDictionary(locale)

  switch (block.type) {
    case 'text':
      return (
        <div className="prose-body">
          {block.heading ? <SectionHeading tone={tone}>{block.heading}</SectionHeading> : null}
          <Markdown body={block.body} />
        </div>
      )
    case 'split': {
      const image = <SmartImage image={block.image} />
      const text = (
        <div className="prose-body">
          {block.heading ? <SectionHeading tone={tone}>{block.heading}</SectionHeading> : null}
          <Markdown body={block.body} />
        </div>
      )
      return (
        <div className="grid md:grid-cols-2 gap-10 items-start">
          {block.imageSide === 'right' ? (
            <>
              {text}
              {image}
            </>
          ) : (
            <>
              {image}
              {text}
            </>
          )}
        </div>
      )
    }
    case 'image':
      return <SmartImage image={block.image} />
    case 'quotes':
      return (
        <div className="grid sm:grid-cols-2 gap-6">
          {block.items.map((q) => (
            <QuoteCard key={q.eyebrow} eyebrow={q.eyebrow} lines={q.lines} className={cardClass(tone)} />
          ))}
        </div>
      )
    case 'blockquote':
      return (
        <blockquote className="border-l-4 border-brand pl-6 italic text-xl leading-relaxed">
          &ldquo;{block.text}&rdquo;
          {block.author ? <footer className="mt-2 text-sm not-italic font-bold">— {block.author}</footer> : null}
        </blockquote>
      )
    case 'cards':
      return (
        <div>
          {block.heading ? <SectionHeading tone={tone} className="mb-8">{block.heading}</SectionHeading> : null}
          <div className="grid sm:grid-cols-2 gap-[5.5%] gap-y-10 sm:px-[2.5%]">
            {block.items.map((card) => {
              const inner = (
                <>
                  {card.image?.src ? (
                    <div className="aspect-[4/3] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={card.image.src} alt={card.image.caption || ''} className="w-full h-full object-cover" />
                    </div>
                  ) : null}
                  <div className="on-light px-[25px] pt-6 pb-7 text-ink">
                    <h3 className="text-2xl leading-tight pb-2.5 mb-2">{card.title}</h3>
                    <div className="prose-body">
                      <Markdown body={card.body} />
                    </div>
                    {card.href ? (
                      <span className="inline-block mt-1 font-bold text-brand-darker underline underline-offset-2 group-hover:text-brand">
                        {t.readMore}…
                      </span>
                    ) : null}
                  </div>
                </>
              )
              const box = `group block overflow-hidden rounded-[10px] shadow-card ${cardClass(tone)}`
              return card.href ? (
                <Link key={card.title} href={`/${locale}${card.href}`} className={`${box} transition-transform hover:-translate-y-1`}>
                  {inner}
                </Link>
              ) : (
                <div key={card.title} className={box}>
                  {inner}
                </div>
              )
            })}
          </div>
        </div>
      )
    case 'video':
      return <VideoEmbed label={block.label} url={block.url} locale={locale} />
    case 'team':
      return <Team members={block.members} locale={locale} cardBg={cardClass(tone)} />
    case 'events':
      return (
        <div>
          <div className="space-y-5">
            {block.items.map((e) => (
              <div
                key={e.title + e.day}
                className={`grid grid-cols-[64px_1fr] sm:grid-cols-[72px_1fr_auto] gap-5 items-center rounded-[10px] p-5 shadow-card ${cardClass(tone)}`}
              >
                <div className="bg-brand-darker rounded-md text-center py-3">
                  <div className="font-heading text-2xl font-medium text-white leading-none">{e.day}</div>
                  <div className="text-[10px] uppercase tracking-wide text-white/70 mt-1">{e.month}</div>
                </div>
                <div>
                  <h3 className="text-lg">{e.title}</h3>
                  <p className="text-sm">{e.detail}</p>
                </div>
                <span className="col-span-2 sm:col-span-1 justify-self-start sm:justify-self-auto text-xs font-bold uppercase tracking-wide bg-brand text-white px-3 py-1 rounded-[20px]">
                  {e.status}
                </span>
              </div>
            ))}
          </div>
          {block.note ? <p className="text-sm mt-8">{block.note}</p> : null}
        </div>
      )
    case 'galleries':
      return (
        <Galleries
          items={block.items.map((g) => ({ title: g.title, photos: (g.photos ?? []).filter((p) => p?.src) }))}
          viewLabel={block.viewLabel}
          locale={locale}
          cardBg={cardClass(tone)}
        />
      )
    case 'highlight':
      return (
        <div className="prose-body">
          {block.heading ? <SectionHeading tone={tone}>{block.heading}</SectionHeading> : null}
          <Markdown body={block.body} />
        </div>
      )
    default:
      return null
  }
}

export function toneFor(block: Block, plainIndex: number): Tone {
  if (block.type === 'cards' || block.type === 'highlight') return 'green'
  return plainIndex % 2 === 0 ? 'white' : 'pale'
}

export default function Blocks({
  blocks,
  locale,
  width = 'max-w-site',
}: {
  blocks: Block[]
  locale: Locale
  width?: string
}) {
  let plain = 0
  return (
    <>
      {blocks.map((block, i) => {
        const tone = toneFor(block, plain)
        if (tone !== 'green') plain++
        return (
          <section key={i} className={toneClass[tone]}>
            <div className="max-w-site mx-auto px-6 py-[50px]">
              <div className={width}>
                <BlockView block={block} locale={locale} tone={tone} />
              </div>
            </div>
          </section>
        )
      })}
    </>
  )
}

export { BlockView }
