import Link from 'next/link'
import type { ReactNode } from 'react'

import { cn, localiseUrl, resolveHref } from '@/lib/utils'

export type LinkData = Parameters<typeof resolveHref>[0] & {
  label?: string | null
  newTab?: boolean | null
  appearance?: string | null
}

type Props = {
  link?: LinkData
  className?: string
  children?: ReactNode
  /** Render as a theme button (button--primary etc.). */
  button?: boolean
}

const isExternal = (href: string) =>
  /^(https?:)?\/\//.test(href) || href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('#')

export function CMSLink({ link, className, children, button = true }: Props) {
  const raw = resolveHref(link)
  if (!raw) return null
  const href = localiseUrl(raw)
  const label = children ?? link?.label
  const cls = button ? cn('button', `button--${link?.appearance || 'primary'}`, className) : className
  const target = link?.newTab && !href.startsWith('#') ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  if (isExternal(href)) {
    return (
      <a className={cls} href={href} {...target}>
        {label}
      </a>
    )
  }
  return (
    <Link className={cls} href={href} {...target}>
      {label}
    </Link>
  )
}

/** Plain anchor that handles imported absolute URLs. */
export function SmartLink({ href, className, children, ...rest }: { href: string; className?: string; children: ReactNode; title?: string }) {
  const h = localiseUrl(href)
  if (isExternal(h))
    return (
      <a href={h} className={className} {...rest}>
        {children}
      </a>
    )
  return (
    <Link href={h} className={className} {...rest}>
      {children}
    </Link>
  )
}

/** A row of CMS buttons (the theme's primary + secondary pair). */
export function Buttons({
  links,
  className,
}: {
  links?: { link?: LinkData | null; id?: string | null }[] | null
  className?: string
}) {
  if (!links?.length) return null
  return (
    <div className={cn('button-row', className)}>
      {links.map((l, i) => (l.link ? <CMSLink key={l.id || i} link={l.link} /> : null))}
    </div>
  )
}
