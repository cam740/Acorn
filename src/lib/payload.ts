import 'server-only'

import config from '@payload-config'
import { draftMode } from 'next/headers'
import { getPayload } from 'payload'
import { cache } from 'react'

export const getPayloadClient = () => getPayload({ config })

export const isDraft = async () => {
  try {
    return (await draftMode()).isEnabled
  } catch {
    return false
  }
}

export const getGlobals = cache(async () => {
  const payload = await getPayloadClient()
  const [header, footer, settings] = await Promise.all([
    payload.findGlobal({ slug: 'header', depth: 1 }),
    payload.findGlobal({ slug: 'footer', depth: 1 }),
    payload.findGlobal({ slug: 'settings', depth: 1 }),
  ])
  return { header, footer, settings }
})

export const getPageByPath = cache(async (path: string) => {
  const payload = await getPayloadClient()
  const draft = await isDraft()
  const res = await payload.find({
    collection: 'pages',
    where: { path: { equals: path } },
    depth: 2,
    limit: 1,
    draft,
    overrideAccess: draft,
  })
  return res.docs[0] ?? null
})

export const getPostBySlug = cache(async (slug: string) => {
  const payload = await getPayloadClient()
  const draft = await isDraft()
  const res = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug } },
    depth: 2,
    limit: 1,
    draft,
    overrideAccess: draft,
  })
  return res.docs[0] ?? null
})

/** Latest published posts for cards and carousels. */
export const getLatestPosts = cache(async (limit = 8, page = 1) => {
  const payload = await getPayloadClient()
  return payload.find({
    collection: 'posts',
    depth: 1,
    limit,
    page,
    sort: '-publishedAt',
    where: { _status: { equals: 'published' } },
    select: { title: true, slug: true, publishedAt: true, featuredImage: true, categories: true },
  })
})

export const getTestimonials = cache(async () => {
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'testimonials', limit: 100, depth: 0, sort: 'sortOrder' })
  return res.docs
})

export const getForm = cache(async (id: number | string) => {
  const payload = await getPayloadClient()
  try {
    return await payload.findByID({ collection: 'forms', id, depth: 0 })
  } catch {
    return null
  }
})
