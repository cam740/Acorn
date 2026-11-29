'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'

import { Pin, Plus, Search } from '@/components/Icons'

type Area = { name: string; url?: string | null }

const PAGE = 12

/** Town list with a live filter and "Load more", as on the old site. */
export function AreasList({
  items,
  filterLabel,
  filterUrl,
  placeholder,
  loadMoreLabel,
}: {
  items: Area[]
  filterLabel?: string | null
  filterUrl?: string | null
  placeholder?: string | null
  loadMoreLabel?: string | null
}) {
  const [q, setQ] = useState('')
  const [shown, setShown] = useState(PAGE)
  const filtered = useMemo(() => items.filter((a) => a.name.toLowerCase().includes(q.trim().toLowerCase())), [items, q])
  const visible = q ? filtered : filtered.slice(0, shown)
  return (
    <>
      <div className="container-sm lg:max-w-xl">
        <div className="relative mb-12 mt-8 items-center lg:flex lg:gap-10">
          {filterLabel ? (
            filterUrl ? (
              <Link href={filterUrl} className="mb-4 flex justify-center whitespace-nowrap font-semibold text-primary underline lg:mb-0 lg:justify-start">
                {filterLabel}
              </Link>
            ) : (
              <span className="mb-4 flex justify-center whitespace-nowrap font-semibold text-primary lg:mb-0">{filterLabel}</span>
            )
          ) : null}
          <label className="relative block w-full">
            <span className="sr-only">{placeholder}</span>
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={placeholder || ''}
              className="w-full border border-secondary px-10 py-4 outline-none focus:border-primary"
            />
            <Search className="absolute right-4 top-1/2 h-6 w-6 -translate-y-1/2 text-gray-500" />
          </label>
        </div>
      </div>
      <div className="container">
        <div className="mb-12 grid gap-4 text-center md:grid-cols-3">
          {visible.map((a, i) => {
            const inner = (
              <>
                <Pin className="mr-2 h-6 w-6 shrink-0 text-primary" />
                <span className="text-sm text-black underline lg:text-base">{a.name}</span>
              </>
            )
            return (
              <p key={`${a.name}-${i}`} className="mb-0 capitalize">
                {a.url ? (
                  <Link href={a.url} title={a.name} className="flex items-center font-semibold md:justify-center">
                    {inner}
                  </Link>
                ) : (
                  <span className="flex items-center font-semibold md:justify-center">{inner}</span>
                )}
              </p>
            )
          })}
        </div>
        {!q && filtered.length > shown ? (
          <div className="text-center">
            <button
              type="button"
              onClick={() => setShown((s) => s + PAGE)}
              className="button button--primary inline-flex items-center gap-2 !px-8 !py-2.5 text-sm"
            >
              {loadMoreLabel || 'Load more'}
              <Plus className="h-4 w-4" />
            </button>
          </div>
        ) : null}
      </div>
    </>
  )
}
