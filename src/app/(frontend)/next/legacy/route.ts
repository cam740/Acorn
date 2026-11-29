import config from '@payload-config'
import { getPayload } from 'payload'

import { localiseUrl, resolveHref } from '@/lib/utils'

/** Resolves old WordPress query-string URLs (see src/proxy.ts) via the Redirects collection. */
export async function GET(req: Request) {
  // After the proxy's rewrite, req.url is still the visitor's URL (/?p=123)
  const sp = new URL(req.url).searchParams
  const from = sp.has('p') ? `/?p=${sp.get('p')}` : sp.has('page_id') ? `/?page_id=${sp.get('page_id')}` : ''
  const payload = await getPayload({ config })
  const { docs } = await payload.find({ collection: 'redirects', where: { from: { equals: from } }, limit: 1, depth: 1 })
  const to = docs[0] ? resolveHref(docs[0].to as Parameters<typeof resolveHref>[0]) : null
  const target = to ? localiseUrl(to) : '/'
  return new Response(null, { status: to ? 301 : 302, headers: { Location: target } })
}
