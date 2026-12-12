import Logo from './Logo'

export default function ImagePlaceholder({
  caption,
  className = '',
  ratio = '4/3',
}: {
  caption?: string
  className?: string
  ratio?: string
}) {
  return (
    <figure className={className}>
      <div
        style={{ aspectRatio: ratio }}
        className="w-full bg-brand-light flex flex-col items-center justify-center gap-2 text-brand-dark/60"
      >
        <Logo className="h-10 w-10" />
        <span className="text-xs font-bold tracking-wide uppercase">Photo</span>
      </div>
      {caption ? <figcaption className="mt-2 text-sm italic">{caption}</figcaption> : null}
    </figure>
  )
}
