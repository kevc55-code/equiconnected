// Inner-page header as on the original Horse naturally pages: a full-width
// photo banner, then the page title, left-aligned in the 1080px column.
export default function PageHero({
  title,
  intro,
  image,
  children,
}: {
  title: string
  intro?: string
  image?: string
  children?: React.ReactNode
}) {
  return (
    <>
      {image ? (
        <div className="w-full h-[46vw] sm:h-[37vw] max-h-[473px] overflow-hidden bg-brand-light">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" className="w-full h-full object-cover" />
        </div>
      ) : null}
      <div className="max-w-site mx-auto px-6 pt-[50px]">
        <h1 className="text-[28px] md:text-[36px] leading-tight pb-2.5">{title}</h1>
        {intro ? <p className="mt-3 text-lg font-light leading-relaxed">{intro}</p> : null}
        {children}
      </div>
    </>
  )
}
