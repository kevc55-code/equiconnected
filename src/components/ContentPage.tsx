import PageHero from './PageHero'
import SubNav from './SubNav'
import Blocks from './Blocks'
import SmartImage from './SmartImage'
import { getContent } from '@/lib/content'
import type { Locale } from '@/lib/i18n'
import type { NavLink } from '@/lib/nav'

export default function ContentPage({
  locale,
  slug,
  tabs,
  activePath,
  width = 'max-w-site',
}: {
  locale: Locale
  slug: string
  tabs?: NavLink[]
  activePath?: string
  width?: string
}) {
  const content = getContent(locale, slug)
  return (
    <div>
      <PageHero title={content.hero.title} intro={content.hero.intro} image={content.hero.image?.src}>
        {tabs && activePath ? <SubNav items={tabs} active={activePath} /> : null}
      </PageHero>
      <Blocks blocks={content.blocks} locale={locale} width={width} />
      {content.photos?.length ? (
        <div className="max-w-site mx-auto px-6 pb-[50px]">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {content.photos.map((photo, i) => (
              <SmartImage key={i} image={photo} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}
