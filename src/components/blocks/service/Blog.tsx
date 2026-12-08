import Link from 'next/link'
import type { ReactNode } from 'react'

import { CMSLink, type LinkData } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { RichText } from '@/components/RichText'
import { getGlobals, getPayloadClient } from '@/lib/payload'
import { cn, lexicalText, resolveHref, slugify } from '@/lib/utils'
import type { Category, Form, Post } from '@/payload-types'

import { RenderBlocks } from '../RenderBlocks'
import type { BlockOf, Crumb, LayoutBlock } from '../types'
import { Ico } from './icons'
import { Buttons, FormBand, type Links, Photo, Prose } from './Service'

/*
 * Blog index and single post for the "Acorn service page templates" design.
 * Same `.sv` scope and tokens as the service templates (service.css).
 */

type CardPost = Pick<Post, 'id' | 'title' | 'slug' | 'publishedAt' | 'featuredImage' | 'categories'>

/** "18 November 2026" */
export const fmtLong = (d?: string | null) =>
  d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : null

/** A real topic for the kicker. "News" and "Uncategorized" are the import's catch-alls, so they are skipped. */
const topic = (post: Pick<Post, 'categories'>) =>
  (post.categories || []).find((c): c is Category => typeof c === 'object' && !['news', 'uncategorized'].includes(c.slug || ''))?.title || null

const telOf = (phone: string) => `tel:+44${phone.replace(/\D/g, '').replace(/^0/, '')}`

function Crumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="sv-crumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((c, i) => (
          <li key={c.url + i} aria-current={i === items.length - 1 ? 'page' : undefined}>
            {i < items.length - 1 ? <Link href={c.url}>{c.label}</Link> : c.label}
          </li>
        ))}
      </ol>
    </nav>
  )
}

/* ------------------------------------------------------------------ Cards */

export function SvPostCard({ post, headingLevel = 'h3' }: { post: CardPost; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel
  const t = topic(post)
  const date = fmtLong(post.publishedAt)
  return (
    <Link href={`/${post.slug}`} className="sv-card sv-card-link sv-pcard">
      {post.featuredImage ? <Photo resource={post.featuredImage} className="wide" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" /> : <div className="sv-photo wide" />}
      <div className="in">
        {t || date ? (
          <span className="sv-kick">
            {t ? `${t} · ` : null}
            {date ? <span className="date">{date}</span> : null}
          </span>
        ) : null}
        <H>{post.title}</H>
        <span className="sv-more-link">
          Read the article
          <Ico name="arrow" />
        </span>
      </div>
    </Link>
  )
}

function SvFeaturedPost({ post }: { post: CardPost }) {
  const t = topic(post)
  return (
    <Link href={`/${post.slug}`} className="sv-zz sv-featured">
      <div className="sv-zz-media">
        <Photo resource={post.featuredImage} priority />
      </div>
      <div className="sv-zz-text">
        <span className="sv-kick">{['Latest', t, fmtLong(post.publishedAt)].filter(Boolean).join(' · ')}</span>
        <h2>{post.title}</h2>
        <span className="sv-btn sv-btn-fill">Read the article</span>
      </div>
    </Link>
  )
}

/* ------------------------------------------------------------------ Blog index */

export async function SvBlogIndex({ block, page = 1, crumbs = [] }: { block: BlockOf<'postGrid'>; page?: number; crumbs?: Crumb[] }) {
  const payload = await getPayloadClient()
  const { settings } = await getGlobals()
  const base = settings.blog?.indexPath || '/help-and-advice'
  const perPage = block.perPage || 24
  const posts = await payload.find({
    collection: 'posts',
    depth: 1,
    limit: perPage,
    page,
    sort: '-publishedAt',
    where: { _status: { equals: 'published' }, slug: { not_equals: 'x' } },
  })
  const docs = posts.docs as CardPost[]
  const parent = block.parentCrumb && resolveHref(block.parentCrumb as never) ? { label: block.parentCrumb.label || '', url: resolveHref(block.parentCrumb as never)! } : null
  const self = crumbs[crumbs.length - 1] || { label: block.heading || '', url: base }
  const trail = [{ label: 'Home', url: '/' }, ...(parent ? [parent] : []), { ...self, label: block.heading || self.label }]

  // Topic chips only mean something once posts carry two or more real topics.
  const topics = new Map<string, number>()
  docs.forEach((p) => {
    const t = topic(p)
    if (t) topics.set(t, (topics.get(t) || 0) + 1)
  })

  const first = page === 1 ? docs[0] : undefined
  const rest = first ? docs.slice(1) : docs
  const shown = page === 1 ? rest.slice(0, 9) : rest
  const older = page === 1 ? rest.slice(9) : []

  return (
    <>
      <section className={cn('sv sv-sec sv-grey sv-blog-head', first && 'sv-tight-b')} aria-labelledby="h1">
        <div className="sv-wrap">
          <Crumbs items={trail} />
          <h1 id="h1">{block.heading}</h1>
          {block.intro ? <p className="sv-lead sv-blog-intro">{block.intro}</p> : null}
          {topics.size >= 2 ? (
            <div className="sv-chips sv-topic-chips" role="group" aria-label="Filter articles by topic">
              <a className="sv-chip" href="#articles" aria-current="true">
                All articles ({posts.totalDocs})
              </a>
              {[...topics].map(([t, n]) => (
                <a key={t} className="sv-chip" href="#articles">
                  {t} ({n})
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </section>
      {first ? (
        <section className="sv sv-sec sv-grey sv-tight-t" aria-label="Latest article">
          <div className="sv-wrap">
            <SvFeaturedPost post={first} />
          </div>
        </section>
      ) : null}
      <section className="sv sv-sec" aria-labelledby="articles">
        <div className="sv-wrap">
          <h2 className="sr-only" id="articles">
            All articles
          </h2>
          <div className="sv-grid g3">
            {shown.map((p) => (
              <SvPostCard key={p.id} post={p} />
            ))}
          </div>
          {older.length ? (
            <details className="sv-more sv-more-posts">
              <summary>
                <span className="closed">Show {older.length} older articles</span>
                <span className="open">Show fewer articles</span>
                <Ico name="chevron" />
              </summary>
              <div className="sv-grid g3">
                {older.map((p) => (
                  <SvPostCard key={p.id} post={p} />
                ))}
              </div>
            </details>
          ) : null}
          {posts.totalPages > 1 ? (
            <nav className="sv-pager" aria-label="Pagination">
              {Array.from({ length: posts.totalPages }).map((_, i) => (
                <Link key={i} href={i === 0 ? base : `${base}?page=${i + 1}`} aria-current={i + 1 === page ? 'page' : undefined}>
                  {i + 1}
                </Link>
              ))}
            </nav>
          ) : null}
        </div>
      </section>
    </>
  )
}

/* ------------------------------------------------------------------ Post body */

type TocItem = { id: string; label: string }

const h2sOf = (data: unknown): TocItem[] =>
  ((data as { root?: { children?: { type?: string; tag?: string }[] } })?.root?.children || [])
    .filter((n) => n.type === 'heading' && n.tag === 'h2')
    .map((n) => ({ label: lexicalText(n).trim(), id: slugify(lexicalText(n)) }))
    .filter((t) => t.label && t.id)

/** Body blocks that sit in the article column. Anything else is rendered full width after the article. */
const COLUMN = new Set(['textBlock', 'textImage', 'faq', 'imageBlock', 'gallery', 'headingText'])

function ColumnBlock({ block }: { block: LayoutBlock }) {
  switch (block.blockType) {
    case 'textBlock':
      return (
        <>
          <RichText data={block.content} className="sv-prose sv-art-prose" headingIds />
          <Buttons links={block.links as Links} />
        </>
      )
    case 'textImage':
      return (
        <>
          <RichText data={block.content} className="sv-prose sv-art-prose" headingIds />
          <Photo resource={block.image} className="wide sv-art-img" sizes="(min-width: 1024px) 760px, 100vw" />
          <Buttons links={block.links as Links} />
        </>
      )
    case 'headingText':
      return <RichText data={(block as { content?: unknown }).content as never} className="sv-prose sv-art-prose" headingIds />
    case 'faq': {
      const id = block.heading ? slugify(block.heading) : undefined
      return (
        <>
          {block.heading ? <h2 id={id}>{block.heading}</h2> : null}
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
        </>
      )
    }
    case 'imageBlock':
      return <Photo resource={block.image} className="wide sv-art-img" sizes="(min-width: 1024px) 760px, 100vw" />
    case 'gallery':
      return (
        <>
          <Prose data={block.intro} />
          <div className="sv-grid g2">
            {(block.images || []).map((g, i) => (
              <Photo key={g.id || i} resource={g.image} sizes="(min-width: 1024px) 380px, 50vw" />
            ))}
          </div>
        </>
      )
    default:
      return null
  }
}

function tocOf(blocks: LayoutBlock[]): TocItem[] {
  const out: TocItem[] = []
  for (const b of blocks) {
    if (b.blockType === 'textBlock' || b.blockType === 'textImage') out.push(...h2sOf(b.content))
    if (b.blockType === 'headingText') out.push(...h2sOf((b as { content?: unknown }).content))
    if (b.blockType === 'faq' && b.heading) out.push({ label: b.heading, id: slugify(b.heading) })
  }
  return out
}

/* ------------------------------------------------------------------ Single post */

const DEFAULT_CTA = {
  heading: 'Speak to a specialist today',
  text: 'Discover how we can help',
  buttonLabel: 'Book an appointment',
  service: 'General enquiry',
}

/** The short "Book a visit" form (name, phone, postcode), else the post's own form. */
async function bandForm(blocks: LayoutBlock[]): Promise<number | Form | null> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'forms', where: { title: { equals: 'Book a visit (name, phone, postcode)' } }, limit: 1, depth: 0 })
  if (docs[0]) return docs[0]
  const fb = blocks.find((b): b is BlockOf<'formBlock'> => b.blockType === 'formBlock')
  return fb?.form ?? null
}

export async function SvPost({ post }: { post: Post }) {
  const { settings } = await getGlobals()
  const blog = settings.blog
  const blocks = (post.layout || []) as LayoutBlock[]
  const column = blocks.filter((b) => COLUMN.has(b.blockType))
  const after = blocks.filter((b) => !COLUMN.has(b.blockType) && b.blockType !== 'formBlock')
  const toc = tocOf(column)
  const showToc = toc.length >= 3
  const date = fmtLong(post.publishedAt)
  const reading = post.readingTime && !/^0\b/.test(post.readingTime.trim()) ? post.readingTime : null
  const phone = settings.phone || '0161 483 7112'
  const tel: LinkData = { type: 'custom', url: telOf(phone), label: phone }
  const cta = {
    heading: post.cta?.heading || DEFAULT_CTA.heading,
    text: post.cta?.text || DEFAULT_CTA.text,
    buttonLabel: post.cta?.buttonLabel || DEFAULT_CTA.buttonLabel,
    service: post.cta?.service || DEFAULT_CTA.service,
  }
  const related = (post.relatedPosts || []).filter((p): p is Post => typeof p === 'object' && p._status !== 'draft')
  const form = await bandForm(blocks)

  const tocList = (
    <ol>
      {toc.map((t) => (
        <li key={t.id}>
          <a href={`#${t.id}`}>{t.label}</a>
        </li>
      ))}
    </ol>
  )

  return (
    <>
      <section className="sv sv-sec sv-art-hero" aria-labelledby="h1">
        <div className="sv-wrap">
          <Crumbs
            items={[
              { label: 'Home', url: '/' },
              { label: blog?.breadcrumbLabel || 'Help and Guidance', url: blog?.indexPath || '/help-and-advice' },
              { label: post.title, url: `/${post.slug}` },
            ]}
          />
          <div className="sv-art-head">
            <h1 id="h1">{post.title}</h1>
            {post.excerpt ? <p className="sv-art-lead">{post.excerpt}</p> : null}
            {date || reading ? (
              <p className="sv-art-meta">
                {date ? (
                  <span>
                    <Ico name="calendar" />
                    <time dateTime={post.publishedAt || undefined}>{date}</time>
                  </span>
                ) : null}
                {reading ? (
                  <span>
                    <Ico name="clock" />
                    {blog?.readingTimeLabel ? `${blog.readingTimeLabel} ` : null}
                    <b>{reading}</b>
                  </span>
                ) : null}
              </p>
            ) : null}
          </div>
          {post.featuredImage ? (
            <figure className="sv-photo sv-art-photo">
              <Media resource={post.featuredImage} fill priority sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />
            </figure>
          ) : null}
        </div>
      </section>

      <section className="sv sv-sec sv-art-sec">
        <div className="sv-wrap sv-art-grid">
          <article className="sv-art-body">
            {showToc ? (
              <details className="sv-drop sv-toc-m">
                <summary>
                  In this guide <span className="count">{toc.length}</span>
                  <Ico name="chevron" />
                </summary>
                {tocList}
              </details>
            ) : null}
            {column.map((b, i) => (
              <ColumnBlock key={b.id || i} block={b} />
            ))}
          </article>
          <aside className="sv-art-side" aria-label="In this guide">
            {showToc ? (
              <nav className="sv-toc" aria-labelledby="toc-h">
                <h2 id="toc-h">In this guide</h2>
                {tocList}
              </nav>
            ) : null}
            <div className="sv-side-cta">
              <span className="sv-tile">
                <Ico name={post.cta?.heading ? 'flask' : 'calendar'} />
              </span>
              <h2>{cta.heading}</h2>
              <p>{cta.text}</p>
              <a className="sv-btn sv-btn-fill sv-btn-block" href="#book">
                {cta.buttonLabel}
              </a>
              <CMSLink link={tel} button={false} className="sv-btn sv-btn-inv sv-btn-block">
                <Ico name="phone" />
                Call {phone}
              </CMSLink>
            </div>
          </aside>
        </div>
      </section>

      {after.length ? <RenderBlocks blocks={after} excludePostId={post.id} /> : null}

      {related.length ? (
        <section className="sv sv-sec sv-grey" aria-labelledby="related">
          <div className="sv-wrap">
            <div className="sv-sec-head">
              <h2 id="related">{post.relatedHeading || 'Related articles'}</h2>
            </div>
            <div className="sv-grid g3">
              {related.map((p) => (
                <SvPostCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <FormBand
        heading={cta.heading}
        content={<BandText text={cta.text} />}
        phoneLink={tel}
        form={form}
        service={cta.service}
        submitLabel={cta.buttonLabel}
      />
    </>
  )
}

const BandText = ({ text }: { text: string }): ReactNode => (
  <div className="sv-prose">
    <p>{text}</p>
  </div>
)

