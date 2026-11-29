'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import { cn } from '@/lib/utils'

type Item = { label: string; url: string | null; children: { label: string; url: string | null }[] }

/** Hamburger + slide-down menu below the xl breakpoint. */
export function MobileMenu({ nav }: { nav: Item[] }) {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState<number | null>(null)
  // Close the menu after navigating
  const pathname = usePathname()
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="relative h-[66px] w-[66px] p-[15px]"
      >
        <span className={cn('absolute left-[15px] right-[15px] top-1/2 block h-0.5 bg-[#333] transition-all', open ? 'rotate-45' : '-translate-y-[13px]')} />
        <span className={cn('absolute left-[15px] right-[15px] top-1/2 block h-0.5 bg-[#333] transition-all', open && 'opacity-0')} />
        <span className={cn('absolute left-[15px] right-[15px] top-1/2 block h-0.5 bg-[#333] transition-all', open ? '-rotate-45' : 'translate-y-[13px]')} />
      </button>
      <div
        className={cn(
          'absolute left-0 right-0 top-full overflow-y-auto bg-white shadow-lg transition-all duration-500',
          open ? 'max-h-[80vh]' : 'max-h-0',
        )}
      >
        <ul className="px-6 py-8">
          {nav.map((item, i) => (
            <li key={i} className="border-b py-3">
              <div className="flex items-center justify-between">
                {item.url ? (
                  <Link href={item.url} className="font-semibold text-tertiary">
                    {item.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-tertiary">{item.label}</span>
                )}
                {item.children.length ? (
                  <button
                    type="button"
                    aria-label={`Show ${item.label} links`}
                    onClick={() => setExpanded(expanded === i ? null : i)}
                    className={cn('px-2 text-xs text-secondary transition-transform', expanded === i && 'rotate-180')}
                  >
                    ▼
                  </button>
                ) : null}
              </div>
              {item.children.length && expanded === i ? (
                <ul className="ml-4 mt-3 text-sm">
                  {item.children.map((c, j) => (
                    <li key={j}>
                      {c.url ? (
                        <Link href={c.url} className="block py-2 font-semibold text-tertiary">
                          {c.label}
                        </Link>
                      ) : (
                        <span className="block py-2">{c.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
