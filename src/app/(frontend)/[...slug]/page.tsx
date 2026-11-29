import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'

import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import { PostView } from '@/components/PostView'
import { buildMetadata } from '@/lib/metadata'
import { getGlobals, getPageByPath, getPayloadClient, getPostBySlug } from '@/lib/payload'
import { localiseUrl, resolveHref } from '@/lib/utils'

export const revalidate = 3600
export const dynamicParams = true

type Args = { params: Promise<{ slug: string[] }>; searchParams: Promise<{ page?: string }> }

const toPath = (slug: string[]) => `/${slug.map(decodeURIComponent).join('/')}`.replace(/\/+$/, '')

export async function generateStaticParams() {
  try {
    const payload = await getPayloadClient()
    const published = { _status: { equals: 'published' } } as const
    const [pages, posts] = await Promise.all([
      payload.find({ collection: 'pages', limit: 1000, depth: 0, select: { path: true }, where: published }),
      payload.find({ collection: 'posts', limit: 1000, depth: 0, select: { slug: true }, where: published }),
    ])
    return [
      ...pages.docs.filter((d) => d.path && d.path !== '/').map((d) => ({ slug: d.path!.split('/').filter(Boolean) })),
      ...posts.docs.filter((d) => d.slug).map((d) => ({ slug: [d.slug!] })),
    ]
  } catch {
    return [] // DB not reachable at build time: render on demand
  }
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const path = toPath(slug)
  const { settings } = await getGlobals()
  const suffix = settings.titleSuffix || undefined
  const page = await getPageByPath(path)
  if (page) return buildMetadata(page.meta, page.title, path, undefined, suffix)
  if (slug.length === 1) {
    const post = await getPostBySlug(slug[0])
    if (post) return buildMetadata(post.meta, post.title, path, post.featuredImage, suffix)
  }
  return { title: `Page not found${settings.titleSuffix || ''}` }
}

async function findRedirect(path: string) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'redirects',
    where: { or: [{ from: { equals: path } }, { from: { equals: `${path}/` } }] },
    limit: 1,
    depth: 1,
  })
  const r = docs[0]
  if (!r) return null
  return resolveHref(r.to as Parameters<typeof resolveHref>[0])
}

export default async function Page({ params, searchParams }: Args) {
  const { slug } = await params
  const path = toPath(slug)

  const page = await getPageByPath(path)
  if (page) {
    const crumbs = (page.breadcrumbs || [])
      .filter((b) => b.url && b.label)
      .map((b) => ({ label: b.label!, url: b.url! }))
    // Only the blog index paginates; reading searchParams elsewhere would make every page dynamic
    const paginated = (page.layout || []).some((b) => b.blockType === 'postGrid')
    const pageNo = paginated ? Math.max(1, Number((await searchParams).page) || 1) : 1
    return <RenderBlocks blocks={page.layout} crumbs={crumbs} page={pageNo} />
  }

  if (slug.length === 1) {
    const post = await getPostBySlug(slug[0])
    if (post) return <PostView post={post} />
  }

  const to = await findRedirect(path)
  if (to) permanentRedirect(localiseUrl(to))
  notFound()
}
