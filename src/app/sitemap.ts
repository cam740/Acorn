import type { MetadataRoute } from 'next'

import { getPayloadClient } from '@/lib/payload'
import { getServerURL } from '@/lib/serverURL'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getServerURL()
  try {
    const payload = await getPayloadClient()
    const where = { _status: { equals: 'published' }, 'meta.noIndex': { not_equals: true } } as const
    const [pages, posts] = await Promise.all([
      payload.find({ collection: 'pages', limit: 2000, depth: 0, select: { path: true, updatedAt: true }, where }),
      payload.find({ collection: 'posts', limit: 2000, depth: 0, select: { slug: true, updatedAt: true }, where }),
    ])
    return [
      ...pages.docs.map((p) => ({ url: `${base}${p.path === '/' ? '' : p.path}`, lastModified: p.updatedAt })),
      ...posts.docs.map((p) => ({ url: `${base}/${p.slug}`, lastModified: p.updatedAt })),
    ]
  } catch {
    return [{ url: base }]
  }
}
