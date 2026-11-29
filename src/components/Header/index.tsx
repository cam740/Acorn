import Link from 'next/link'

import { CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { getGlobals } from '@/lib/payload'
import { localiseUrl } from '@/lib/utils'

import { Mail, Phone, Pin } from '../Icons'
import { MobileMenu } from './MobileMenu'

const topIcon = { pin: Pin, phone: Phone, email: Mail } as const

export async function Header() {
  const { header, settings } = await getGlobals()
  const nav = (header.navItems || []).map((n) => ({
    label: n.label,
    url: n.url ? localiseUrl(n.url) : null,
    children: (n.children || []).map((c) => ({ label: c.label, url: c.url ? localiseUrl(c.url) : null })),
  }))
  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_2px_10px_rgb(0_0_0/0.06)]">
      {header.showTopBar !== false ? (
        <div className="hidden bg-tertiary lg:block">
          <div className="flex items-center justify-between py-2 xl:px-16 lg:px-6">
            <div>{header.ratingImage ? <Media resource={header.ratingImage} className="h-6 w-auto" /> : null}</div>
            <div className="flex gap-4">
              {(header.topLinks || []).map((l) => {
                const Icon = l.icon && l.icon !== 'none' ? topIcon[l.icon] : null
                return (
                  <div key={l.id} className="flex items-center">
                    {Icon ? <Icon className="mr-2 h-5 w-5 text-white" /> : null}
                    <a href={localiseUrl(l.url)} className="uppercase leading-none font-semibold text-secondary hover:opacity-75">
                      {l.label}
                    </a>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      ) : null}
      <div className="relative flex items-center justify-between xl:py-4 2xl:px-12">
        <Link href="/" aria-label="Return to the homepage" className="ml-4 py-3 lg:ml-[13px] xl:py-0">
          {header.logo ? (
            <Media resource={header.logo} priority className="h-auto w-[150px] xl:w-[250px]" sizes="250px" />
          ) : (
            <span className="text-2xl font-bold text-primary">{settings.siteName}</span>
          )}
        </Link>
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="site-menu flex">
            {nav.map((item, i) => (
              <li key={i} className={item.children.length ? 'has-children relative' : 'relative'}>
                {item.url ? <Link href={item.url}>{item.label}</Link> : <span>{item.label}</span>}
                {item.children.length ? (
                  <ul className="sub-menu">
                    {item.children.map((c, j) => (
                      <li key={j}>{c.url ? <Link href={c.url}>{c.label}</Link> : <span>{c.label}</span>}</li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center">
          {header.ctaButton ? (
            <CMSLink link={header.ctaButton} className="mr-2 hidden whitespace-nowrap xl:block" />
          ) : null}
          <MobileMenu nav={nav} />
        </div>
      </div>
    </header>
  )
}
