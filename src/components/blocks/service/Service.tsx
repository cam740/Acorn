import Link from 'next/link'
import type { ReactNode } from 'react'

import { CMSLink, type LinkData } from '@/components/CMSLink'
import { FormRenderer } from '@/components/Form/FormRenderer'
import { Media } from '@/components/Media'
import { hasContent, RichText } from '@/components/RichText'
import { getForm, getTestimonials } from '@/lib/payload'
import { cn, localiseUrl, resolveHref } from '@/lib/utils'
import type { Form, Testimonial } from '@/payload-types'

import type { BlockOf, Crumb } from '../types'
import { CarNav } from './CarNav'
import { Ico, Stars, Tile } from './icons'

/*
 * Blocks for the "Acorn service page templates" design. Everything sits inside a
 * `.sv` wrapper so the template styles (service.css) never leak into older blocks.
 */

export type Links = { link: LinkData & { appearance?: string | null }; id?: string | null }[] | null | undefined

const isPhone = (l?: LinkData | null) => (resolveHref(l as never) || '').startsWith('tel:')

/** Template button: the first is filled green, the second an outline. Phone links get the phone icon. */
function Btn({ link, variant, className }: { link?: LinkData | null; variant: 'fill' | 'out' | 'inv'; className?: string }) {
  if (!link || !resolveHref(link as never)) return null
  return (
    <CMSLink link={link} button={false} className={cn('sv-btn', `sv-btn-${variant}`, className)}>
      {isPhone(link) ? <Ico name="phone" /> : null}
      {link.label}
    </CMSLink>
  )
}

export function Buttons({ links, className, mobileSwap, invertSecond }: { links: Links; className?: string; mobileSwap?: boolean; invertSecond?: boolean }) {
  const list = (links || []).map((l) => l.link).filter((l) => resolveHref(l as never))
  if (!list.length) return null
  const variantOf = (l: LinkData & { appearance?: string | null }, i: number) =>
    l.appearance === 'outline' ? 'out' : l.appearance === 'white' ? 'inv' : i === 0 ? 'fill' : invertSecond ? 'inv' : 'out'
  const row = (items: typeof list, cls?: string, swap?: boolean) => (
    <div className={cn('sv-row', className, cls)}>
      {items.map((l, i) => (
        <Btn key={i} link={l} variant={swap ? (i === 0 ? 'fill' : 'out') : variantOf(l, i)} />
      ))}
    </div>
  )
  // On mobile the phone button leads, as in the design.
  const phoneFirst = [...list].sort((a, b) => Number(isPhone(b)) - Number(isPhone(a)))
  if (!mobileSwap || phoneFirst[0] === list[0]) return row(list)
  return (
    <>
      {row(list, 'sv-d-only')}
      {row(phoneFirst, 'sv-m-only', true)}
    </>
  )
}

export function Section({ grey, id, className, children, label }: { grey?: boolean | null; id?: string | null; className?: string; children: ReactNode; label?: string }) {
  return (
    <section id={id || undefined} aria-label={label} className={cn('sv sv-sec', grey && 'sv-grey', className)}>
      <div className="sv-wrap">{children}</div>
    </section>
  )
}

function Intro({ heading, intro, anchor, children }: { heading?: string | null; intro?: unknown; anchor?: string | null; children?: ReactNode }) {
  if (!heading && !hasContent(intro) && !children) return null
  return (
    <div className="sv-intro">
      {heading ? <h2 id={anchor || undefined}>{heading}</h2> : null}
      {hasContent(intro) ? <RichText data={intro as never} className="sv-prose sv-lead" /> : null}
      {children}
    </div>
  )
}

export function Photo({ resource, className, sizes = '(min-width: 1024px) 50vw, 100vw', priority }: { resource: unknown; className?: string; sizes?: string; priority?: boolean }) {
  if (!resource) return null
  return (
    <figure className={cn('sv-photo', className)}>
      <Media resource={resource} fill sizes={sizes} priority={priority} className="object-cover" />
    </figure>
  )
}

export const Prose = ({ data, className }: { data: unknown; className?: string }) =>
  hasContent(data) ? <RichText data={data as never} className={cn('sv-prose', className)} /> : null

/** "Read more" expander, used under body copy. */
function More({ data, label }: { data: unknown; label?: string | null }) {
  if (!hasContent(data)) return null
  return (
    <details className="sv-more">
      <summary>
        <span className="closed">{label || 'Read more'}</span>
        <span className="open">Show less</span>
        <Ico name="chevron" />
      </summary>
      <Prose data={data} />
    </details>
  )
}

const countItems = (data: unknown) => (JSON.stringify(data ?? '').match(/"type":"listitem"/g) || []).length

/* ------------------------------------------------------------------ Hero */

export function SvcHero({ block, crumbs = [] }: { block: BlockOf<'svcHero'>; crumbs?: Crumb[] }) {
  const all = [{ label: 'Home', url: '/' }, ...crumbs]
  return (
    <section className={cn('sv sv-hero', block.dark && 'sv-dark')} aria-labelledby="h1">
      <div className="sv-wrap sv-hero-grid">
        <div className="sv-hero-copy">
          {block.showBreadcrumbs !== false && crumbs.length ? (
            <nav className="sv-crumbs" aria-label="Breadcrumb">
              <ol>
                {all.map((c, i) => (
                  <li key={c.url + i} aria-current={i === all.length - 1 ? 'page' : undefined}>
                    {i < all.length - 1 ? <Link href={c.url}>{c.label}</Link> : c.label}
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}
          <h1 id="h1">{block.heading}</h1>
          <Prose data={block.content} />
          <Buttons links={block.links as Links} className="sv-hero-ctas" mobileSwap invertSecond={Boolean(block.dark)} />
          {block.ratingText ? (
            <div className="sv-proof">
              <a className="sv-rating" href="#reviews">
                <Stars small />
                <span>{block.ratingText}</span>
              </a>
              {(block.proofLogos || []).map((l, i) => (
                <Media key={i} resource={l} className="sv-proof-logo" />
              ))}
            </div>
          ) : null}
        </div>
        <div className="sv-hero-media">
          <Photo resource={block.photo} priority />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ Trust banner */

export function SvcTrust({ block }: { block: BlockOf<'svcTrust'> }) {
  if (!block.items?.length) return null
  return (
    <section className="sv sv-trust" aria-label="Why customers trust Acorn">
      <div className="sv-wrap">
        <ul>
          {block.items.map((it, i) => (
            <li key={it.id || i}>
              {it.logo ? (
                <span className="sv-trust-logo">
                  <Media resource={it.logo} />
                </span>
              ) : (
                <Tile name={it.icon} />
              )}
              <span className="t">
                <b>{it.title}</b>
                {it.text ? <span>{it.text}</span> : null}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ Reviews */

export async function SvcReviews({ block }: { block: BlockOf<'svcReviews'> }) {
  const chosen = (block.testimonials || []).filter((t): t is Testimonial => typeof t === 'object')
  const list = chosen.length ? chosen : await getTestimonials()
  if (!list.length) return null
  const trackId = `reviews-${block.id || 'track'}`
  return (
    <section className="sv sv-reviews" id="reviews" aria-label="Customer reviews">
      {block.heading ? (
        <div className="sv-wrap">
          <div className="sv-intro">
            <h2>{block.heading}</h2>
          </div>
        </div>
      ) : null}
      <div className="sv-wrap sv-gr-grid">
        <div className="sv-gr-summary">
          {block.score ? (
            <>
              <div className="sv-gr-score">
                <b>{block.score}</b>
                <span>out of 5</span>
              </div>
              <div role="img" aria-label={`${block.score} out of 5 stars`}>
                <Stars />
              </div>
            </>
          ) : null}
          {block.scoreLabel ? <span className="sv-small">{block.scoreLabel}</span> : null}
          {block.reviewsLink && resolveHref(block.reviewsLink as never) ? (
            <Btn link={block.reviewsLink as LinkData} variant="out" className="sv-btn-sm" />
          ) : null}
        </div>
        <div className="sv-gr-main">
          <div className="sv-gr-top">
            {block.kicker ? <span className="sv-kick">{block.kicker}</span> : <span />}
            <CarNav target={trackId} label=" review" />
          </div>
          <ul className="sv-track per2" id={trackId} tabIndex={0} aria-label="Reviews carousel">
            {list.map((t) => (
              <li key={t.id}>
                <article className="sv-gr-card">
                  <div className="sv-gr-head">
                    <span className="sv-gr-ava" aria-hidden="true">
                      {t.name.charAt(0)}
                    </span>
                    <b>{t.name}</b>
                  </div>
                  <div role="img" aria-label={`${t.rating || 5} out of 5 stars`}>
                    <Stars small />
                  </div>
                  <p className="q">&ldquo;{t.content}&rdquo;</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ Service chooser */

export function SvcGrid({ block }: { block: BlockOf<'svcGrid'> }) {
  return (
    <Section grey={block.grey} id={block.anchor || 'services'}>
      <Intro heading={block.heading} intro={block.intro} />
      {block.items?.length ? (
      <div className="sv-grid g4">
        {block.items.map((it, i) => {
          const href = resolveHref(it.link as never)
          const inner = (
            <>
              <div className="sv-card-head">
                <Tile name={it.icon} />
                <h3>{it.title}</h3>
              </div>
              {it.text ? <p>{it.text}</p> : null}
              {it.link?.label ? (
                <span className="sv-more-link">
                  {it.link.label}
                  <Ico name="arrow" />
                </span>
              ) : null}
            </>
          )
          const cls = cn('sv-card sv-card-link sv-svc-card', it.variant)
          return href ? (
            <CMSLink key={it.id || i} link={it.link as LinkData} button={false} className={cls}>
              {inner}
            </CMSLink>
          ) : (
            <div key={it.id || i} className={cls}>
              {inner}
            </div>
          )
        })}
      </div>
      ) : null}
      {block.sectors?.length ? (
        <div className="sv-sector-row">
          {block.sectorHeading ? <h3>{block.sectorHeading}</h3> : null}
          <div className="sv-grid g5">
            {block.sectors.map((s, i) => (
              <CMSLink key={s.id || i} link={s.link as LinkData} button={false} className="sv-chip-card">
                <Tile name={s.icon} />
                <span>{s.link?.label}</span>
                <Ico name="arrow" className="arr" />
              </CMSLink>
            ))}
          </div>
        </div>
      ) : null}
    </Section>
  )
}

/* ------------------------------------------------------------------ Panels */

export function SvcPanels({ block }: { block: BlockOf<'svcPanels'> }) {
  return (
    <Section grey={block.grey} id={block.anchor}>
      <Intro heading={block.heading} intro={block.intro} />
      <div className="sv-grid g2">
        {(block.panels || []).map((p, i) => (
          <div key={p.id || i} className="sv-panel">
            <div className="sv-card-head">
              <Tile name={p.icon} />
              <h3>{p.title}</h3>
            </div>
            <Prose data={p.content} className="sv-ticks" />
            <Buttons links={p.links as Links} />
          </div>
        ))}
      </div>
      <Prose data={block.after} className="sv-after" />
    </Section>
  )
}

/* ------------------------------------------------------------------ Text and photo rows */

export function SvcRows({ block }: { block: BlockOf<'svcRows'> }) {
  return (
    <Section grey={block.grey} id={block.anchor}>
      <Intro heading={block.heading} intro={block.intro} />
      <div className="sv-rows">
        {(block.rows || []).map((r, i) => (
          <div key={r.id || i} id={r.anchor || undefined} className={cn('sv-zz', r.flip && 'flip')}>
            <div className="sv-zz-text">
              {r.kicker ? <span className="sv-kick">{r.kicker}</span> : null}
              {r.heading ? r.headingLevel === 'h3' ? <h3>{r.heading}</h3> : <h2>{r.heading}</h2> : null}
              <Prose data={r.content} />
              {r.accordion?.length ? (
                <div className="sv-acc sv-acc-sm">
                  {r.accordion.map((a, j) => (
                    <details key={a.id || j}>
                      <summary>
                        {a.title}
                        <Ico name="chevron" />
                      </summary>
                      <div className="body">
                        <Prose data={a.content} />
                      </div>
                    </details>
                  ))}
                </div>
              ) : null}
              <More data={r.more} label={r.moreLabel} />
              {r.dropTitle && hasContent(r.dropList) ? (
                <details className="sv-drop" open={Boolean(r.dropOpen)}>
                  <summary>
                    <span>{r.dropTitle}</span>
                    <span className="count">{countItems(r.dropList)}</span>
                    <Ico name="chevron" />
                  </summary>
                  <Prose data={r.dropList} className="sv-ticks" />
                </details>
              ) : null}
              <Prose data={r.after} />
              <Buttons links={r.links as Links} />
            </div>
            <div className="sv-zz-media">
              {r.linkCards?.length ? (
                <div className="sv-linkcards">
                  {r.linkCards.map((c, j) => (
                    <CMSLink key={c.id || j} link={{ ...(c.link as LinkData), newTab: true }} button={false} className="sv-linkcard">
                      <Tile name={c.icon} />
                      <span>{c.link?.label}</span>
                      <Ico name="arrow" className="ext" />
                    </CMSLink>
                  ))}
                </div>
              ) : (
                <Photo resource={r.image} />
              )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ Icon cards */

export function SvcIconCards({ block }: { block: BlockOf<'svcIconCards'> }) {
  const cards = block.cards || []
  const trackId = `cards-${block.id || 'track'}`
  const card = (c: (typeof cards)[number], i: number) => (
    <div className={cn('sv-icard', c.image && 'has-img')}>
      {c.image ? <Photo resource={c.image} className="wide" sizes="(min-width: 1024px) 400px, 85vw" /> : <Tile name={c.icon} />}
      {block.numbered ? (
        <span className="n">
          {block.numbered} {i + 1} of {cards.length}
        </span>
      ) : null}
      {c.title ? <h3>{c.title}</h3> : null}
      <Prose data={c.content} />
      {c.moreTitle && hasContent(c.more) ? (
        <details className="sv-drop">
          <summary>
            <span>{c.moreTitle}</span>
            <span className="count">{countItems(c.more)}</span>
            <Ico name="chevron" />
          </summary>
          <Prose data={c.more} className="sv-ticks" />
        </details>
      ) : null}
    </div>
  )
  const withPhoto = Boolean(block.image)
  const per = block.perView === '2' ? 2 : block.perView === '3' ? 3 : 4
  const asGrid = block.layout === 'grid'
  return (
    <Section grey={block.grey}>
      {block.heading || hasContent(block.intro) ? (
        <div className="sv-car-head">
          <div className="sv-sec-head">
            {block.heading ? <h2 id={block.anchor || undefined}>{block.heading}</h2> : null}
            <Prose data={block.intro} />
          </div>
          {!withPhoto && !asGrid && cards.length > per ? <CarNav target={trackId} /> : null}
        </div>
      ) : null}
      {!cards.length ? null : withPhoto ? (
        <div className="sv-why-media">
          <Photo resource={block.image} className="sv-why-photo" />
          <div className="sv-why-grid">
            {cards.map((c, i) => (
              <div key={c.id || i}>{card(c, i)}</div>
            ))}
          </div>
        </div>
      ) : asGrid ? (
        <div className={cn('sv-grid', `g${per}`)}>
          {cards.map((c, i) => (
            <div key={c.id || i}>{card(c, i)}</div>
          ))}
        </div>
      ) : (
        <ul className={cn('sv-track', `per${per}`)} id={trackId} tabIndex={0} aria-label={`${block.heading || 'Cards'} carousel`}>
          {cards.map((c, i) => (
            <li key={c.id || i}>{card(c, i)}</li>
          ))}
        </ul>
      )}
      <Prose data={block.after} className="sv-after" />
      <Buttons links={block.links as Links} className="sv-after-btns" />
      {block.stripTitle ? (
        <div className="sv-emerg" role="region" aria-label={block.stripTitle}>
          <Tile name={block.stripIcon} />
          <div className="t">
            <b>{block.stripTitle}</b>
            {block.stripText ? <span>{block.stripText}</span> : null}
          </div>
          <Buttons links={block.stripLinks as Links} invertSecond />
        </div>
      ) : null}
      {block.logos?.length ? (
        <div className="sv-accred" id="accreditations">
          {block.accredHeading ? <h3>{block.accredHeading}</h3> : null}
          {block.logos.map((l, i) => (
            <span key={i} className={cn('sv-logo-tile', i === 0 && 'feature')}>
              <Media resource={l} />
            </span>
          ))}
        </div>
      ) : null}
    </Section>
  )
}

/* ------------------------------------------------------------------ Process */

export function SvcProcess({ block }: { block: BlockOf<'svcProcess'> }) {
  return (
    <Section grey={block.grey}>
      <div className="sv-sec-head">
        {block.heading ? <h2 id={block.anchor || 'process'}>{block.heading}</h2> : null}
        <Prose data={block.intro} />
      </div>
      <ol className="sv-tl">
        {(block.steps || []).map((s, i) => (
          <li key={s.id || i}>
            <div className="rail">
              <span className="num" aria-hidden="true">
                {i + 1}
              </span>
            </div>
            <div className="body">
              <h3>
                {block.hideStepLabel ? null : <span className="stp">Step {i + 1}: </span>}
                {s.title}
              </h3>
              <Prose data={s.lead} className="lead-s" />
              <Prose data={s.content} className="sv-ticks" />
            </div>
            <div className="media">
              <Photo resource={s.image} sizes="(min-width: 1024px) 400px, 100vw" />
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

/* ------------------------------------------------------------------ CTA band */

export function SvcCta({ block }: { block: BlockOf<'svcCta'> }) {
  return (
    <Section grey={block.grey}>
      <div className={cn('sv-cta-band', block.dark && 'sv-dark')}>
        {block.icon ? <Tile name={block.icon} /> : null}
        <div>
          {block.heading ? <h2>{block.heading}</h2> : null}
          <Prose data={block.content} />
        </div>
        <Buttons links={block.links as Links} invertSecond={Boolean(block.dark)} />
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ FAQ */

export function SvcFaq({ block }: { block: BlockOf<'svcFaq'> }) {
  return (
    <Section grey={block.grey} id={block.anchor ? undefined : 'faqs'}>
      <Intro heading={block.heading} intro={block.intro} anchor={block.anchor} />
      <div className="sv-acc">
        {(block.items || []).map((q, i) => (
          <details key={q.id || i} open={i === 0}>
            <summary>
              {q.question}
              <Ico name="chevron" />
            </summary>
            <div className="body">
              <Prose data={q.answer} />
            </div>
          </details>
        ))}
      </div>
      <Prose data={block.after} className="sv-after" />
    </Section>
  )
}

/* ------------------------------------------------------------------ Booking form band */

async function resolveForm(f: number | Form | null | undefined) {
  if (!f) return null
  if (typeof f === 'object' && f.fields) return f
  return getForm(typeof f === 'object' ? f.id : f)
}

export async function SvcForm({ block }: { block: BlockOf<'svcForm'> }) {
  return (
    <FormBand
      heading={block.heading}
      content={<Prose data={block.content} />}
      phoneLink={block.phoneLink as LinkData}
      form={block.form}
      anchor={block.anchor}
      service={block.service}
      submitLabel={block.submitLabel}
    />
  )
}

/** The navy booking band: heading, text and big phone link on the left, the short form on the right. */
export async function FormBand({
  heading,
  content,
  phoneLink,
  form: formRef,
  anchor: anchorIn,
  service,
  submitLabel,
}: {
  heading?: string | null
  content?: ReactNode
  phoneLink?: LinkData | null
  form?: number | Form | null
  anchor?: string | null
  service?: string | null
  submitLabel?: string | null
}) {
  const form = await resolveForm(formRef)
  const anchor = anchorIn || 'book'
  return (
    <section className="sv sv-formband" id={anchor} aria-labelledby={`${anchor}-h`}>
      <div className="sv-wrap sv-fb-grid">
        <div className="sv-fb-left">
          <h2 id={`${anchor}-h`}>{heading}</h2>
          {content}
          {phoneLink && resolveHref(phoneLink as never) ? (
            <CMSLink link={phoneLink} button={false} className="sv-bigphone">
              <Ico name="phone" />
              {phoneLink.label}
            </CMSLink>
          ) : null}
        </div>
        {form ? (
          <div className="sv-form">
            <FormRenderer
              form={form}
              tone="dark"
              extra={service ? { service } : undefined}
              submitLabel={submitLabel || undefined}
              buttonClassName="sv-btn sv-btn-fill sv-btn-block"
              footer={
                <p className="sv-form-privacy">
                  We&rsquo;ll only use your details to respond to this enquiry. <Link href={localiseUrl('/privacy-policy')}>Privacy policy</Link>
                </p>
              }
            />
          </div>
        ) : null}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ Link cards (guides) */

export function SvcCards({ block }: { block: BlockOf<'svcCards'> }) {
  return (
    <Section grey={block.grey} id={block.anchor}>
      <Intro heading={block.heading} intro={block.intro} />
      <div className={cn('sv-grid', `g${block.columns || '3'}`)}>
        {(block.cards || []).map((c, i) => {
          const inner = (
            <>
              {c.image ? <Photo resource={c.image} className="wide" sizes="(min-width: 1024px) 400px, 100vw" /> : <Tile name={c.icon} />}
              <h3>{c.title}</h3>
              <Prose data={c.text} />
              {c.link?.label && resolveHref(c.link as never) ? (
                <span className="sv-more-link">
                  {c.link.label}
                  <Ico name="arrow" />
                </span>
              ) : null}
            </>
          )
          return resolveHref(c.link as never) ? (
            <CMSLink key={c.id || i} link={c.link as LinkData} button={false} className="sv-card sv-card-link sv-guide">
              {inner}
            </CMSLink>
          ) : (
            <div key={c.id || i} className="sv-card sv-guide">
              {inner}
            </div>
          )
        })}
      </div>
      <Buttons links={block.links as Links} className="sv-after-btns" />
    </Section>
  )
}

/* ------------------------------------------------------------------ Areas */

export function SvcAreas({ block }: { block: BlockOf<'svcAreas'> }) {
  return (
    <Section grey={block.grey}>
      <Intro heading={block.heading} intro={block.intro} anchor={block.anchor || 'areas'} />
      {block.regions?.length ? (
        <div className="sv-chips">
          {block.regions.map((r, i) => (
            <CMSLink key={r.id || i} link={r.link as LinkData} button={false} className="sv-chip">
              <Ico name="pin" />
              {r.link?.label}
            </CMSLink>
          ))}
        </div>
      ) : null}
      {block.groups?.length ? (
        <div className="sv-acc sv-towns-acc">
          <details>
            <summary>
              {block.townsLabel || 'Show all towns we cover'}
              <Ico name="chevron" />
            </summary>
            <div className="sv-towns">
              {block.groups.map((g, i) => (
                <div key={g.id || i}>
                  <h4>{g.region}</h4>
                  <Prose data={g.towns} />
                </div>
              ))}
            </div>
          </details>
        </div>
      ) : null}
    </Section>
  )
}
