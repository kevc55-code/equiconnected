import Link from 'next/link'
import type { NavLink } from '@/lib/nav'

// Links to the sibling pages of a section, shown under the page title.
export default function SubNav({ items, active }: { items: NavLink[]; active: string }) {
  return (
    <nav className="mt-6 flex flex-wrap gap-2">
      {items.map((item) => {
        const isActive = item.href === active
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? 'page' : undefined}
            className={`rounded-[20px] px-4 py-1.5 text-sm font-semibold transition-colors ${
              isActive ? 'bg-brand-darker text-white' : 'bg-brand-light text-ink hover:bg-brand hover:text-white'
            }`}
          >
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
