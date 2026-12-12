export default function QuoteCard({
  eyebrow,
  lines,
  className = 'bg-brand-light',
}: {
  eyebrow: string
  lines: string[]
  className?: string
}) {
  return (
    <div className={`rounded-[10px] shadow-card p-[25px] flex flex-col justify-center min-h-[220px] ${className}`}>
      <span className="inline-block self-start rounded-[20px] bg-brand-darker px-4 py-1 text-sm font-bold text-white mb-4">
        {eyebrow}
      </span>
      <div className="space-y-3">
        {lines.map((line, i) => (
          <p key={i} className="font-heading text-lg leading-snug">
            {line}
          </p>
        ))}
      </div>
    </div>
  )
}
