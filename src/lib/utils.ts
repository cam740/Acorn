import type { Media, Page, Post } from '@/payload-types'
import { getServerURL } from '@/lib/serverURL'

export const cn = (...c: (string | false | null | undefined | 0)[]) => c.filter(Boolean).join(' ')

type LinkValue = {
  type?: 'reference' | 'custom' | null
  url?: string | null
  reference?: {
    relationTo: 'pages' | 'posts'
    value: number | Page | Post
  } | null
} | null | undefined

/** Resolve the link field (see fields/link.ts) to an href. */
export const resolveHref = (link: LinkValue): string | null => {
  if (!link) return null
  if (link.type === 'reference' && link.reference && typeof link.reference.value === 'object') {
    const v = link.reference.value
    if (link.reference.relationTo === 'posts') return `/${(v as Post).slug}`
    return (v as Page).path || '/'
  }
  return link.url || null
}

/** Strip the old site's absolute origin so imported links stay on this site. */
export const localiseUrl = (url?: string | null) => {
  if (!url) return url ?? ''
  return url.replace(/^https?:\/\/(www\.)?acornenvironment\.com/i, '') || '/'
}

export const media = (m: unknown): Media | null =>
  m && typeof m === 'object' && 'url' in (m as Media) ? (m as Media) : null

export const telHref = (phone?: string | null) => `tel:${(phone || '').replace(/\s+/g, '')}`

export const youtubeId = (url?: string | null) => {
  if (!url) return null
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)
  return m?.[1] ?? null
}

/** Payload returns absolute URLs for local media; make same-origin ones relative for next/image. */
export const mediaUrl = (url?: string | null) => {
  if (!url) return ''
  const origin = getServerURL()
  if (origin && url.startsWith(origin)) return url.slice(origin.length) || '/'
  return url.replace(/^https?:\/\/localhost(:\d+)?/, '')
}

/** "November 18th, 2026", the date format the old theme used. */
export const formatDate = (d?: string | null) => {
  if (!d) return ''
  const date = new Date(d)
  const day = date.getUTCDate()
  const suffix = day % 10 === 1 && day !== 11 ? 'st' : day % 10 === 2 && day !== 12 ? 'nd' : day % 10 === 3 && day !== 13 ? 'rd' : 'th'
  const month = date.toLocaleString('en-GB', { month: 'long', timeZone: 'UTC' })
  return `${month} ${day}${suffix}, ${date.getUTCFullYear()}`
}

/** "How do I test?" -> "how-do-i-test". Used for heading anchors. */
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&[a-z]+;/g, '')
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

/** Plain text of a Lexical node tree. */
export const lexicalText = (node: unknown): string => {
  const n = node as { text?: string; children?: unknown[] } | null
  if (!n) return ''
  if (typeof n.text === 'string') return n.text
  return (n.children || []).map(lexicalText).join('')
}
