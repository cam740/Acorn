import Link from 'next/link'

import { Buttons, CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { RichText, hasContent } from '@/components/RichText'

import type { BlockOf, Crumb } from './types'

/** Yoast-style "Home » Section » Page" trail. */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  if (!crumbs.length) return null
  const all = [{ label: 'Home', url: '/' }, ...crumbs]
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm font-semibold">
      {all.map((c, i) => (
        <span key={c.url + i}>
          {i > 0 ? ' » ' : null}
          {i < all.length - 1 ? (
            <Link href={c.url} className="text-secondary hover:opacity-75">
              {c.label}
            </Link>
          ) : (
            <span aria-current="page">{c.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}

export function HomeHero({ block }: { block: BlockOf<'homeHero'> }) {
  return (
    <section className="relative flex w-full overflow-hidden bg-primary">
      <div className="relative z-30 w-full py-20 md:py-40 lg:py-48">
        <div className="container items-center justify-center lg:flex">
          <div className="relative text-center xl:w-7/12">
            <h1 className="text-5xl lg:text-8xl lg:leading-[0.95]">
              <span className="text-tertiary">{block.headingLine1}</span>
              {block.headingLine2 ? (
                <>
                  <br />
                  <span className="text-primary">{block.headingLine2}</span>
                </>
              ) : null}
            </h1>
            {block.subheading ? <p className="mb-14 text-2xl font-semibold text-gray-800">{block.subheading}</p> : null}
            <Buttons links={block.links} className="justify-center" />
            {block.mobileCall ? (
              <div className="mt-4 text-2xl font-semibold lg:hidden">
                <CMSLink link={block.mobileCall} button={false} className="text-tertiary" />
              </div>
            ) : null}
          </div>
        </div>
      </div>
      {block.image ? (
        <Media
          resource={block.image}
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 z-10 h-full w-full object-cover object-left md:object-center"
        />
      ) : null}
      <div className="absolute inset-0 z-20 bg-white/70 lg:hidden" />
    </section>
  )
}

export function PageHero({ block, crumbs = [] }: { block: BlockOf<'pageHero'>; crumbs?: Crumb[] }) {
  return (
    <section className="section relative overflow-hidden bg-primary py-20 text-white lg:flex lg:py-40">
      <div className="container relative z-30 items-center lg:flex">
        <div className="lg:w-7/12">
          {block.showBreadcrumbs !== false ? <Breadcrumbs crumbs={crumbs} /> : null}
          <div className="mb-8">
            <h1 className="text-white">{block.heading}</h1>
            {hasContent(block.content) ? <RichText data={block.content} className="on-dark text-white" /> : null}
          </div>
          <Buttons links={block.links} />
        </div>
      </div>
      {block.image ? (
        <Media resource={block.image} fill priority sizes="100vw" className="absolute inset-0 z-10 h-full w-full object-cover grayscale" />
      ) : null}
      <div className="absolute inset-0 z-20 bg-tertiary/80" />
    </section>
  )
}
