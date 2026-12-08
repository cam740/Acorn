import Link from 'next/link'

import { Carousel } from '@/components/Carousel'
import { CMSLink } from '@/components/CMSLink'
import { FormRenderer } from '@/components/Form/FormRenderer'
import { Check, Phone, Star } from '@/components/Icons'
import { Media } from '@/components/Media'
import { RichText } from '@/components/RichText'
import { getForm, getGlobals, getLatestPosts, getPayloadClient, getTestimonials } from '@/lib/payload'
import { cn, formatDate, resolveHref } from '@/lib/utils'
import type { Category, Form, Post, Testimonial } from '@/payload-types'

import { AreasList } from './AreasList'
import type { BlockOf } from './types'

/* ------------------------------------------------------------------ Forms */

async function resolveForm(f: number | Form | null | undefined) {
  if (!f) return null
  if (typeof f === 'object' && f.fields) return f
  return getForm(typeof f === 'object' ? f.id : f)
}

export async function FormBlock({ block }: { block: BlockOf<'formBlock'> }) {
  const anchor = block.anchor || undefined
  const form = await resolveForm(block.form)
  const phone =
    block.phoneLink && resolveHref(block.phoneLink) ? (
      <CMSLink link={block.phoneLink} button={false} className="phone-button mx-auto lg:mx-0">
        <Phone className="h-7 w-7 shrink-0 text-white" />
        <span>{block.phoneLink.label}</span>
      </CMSLink>
    ) : null

  if (block.style === 'horizontal') {
    return (
      <section id={anchor} className="section bg-puke py-6 lg:py-8">
        <div className="container">
          <div className="flex justify-between">
            <div className="w-full text-center lg:w-auto lg:text-left [&_h2]:text-primary [&_h3]:text-primary [&_h3]:lg:mb-2">
              <RichText data={block.content} />
            </div>
            {block.phoneLink && resolveHref(block.phoneLink) ? (
              <div className="hidden lg:block">
                <div className="rounded-b-lg bg-tertiary px-10 py-4 text-center lg:-mt-8">
                  {block.sideLabel ? <p className="mb-0 leading-none text-white">{block.sideLabel}</p> : null}
                  <CMSLink link={block.phoneLink} button={false} className="text-xl font-semibold text-secondary" />
                </div>
              </div>
            ) : null}
          </div>
          {form ? <FormRenderer form={form} layout="inline" className="mt-2" /> : null}
        </div>
      </section>
    )
  }

  const dark = block.style !== 'light'
  return (
    <section id={anchor} className={cn('py-10 lg:py-20', dark ? 'bg-tertiary' : 'bg-white')}>
      <div className="container items-center lg:flex">
        <div className="lg:w-[60%] lg:pr-8">
          <div className="mb-6">
            <RichText
              data={block.content}
              className={cn('text-center text-xl lg:text-left', dark ? 'ticks on-dark text-white [&_a]:!text-white [&_ul]:text-left' : 'ticks tertiary-headers')}
            />
          </div>
          {phone}
        </div>
        <div className={cn('mt-10 lg:mt-0 lg:w-[40%]', dark && 'text-white')}>
          {form ? <FormRenderer form={form} tone={dark ? 'dark' : 'light'} /> : null}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ Reviews */

function ReviewCard({ t }: { t: Testimonial }) {
  return (
    <div className="relative flex h-full pt-8">
      <blockquote className="quote-bubble mb-[70px] block w-full px-10 pb-24 pt-16 lg:px-16 lg:pb-24 lg:pt-14">
        <div className="absolute -top-8 left-8">
          <div className="relative flex h-[60px] w-[60px] items-center justify-center rounded-full bg-primary text-white">
            <p className="m-0 text-2xl font-bold">{t.name.charAt(0)}</p>
            <span className="absolute -bottom-1 -right-1 grid h-5 w-5 place-items-center rounded-full border-2 border-puke bg-secondary">
              <Check className="h-2.5 w-2.5 text-white" />
            </span>
          </div>
        </div>
        <p className="mb-6 text-xl leading-normal">&quot;{t.content}&quot;</p>
        <p className="mb-2 font-semibold text-primary">{t.name}</p>
        <div className="flex gap-1 text-secondary">
          {Array.from({ length: t.rating || 5 }).map((_, i) => (
            <Star key={i} className="h-5 w-5" />
          ))}
        </div>
        {/* speech-bubble tail */}
        <span className="absolute -bottom-[2px] left-[-2px] h-5 w-[calc(100%-134px)] rounded-bl-2xl border-b-2 border-l-2 border-tertiary" />
        <svg viewBox="0 0 80 66" className="absolute right-16 top-full h-[66px] w-[80px] -translate-y-[2px]" fill="none" stroke="#3C4E69" strokeWidth="2" aria-hidden>
          <path d="M1 0v40c0 14 10 24 24 24h6V48h-4c-6 0-10-4-10-10V0M45 0v40c0 14 10 24 24 24h6V48h-4c-6 0-10-4-10-10V0" />
        </svg>
        <span className="absolute -bottom-[2px] right-[-2px] h-5 w-[66px] rounded-br-2xl border-b-2 border-r-2 border-tertiary" />
      </blockquote>
    </div>
  )
}

export async function Reviews({ block }: { block: BlockOf<'reviews'> }) {
  const chosen = (block.testimonials || []).filter((t): t is Testimonial => typeof t === 'object')
  const list = chosen.length ? chosen : await getTestimonials()
  if (!list.length) return null
  return (
    <section className="section relative overflow-hidden pb-12 pt-16 lg:pb-20 lg:pt-28">
      {block.backgroundImage ? (
        <Media resource={block.backgroundImage} fill sizes="100vw" className="absolute inset-0 h-full w-full object-cover opacity-40" />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-puke to-puke" />
      <div className="container relative z-30 items-center lg:flex lg:justify-between">
        <div className="tertiary-headers text-center lg:w-1/2 lg:text-left">{block.heading ? <h2>{block.heading}</h2> : null}</div>
        <div className="flex lg:w-1/2 lg:justify-end">
          {block.logo ? <Media resource={block.logo} className="mx-auto mb-6 h-10 w-auto lg:mx-0" /> : null}
        </div>
      </div>
      <div className="container relative z-30 mt-8">
        <Carousel preset="reviews">
          {list.map((t) => (
            <ReviewCard key={t.id} t={t} />
          ))}
        </Carousel>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ Posts */

type CardPost = Pick<Post, 'id' | 'title' | 'slug' | 'publishedAt' | 'featuredImage' | 'categories'>

export async function PostCard({ post }: { post: CardPost }) {
  const { settings } = await getGlobals()
  const cat = (post.categories || []).find((c): c is Category => typeof c === 'object')
  const badge = cat && cat.slug !== 'uncategorized' ? cat.title : settings.blog?.categoryBadge
  return (
    <article className="relative h-full bg-gray-100">
      <Link href={`/${post.slug}`} aria-label={`Read more: ${post.title}`} className="group block h-full">
        {badge ? <span className="absolute left-0 top-0 z-30 block bg-secondary px-2 py-2 text-sm font-bold leading-none text-white">{badge}</span> : null}
        <div className="relative h-[250px] overflow-hidden lg:h-[300px]">
          {post.featuredImage ? (
            <Media resource={post.featuredImage} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          ) : null}
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-primary/0 transition-all duration-700 group-hover:bg-primary/70">
            <span className="font-semibold text-white opacity-0 transition-opacity duration-700 group-hover:opacity-100">{settings.blog?.readMore}</span>
          </div>
        </div>
        <div className="p-6 pb-6 pt-4 xl:p-8 xl:pt-3">
          <p className="m-0 mb-2 font-bold text-tertiary">{formatDate(post.publishedAt)}</p>
          <h3 className="mb-4 min-h-[70px] text-2xl font-bold leading-normal tracking-tight text-primary">{post.title}</h3>
        </div>
      </Link>
    </article>
  )
}

export async function LatestPosts({ block, excludeId }: { block: BlockOf<'latestPosts'>; excludeId?: number }) {
  const res = await getLatestPosts((block.limit || 8) + 1)
  const posts = res.docs.filter((p) => p.id !== excludeId).slice(0, block.limit || 8)
  if (!posts.length) return null
  return (
    <section className="section relative overflow-hidden">
      <div className="container">
        {block.heading ? (
          <div className="tertiary-headers mb-6 xl:mb-10">
            <h2>{block.heading}</h2>
          </div>
        ) : null}
        <Carousel preset="posts" arrows>
          {posts.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </Carousel>
      </div>
    </section>
  )
}

export async function PostGrid({ block, page = 1 }: { block: BlockOf<'postGrid'>; page?: number }) {
  const payload = await getPayloadClient()
  const { settings } = await getGlobals()
  const base = settings.blog?.indexPath || '/help-and-advice'
  const posts = await payload.find({
    collection: 'posts',
    depth: 1,
    limit: block.perPage || 12,
    page,
    sort: '-publishedAt',
    where: { _status: { equals: 'published' } },
  })
  return (
    <>
      <div className="bg-primary py-28">
        <h1 className="container mb-0 text-center text-white">{block.heading}</h1>
      </div>
      <div className="container py-12">
        <div className="grid gap-4 lg:grid-cols-3">
          {posts.docs.map((p) => (
            <article key={p.id}>
              <Link href={`/${p.slug}`} className="group block">
                <div className="relative h-[250px] overflow-hidden lg:h-[300px]">
                  {p.featuredImage ? (
                    <Media resource={p.featuredImage} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  ) : (
                    <div className="h-full w-full bg-gray-100" />
                  )}
                </div>
                <div className="mb-4 px-4">
                  <h3 className="mt-8 text-xl text-black group-hover:text-primary">{p.title}</h3>
                  <small className="font-semibold">{formatDate(p.publishedAt)}</small>
                </div>
              </Link>
            </article>
          ))}
        </div>
        {posts.totalPages > 1 ? (
          <nav className="mt-12 flex justify-center gap-2" aria-label="Pagination">
            {Array.from({ length: posts.totalPages }).map((_, i) => (
              <Link
                key={i}
                href={i === 0 ? base : `${base}?page=${i + 1}`}
                aria-current={i + 1 === page ? 'page' : undefined}
                className={cn(
                  'grid h-10 w-10 place-items-center rounded-full border font-bold',
                  i + 1 === page ? 'border-primary bg-primary text-white' : 'border-gray-300 text-black hover:border-primary',
                )}
              >
                {i + 1}
              </Link>
            ))}
          </nav>
        ) : null}
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ Areas */

export function Areas({ block }: { block: BlockOf<'areas'> }) {
  return (
    <section className="section">
      <div className="container-md text-center">
        {block.heading ? <h2 className="text-tertiary">{block.heading}</h2> : null}
        {block.intro ? <p className="font-semibold">{block.intro}</p> : null}
      </div>
      <AreasList
        items={(block.items || []).map((a) => ({ name: a.name, url: a.url }))}
        filterLabel={block.filterLabel}
        filterUrl={block.filterUrl}
        placeholder={block.placeholder}
        loadMoreLabel={block.loadMoreLabel}
      />
    </section>
  )
}

