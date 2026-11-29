'use client'

import Link from 'next/link'
import { useState } from 'react'

import { cn } from '@/lib/utils'

type Group = { title: string; links: { label: string; url: string }[] }

/** "Pest Control Near Me +" toggles that reveal a list of location links. */
export function FooterLinkGroups({ groups }: { groups: Group[] }) {
  const [open, setOpen] = useState<number | null>(null)
  if (!groups.length) return null
  return (
    <div className="pb-4 lg:pt-12">
      <div className="gap-4 lg:flex">
        {groups.map((g, i) => (
          <button
            key={i}
            type="button"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? null : i)}
            className={cn('mb-3 flex items-center gap-2 rounded border border-white px-2.5 py-1 font-semibold lg:mb-0', open === i && 'bg-white text-footer')}
          >
            {g.title}
            <span>{open === i ? '−' : '+'}</span>
          </button>
        ))}
      </div>
      {open !== null && groups[open] ? (
        <div className="flex flex-wrap gap-2 pt-8 lg:gap-4">
          {groups[open].links.map((l, j) => (
            <div key={j}>
              <Link href={l.url} className="hover:opacity-75">
                {l.label}
              </Link>
              {j < groups[open].links.length - 1 ? <span className="ml-2 lg:ml-4">•</span> : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}
