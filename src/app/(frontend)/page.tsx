import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import { buildMetadata } from '@/lib/metadata'
import { getGlobals, getPageByPath } from '@/lib/payload'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const [page, { settings }] = await Promise.all([getPageByPath('/'), getGlobals()])
  return buildMetadata(page?.meta, page?.title || 'Home', '/', undefined, settings.titleSuffix || undefined)
}

export default async function HomePage() {
  const page = await getPageByPath('/')
  if (!page) notFound()
  return <RenderBlocks blocks={page.layout} />
}
