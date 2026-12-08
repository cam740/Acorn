import Link from 'next/link'

import { Buttons, CMSLink } from '@/components/CMSLink'
import { Check, Circle, Star } from '@/components/Icons'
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

function HeroHeading({ block, className }: { block: BlockOf<'homeHero'>; className?: string }) {
  return (
    <h1 className={className}>
      <span className="text-tertiary">{block.headingLine1}</span>
      {block.headingLine2 ? (
        <>
          <br />
          <span className="text-primary">{block.headingLine2}</span>
        </>
      ) : null}
    </h1>
  )
}

/** Rating and accreditation logos under the buttons: credibility at a glance. */
function HeroProof({ block }: { block: BlockOf<'homeHero'> }) {
  const logos = (block.proofLogos || []).filter((l) => typeof l === 'object')
  if (!block.ratingText && !logos.length) return null
  return (
    <div className="mt-8 flex flex-col items-center gap-5 border-t border-tertiary/15 pt-6 lg:flex-row lg:items-center lg:gap-6">
      {block.ratingText ? (
        <div className="flex shrink-0 flex-col items-center lg:items-start">
          <div className="flex gap-0.5 text-[#fbbc04]" aria-hidden>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5" />
            ))}
          </div>
          <p className="m-0 mt-1 text-sm font-bold text-tertiary">{block.ratingText}</p>
        </div>
      ) : null}
      {logos.length ? (
        <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 lg:justify-start xl:flex-nowrap" aria-label="Accreditations">
          {logos.map((l, i) => (
            <li key={i}>
              <Media resource={l} sizes="120px" className="h-8 w-auto max-w-[96px] object-contain opacity-70 grayscale" />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export function HomeHero({ block }: { block: BlockOf<'homeHero'> }) {
  if (block.photo && typeof block.photo === 'object') {
    return (
      <section className="relative overflow-hidden bg-white">
        <div className="container relative z-10 grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <div className="text-center lg:col-span-6 lg:text-left">
            <HeroHeading block={block} className="text-5xl lg:text-7xl lg:leading-[0.95]" />
            {block.subheading ? (
              <p className="mx-auto mb-8 max-w-xl text-xl font-semibold leading-snug text-gray-700 lg:mx-0 lg:text-2xl">{block.subheading}</p>
            ) : null}
            <Buttons links={block.links} className="justify-center lg:justify-start" />
            {block.ctaNote ? (
              <p className="mb-0 mt-4 flex items-center justify-center gap-2 text-base font-semibold text-tertiary lg:justify-start">
                <Check className="h-4 w-4 shrink-0 text-primary" />
                {block.ctaNote}
              </p>
            ) : null}
            {block.mobileCall ? (
              <div className="mt-4 text-2xl font-semibold lg:hidden">
                <CMSLink link={block.mobileCall} button={false} className="text-tertiary" />
              </div>
            ) : null}
            <HeroProof block={block} />
          </div>
          <div className="relative lg:col-span-6">
            <div className="absolute -left-6 -top-6 hidden lg:block">
              <Circle fill="#d0ded3" className="h-[125px] w-[125px]" />
            </div>
            <div className="absolute -bottom-8 -right-8">
              <Circle fill="#009833" className="h-[90px] w-[90px] lg:h-[180px] lg:w-[180px]" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl lg:aspect-[5/4]">
              <Media resource={block.photo} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>
    )
  }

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
