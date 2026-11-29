import { Buttons, CMSLink, SmartLink } from '@/components/CMSLink'
import { Circle, Phone, Pin } from '@/components/Icons'
import { Media } from '@/components/Media'
import { RichText, hasContent } from '@/components/RichText'
import { cn, resolveHref } from '@/lib/utils'

import type { BlockOf } from './types'

const GREEN = '#009833'
const PALE = '#d0ded3'
const NAVY = '#3C4E69'

/* ------------------------------------------------------------------ Text & image */

function Features({ features }: { features: BlockOf<'textImage'>['features'] }) {
  if (!features?.length) return null
  return (
    <div className="mt-8 space-y-8">
      {features.map((f) => (
        <div key={f.id} className="flex flex-row">
          <div className="w-8 shrink-0 lg:w-12">{f.icon ? <Media resource={f.icon} className="h-auto w-full" /> : null}</div>
          <div className="pl-6">
            <h3 className="text-2xl !font-bold !text-secondary lg:text-3xl">{f.title}</h3>
            {hasContent(f.content) ? <RichText data={f.content} className="ticks text-lg leading-[1.3] text-gray-500" /> : null}
          </div>
        </div>
      ))}
    </div>
  )
}

export function TextImage({ block }: { block: BlockOf<'textImage'> }) {
  const right = block.imagePosition === 'right'
  const logos = (block.logos || []).filter((l) => typeof l === 'object')
  const text = (
    <>
      {hasContent(block.content) ? <RichText data={block.content} className="ticks" /> : null}
      <Features features={block.features} />
      <Buttons links={block.links} className="mt-10" />
    </>
  )

  if (block.style === 'fullBleed') {
    const dark = block.background === 'tertiary'
    return (
      <section
        className={cn(
          'section overflow-hidden',
          block.background === 'grey' && 'bg-gray-100',
          dark && 'bg-tertiary text-white',
        )}
      >
        <div className="relative lg:flex">
          <div className={cn('relative min-h-[300px] lg:w-1/2', right && 'lg:order-last')}>
            {block.image ? (
              <Media resource={block.image} fill sizes="(min-width: 1024px) 50vw, 100vw" className="oval-shape-image absolute h-full w-full object-cover" />
            ) : null}
            <div className="absolute bottom-[5%] right-0">
              <Circle fill={GREEN} className="h-[60px] w-[60px] lg:h-[125px] lg:w-[125px]" />
            </div>
            <div className="absolute left-[-10%] top-[10%]">
              <Circle fill={NAVY} className="h-[60px] w-[60px] lg:h-[125px] lg:w-[125px]" />
            </div>
          </div>
          <div className={cn('tertiary-headers flex items-center py-28 lg:w-1/2', right ? 'lg:pl-20' : 'lg:pr-20', dark && 'on-dark')}>
            <div className="mx-auto px-4 lg:w-3/4">{text}</div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section">
      <div className="container lg:flex lg:items-center">
        <div className={cn('relative pb-8 lg:w-1/2 lg:pb-0', right && 'lg:order-last')}>
          <div className="relative">
            {block.image ? <Media resource={block.image} sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full" /> : null}
            <div className={cn('absolute top-0', right ? 'right-[-20px] lg:right-[-100px]' : 'left-[-20px] lg:left-[-100px]')}>
              <Circle fill={PALE} className="h-[60px] w-[60px] lg:h-[125px] lg:w-[125px]" />
            </div>
            <div className={cn('absolute bottom-0', right ? 'right-[-10px] lg:right-[-100px]' : 'left-[-10px] lg:left-[-100px]')}>
              <Circle fill={GREEN} className="h-[70px] w-[70px] lg:h-[214px] lg:w-[214px]" />
            </div>
          </div>
          {logos.length ? (
            <div className="mt-6 flex flex-wrap items-center">
              {logos.map((l, i) => (
                <div key={i} className="w-1/5">
                  <Media resource={l} sizes="150px" className="h-auto w-full opacity-40 grayscale" />
                </div>
              ))}
            </div>
          ) : null}
        </div>
        <div className={cn('tertiary-headers lg:w-1/2', right ? 'lg:pr-20' : 'lg:pl-20')}>{text}</div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ Text blocks */

export function TextBlock({ block }: { block: BlockOf<'textBlock'> }) {
  return (
    <section className="section">
      <div className="ticks tertiary-headers container-sm">
        <RichText data={block.content} />
        <Buttons links={block.links} className="mt-10" />
      </div>
    </section>
  )
}

export function HeadingText({ block }: { block: BlockOf<'headingText'> }) {
  return (
    <section className="section tertiary-headers">
      <div className="container grid grid-cols-1 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <h2>{block.heading}</h2>
        </div>
        <div className="ticks lg:col-span-7">
          <RichText data={block.content} />
          <Buttons links={block.links} className="mt-4" />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ Columns */

const cardColour: Record<string, string> = {
  primary: 'bg-primary',
  tertiary: 'bg-tertiary',
  light: 'bg-puke',
}

const CurveShape = () => (
  <div className="shape">
    <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden>
      <path d="M615.2,96.7C240.2,97.8,0,18.9,0,0v100h1000V0C1000,19.2,989.8,96,615.2,96.7z" />
    </svg>
  </div>
)

export function Columns({ block }: { block: BlockOf<'columns'> }) {
  const items = block.items || []
  if (block.style === 'imageCards') {
    return (
      <section className="section">
        <div className="container">
          {block.heading ? <h2 className="text-center text-tertiary lg:mb-10">{block.heading}</h2> : null}
          <div className="-mx-3 md:flex md:flex-wrap lg:justify-center">
            {items.map((it) => {
              const href = resolveHref(it.link)
              const inner = (
                <>
                  <div className="relative pb-[56.25%]">
                    {it.image ? <Media resource={it.image} fill sizes="(min-width: 1024px) 25vw, 50vw" className="absolute inset-0 h-full w-full object-cover" /> : null}
                  </div>
                  <h3 className="my-4 text-3xl text-tertiary">{it.title}</h3>
                  {it.link?.label ? (
                    <span className="button button--primary inline-block group-hover:bg-transparent group-hover:text-secondary">{it.link.label}</span>
                  ) : null}
                </>
              )
              return (
                <div key={it.id} className="mb-6 px-3 md:w-1/2 lg:w-1/4">
                  {href ? (
                    <SmartLink href={href} className="group block h-full">
                      {inner}
                    </SmartLink>
                  ) : (
                    <div>{inner}</div>
                  )}
                </div>
              )
            })}
          </div>
          {block.footerLink && resolveHref(block.footerLink) ? (
            <div className="mt-10 text-center">
              <CMSLink link={block.footerLink} />
            </div>
          ) : null}
        </div>
      </section>
    )
  }

  if (block.style === 'locations') {
    return (
      <section className="section">
        <div className="container">
          {block.heading ? <h2 className="mb-6 text-center text-tertiary">{block.heading}</h2> : null}
          {block.subheading ? <div className="mb-6 text-center text-3xl font-medium text-tertiary">{block.subheading}</div> : null}
          <div className="-mx-3 lg:flex lg:flex-wrap lg:justify-center">
            {items.map((it) => {
              const href = resolveHref(it.link)
              const inner = (
                <span className="flex items-center justify-center">
                  <Pin className="mr-2 h-6 w-6 shrink-0 text-primary" />
                  <span className="text-2xl font-bold tracking-tight text-black">{it.title}</span>
                </span>
              )
              return (
                <div key={it.id} className="mb-6 flex items-center justify-center px-3 lg:mb-0 lg:w-1/5">
                  {href ? (
                    <SmartLink href={href} className="block w-full p-6 text-center hover:opacity-75 lg:p-10">
                      {inner}
                    </SmartLink>
                  ) : (
                    <div className="p-6 lg:p-10">{inner}</div>
                  )}
                </div>
              )
            })}
          </div>
          {block.footerLink && resolveHref(block.footerLink) ? (
            <div className="mt-10 text-center">
              <CMSLink link={block.footerLink} />
            </div>
          ) : null}
        </div>
      </section>
    )
  }

  const cta = block.showCta ? block.cta : null
  return (
    <section className="section relative isolate">
      <div className="container">
        {block.heading || block.subheading || hasContent(block.intro) ? (
          <div className="tertiary-headers mb-10 text-center">
            {block.heading ? <h2>{block.heading}</h2> : null}
            {block.subheading ? <h3>{block.subheading}</h3> : null}
            {hasContent(block.intro) ? <RichText data={block.intro} /> : null}
          </div>
        ) : null}
        <div className="-mx-3 lg:flex lg:flex-row lg:justify-center">
          {items.map((it) => (
            <div key={it.id} className="mb-6 flex-1 px-3 lg:mb-0">
              <div className="relative flex h-full w-full flex-col overflow-hidden border border-[#707070] bg-white text-center">
                <div className={cn('blog-card', cardColour[it.colour || 'primary'])}>
                  <h3 className={cn('relative z-10 my-2 px-4 text-center', it.colour === 'light' ? '!text-primary' : '!text-white')}>
                    {it.title}
                  </h3>
                  <CurveShape />
                </div>
                <div className="flex flex-1 flex-col items-center p-10 text-lg font-normal text-tertiary">
                  {hasContent(it.content) ? <RichText data={it.content} className="mb-6 [&_li]:text-secondary [&_ul]:mb-6" /> : null}
                  {it.link && resolveHref(it.link) ? <CMSLink link={it.link} className="mt-auto" /> : null}
                </div>
              </div>
            </div>
          ))}
        </div>
        {cta ? (
          <div className="mx-auto mt-20 items-center justify-between pb-20 lg:flex lg:w-[90%]">
            <div className="w-full text-center lg:w-3/4 lg:pr-8 lg:text-left">
              {cta.heading ? <h2 className="text-3xl text-secondary lg:text-4xl">{cta.heading}</h2> : null}
              {hasContent(cta.content) ? <RichText data={cta.content} className="text-lg text-white [&_a]:!text-white" /> : null}
            </div>
            <div className="mt-6 w-full lg:mt-0 lg:w-1/4">
              {cta.link && resolveHref(cta.link) ? (
                <CMSLink link={cta.link} button={false} className="phone-button !w-full">
                  <Phone className="h-6 w-6 shrink-0" />
                  <span>{cta.link.label}</span>
                </CMSLink>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
      {cta ? <div className="absolute bottom-0 left-0 z-[-1] h-[40%] w-full bg-tertiary" /> : null}
    </section>
  )
}

/* ------------------------------------------------------------------ Icon steps */

export function Usps({ block }: { block: BlockOf<'usps'> }) {
  return (
    <section className="section container lg:flex">
      <div className="mb-10 text-center lg:mb-0 lg:w-1/3 lg:pr-20 lg:text-left">
        {block.heading ? <h2 className="text-tertiary">{block.heading}</h2> : null}
        {block.text ? <p className="text-2xl font-semibold text-tertiary">{block.text}</p> : null}
      </div>
      <div className="lg:w-2/3">
        <ul className="gap-6 md:grid md:grid-cols-3">
          {(block.items || []).map((it) => (
            <li key={it.id} className="mb-8 md:mb-0">
              <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-secondary lg:mx-0 lg:h-28 lg:w-28">
                {it.icon ? <Media resource={it.icon} className="h-[40px] w-auto lg:h-[60px]" /> : null}
              </div>
              <p className="mb-3 text-center text-2xl font-bold text-secondary lg:text-left">{it.title}</p>
              {it.content ? <p className="mb-0 text-center leading-[1.3] text-gray-700 lg:text-left">{it.content}</p> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ Logos */

export function Logos({ block }: { block: BlockOf<'logos'> }) {
  const H = block.headingSize === 'large' ? 'h2' : 'h3'
  return (
    <section className="section">
      {block.heading || block.intro ? (
        <div className="container-sm text-center">
          {block.heading ? <H className={H === 'h3' ? 'text-black' : 'text-black'}>{block.heading}</H> : null}
          {block.intro ? <p>{block.intro}</p> : null}
        </div>
      ) : null}
      <div className="container-md">
        <ul className="flex flex-wrap items-center justify-center">
          {(block.logos || []).map((l) => {
            const img = <Media resource={l.image} sizes="250px" className="mx-auto h-[100px] w-full object-contain opacity-40 grayscale" />
            return (
              <li key={l.id} className="w-1/2 p-4 lg:w-1/5">
                {l.url ? <SmartLink href={l.url}>{img}</SmartLink> : img}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ FAQs */

export function Faq({ block }: { block: BlockOf<'faq'> }) {
  return (
    <section className="section">
      <div className="container-sm">
        {block.heading ? <h2>{block.heading}</h2> : null}
        <div className="my-8">
          {(block.items || []).map((it) => (
            <details key={it.id} className="faq-item mb-2">
              <summary className="flex cursor-pointer list-none items-center justify-between border border-secondary transition-all duration-300">
                <h3 className="m-0 px-6 py-7 text-base font-semibold tracking-normal lg:py-10">{it.question}</h3>
                <span className="plus mr-6" />
              </summary>
              <div className="my-6 px-6">
                <RichText data={it.answer} />
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ CTAs */

export function CtaBanner({ block }: { block: BlockOf<'ctaBanner'> }) {
  return (
    <section className="bg-primary py-8 text-center text-white lg:py-16 lg:text-left">
      <div className="container items-center justify-between lg:flex">
        <div className="lg:w-2/3">
          <h3 className="text-white">{block.heading}</h3>
          {block.text ? <p className="lg:mb-0">{block.text}</p> : null}
        </div>
        {block.link && resolveHref(block.link) ? (
          <div>
            <CMSLink link={block.link} />
          </div>
        ) : null}
      </div>
    </section>
  )
}

export function FullwidthCta({ block }: { block: BlockOf<'fullwidthCta'> }) {
  const content = (
    <>
      <RichText data={block.content} className="on-dark [&_a]:!text-white [&_a]:underline" />
      {block.link && resolveHref(block.link) ? <CMSLink link={block.link} className="mt-6" /> : null}
    </>
  )
  if (block.variant === 'large') {
    return (
      <section className="section relative pt-32 lg:py-32">
        <div className="container relative z-20 !p-0">
          <div className="overflow-hidden bg-primary px-6 py-20 text-white lg:w-7/12 lg:p-16">{content}</div>
        </div>
        {block.image ? (
          <div className="absolute right-0 top-0 h-32 w-full lg:z-10 lg:h-full lg:w-[75%]">
            <Media resource={block.image} fill sizes="75vw" className="object-cover" />
          </div>
        ) : null}
      </section>
    )
  }
  return (
    <section className="section relative py-48 text-white lg:py-24">
      <div className="container relative z-30">
        <div className="overflow-visible lg:w-7/12">
          <div className="overflow-hidden bg-primary p-6 lg:p-20">{content}</div>
        </div>
      </div>
      {block.image ? <Media resource={block.image} fill sizes="100vw" className="absolute inset-0 z-10 h-full w-full object-cover" /> : null}
    </section>
  )
}

/* ------------------------------------------------------------------ Team, stacked, sponsor */

export function TeamProfile({ block }: { block: BlockOf<'teamProfile'> }) {
  const right = block.imagePosition === 'right'
  return (
    <section className={cn('section !my-6 py-6', block.background === 'grey' && 'bg-[#3C4E691A]')}>
      <div className="container !max-w-[1356px] !px-[21px] lg:flex lg:items-center lg:gap-[27px] lg:!px-6">
        <div className={cn('relative pb-8 lg:w-[25%] lg:pb-0', right && 'lg:order-last')}>
          {block.image ? (
            <Media resource={block.image} sizes="400px" className="relative z-10 mx-auto aspect-square w-[96%] object-cover" />
          ) : null}
          {block.link && resolveHref(block.link) ? (
            <div className="relative z-10 mt-6 text-center">
              <CMSLink link={block.link} className="mx-auto lg:flex lg:h-[60px] lg:w-[162px] lg:items-center lg:justify-center lg:!p-0" />
            </div>
          ) : null}
        </div>
        <div className="text-center lg:w-[75%] lg:text-left">
          <h3 className="mb-0 text-[25px] !font-bold leading-[25px] tracking-[-1.2px] text-tertiary">{block.name}</h3>
          {block.role ? <p className="mb-4 text-[20px] font-bold leading-[25px] tracking-[-1.2px] text-slate">{block.role}</p> : null}
          <RichText data={block.bio} className="bullets text-left leading-[23.4px] text-[#6B7280]" />
        </div>
      </div>
    </section>
  )
}

export function Stacked({ block }: { block: BlockOf<'stacked'> }) {
  return (
    <section className="section">
      {hasContent(block.intro) ? (
        <div className="container">
          <div className="tertiary-headers mb-10 lg:w-1/2">
            <RichText data={block.intro} />
          </div>
        </div>
      ) : null}
      <div className="container">
        {(block.items || []).map((it) => (
          <div key={it.id} className="mt-6 flex flex-col text-white lg:mt-0 lg:flex-row">
            <div className={cn('flex w-full bg-tertiary px-6 py-20 md:p-12 lg:min-h-[500px] lg:w-3/5 lg:p-20', it.imagePosition !== 'right' && 'lg:order-last')}>
              <div className="self-center">
                <RichText data={it.content} className="on-dark" />
              </div>
            </div>
            <div className="relative min-h-[300px] w-full lg:w-2/5">
              {it.image ? <Media resource={it.image} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" /> : null}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Sponsor({ block }: { block: BlockOf<'sponsor'> }) {
  return (
    <section className="relative overflow-hidden text-white">
      <div className="sponsor-bg absolute inset-0 bg-[#121336]">
        {block.backgroundImage ? <Media resource={block.backgroundImage} fill sizes="100vw" className="object-cover" /> : null}
      </div>
      <div className="relative z-[1] grid items-center gap-8 px-6 py-12 lg:min-h-[26rem] lg:grid-cols-3 lg:px-10">
        <div className="flex justify-center">
          {block.crest ? <Media resource={block.crest} sizes="280px" className="h-auto max-h-44 w-auto lg:max-h-none lg:max-w-[17.5rem]" /> : null}
        </div>
        <div className="flex flex-col text-center">
          <RichText
            data={block.content}
            className="[&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:uppercase [&_h2]:tracking-wide [&_h2]:text-white lg:[&_h2]:text-3xl [&_p]:mb-0 [&_p]:text-white"
          />
          {block.sponsorLogo ? (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-lg font-semibold">
              {block.sponsoredByLabel ? <span>{block.sponsoredByLabel}</span> : null}
              <Media resource={block.sponsorLogo} sizes="220px" className="h-auto max-h-11 w-auto" />
            </div>
          ) : null}
        </div>
        <div className="flex justify-center">
          {block.kit ? <Media resource={block.kit} sizes="320px" className="h-auto w-full max-w-64 lg:max-w-[20rem]" /> : null}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ Media */

export function ImageBlock({ block }: { block: BlockOf<'imageBlock'> }) {
  return (
    <section className="section container-sm">
      <Media resource={block.image} sizes="(min-width: 900px) 900px, 100vw" className="h-auto w-full" />
    </section>
  )
}

export function Gallery({ block }: { block: BlockOf<'gallery'> }) {
  return (
    <section className="section overflow-hidden text-center">
      {hasContent(block.intro) ? (
        <div className="container-sm">
          <RichText data={block.intro} />
        </div>
      ) : null}
      <div className="container my-12 grid gap-4 lg:grid-cols-3">
        {(block.images || []).map((g) => {
          const url = typeof g.image === 'object' && g.image ? g.image.url : null
          return (
            <a key={g.id} href={url || '#'} target="_blank" rel="noopener noreferrer" className="group block h-[300px] overflow-hidden">
              <Media resource={g.image} sizes="(min-width: 1024px) 33vw, 100vw" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </a>
          )
        })}
      </div>
    </section>
  )
}

export function MapBlock({ block }: { block: BlockOf<'map'> }) {
  return (
    <div className="section map-embed">
      {block.heading ? <h2 className="text-center">{block.heading}</h2> : null}
      {block.embedUrl ? <iframe src={block.embedUrl} title={block.title || block.heading || 'Map'} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" /> : null}
    </div>
  )
}
