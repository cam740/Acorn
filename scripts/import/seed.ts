/**
 * Load scripts/import/data/content.json (produced by scrape.py) into Payload.
 *
 *   npm run import:seed
 *
 * Idempotent: documents are matched on path / slug / title / source URL and
 * updated in place, so it is safe to re-run after re-scraping.
 *
 * SEED_ONLY=globals,redirects  limits the run to some steps
 * (media, forms, testimonials, pages, posts, globals, redirects). Forms that are not
 * re-imported are still looked up so page blocks can link to them.
 * SEED_PAGES=/,/about-us  limits the pages step to those paths, so other pages keep their admin edits.
 */
import crypto from 'crypto'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

import config from '@payload-config'
import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { JSDOM } from 'jsdom'
import { getPayload, type Payload } from 'payload'
import { EnvHttpProxyAgent, setGlobalDispatcher } from 'undici'

// Respect HTTP(S)_PROXY (Node's built-in fetch ignores it)
if (process.env.HTTPS_PROXY || process.env.https_proxy) setGlobalDispatcher(new EnvHttpProxyAgent())

const dirname = path.dirname(fileURLToPath(import.meta.url))
const data = JSON.parse(fs.readFileSync(path.join(dirname, 'data/content.json'), 'utf8'))
const SITE = 'https://www.acornenvironment.com'
// Always spread into a fresh object per operation: Payload mutates req.context (e.g. the
// storage adapter sets skipCloudStorage), and a shared object would leak that between creates.
const ctx = { disableRevalidate: true }

const payload: Payload = await getPayload({ config })
const editorConfig = await editorConfigFactory.default({ config: await config })

const log = (...a: unknown[]) => console.log('[import]', ...a)
const hex = () => crypto.randomBytes(12).toString('hex')

/* ------------------------------------------------------------------ media */

const mediaCache = new Map<string, number | null>()
const failedMedia = new Map<string, string>()
const MIME: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  svg: 'image/svg+xml',
  pdf: 'application/pdf',
  mp4: 'video/mp4',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
}

/** WordPress thumbnails look like name-300x262.png; try the original first. */
const originalOf = (url: string) =>
  url.replace(/-\d+x\d+(\.[a-z0-9]+)$/i, '$1').replace(/-scaled(\.[a-z0-9]+)$/i, '$1')

async function download(url: string): Promise<{ buf: Buffer; type: string } | { error: string }> {
  let error = 'unknown error'
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (site-migration)' } })
      if (res.status === 404 || res.status === 401 || res.status === 403) return { error: `HTTP ${res.status}` }
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const buf = Buffer.from(await res.arrayBuffer())
      return { buf, type: res.headers.get('content-type')?.split(';')[0] || '' }
    } catch (e) {
      // e.g. "CONNECT tunnel failed, response 403" when a host is not allowed by the proxy
      error = (e as Error & { cause?: Error }).cause?.message || (e as Error).message
      await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)))
    }
  }
  return { error }
}

/**
 * Some pages point at uploads that 404 on the live site too (e.g. 2023/10/task.svg),
 * while the same file exists in another month's folder. Index every referenced
 * upload by file name so a missing one can fall back to its twin.
 */
const byBasename = new Map<string, Set<string>>()
const indexUpload = (u: string) => {
  const base = path.basename(originalOf(u)).toLowerCase()
  if (!byBasename.has(base)) byBasename.set(base, new Set())
  byBasename.get(base)!.add(originalOf(u))
}

/**
 * Adobe Illustrator SVGs carry a DOCTYPE with entities and an embedded <foreignObject>
 * of editor data, which Payload rightly rejects as unsafe. Neither is needed to display them.
 */
const sanitizeSvg = (buf: Buffer) =>
  Buffer.from(
    buf
      .toString('utf8')
      .replace(/<!DOCTYPE[^[>]*(\[[\s\S]*?\])?\s*>/i, '')
      .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
      .replace(/<i:pgf[\s\S]*?<\/i:pgf>/gi, '')
      .replace(/\s[a-z]+:[a-z]+="&ns_[a-z_]+;"/gi, '')
      // attributes in Illustrator's namespaces, whose declarations were the entities removed above
      .replace(/\s(i|x|graph|a):[a-z]+="[^"]*"/gi, '')
      .replace(/&ns_[a-z_]+;/gi, ''),
  )

/** Broken on the live site, with an obvious replacement elsewhere in the uploads. */
const MEDIA_ALIASES: Record<string, string> = {
  [`${SITE}/wp-content/uploads/2023/10/Talk-to-an-expert.svg`]: `${SITE}/wp-content/uploads/2022/09/Group-27695.svg`,
}

const inflight = new Map<string, Promise<number | null>>()

async function ensureMedia(rawUrl: string | null | undefined, alt = ''): Promise<number | null> {
  if (!rawUrl) return null
  const url = new URL(rawUrl, SITE).toString().replace(/^http:\/\//, 'https://')
  if (mediaCache.has(url)) return mediaCache.get(url)!
  // Thumbnails and originals of one file resolve to the same upload: never fetch them in parallel
  const key = originalOf(url)
  if (!inflight.has(key)) inflight.set(key, Promise.resolve(null))
  const prev = inflight.get(key)!
  const job = prev.then(() => ensureMediaNow(url, alt))
  inflight.set(key, job.catch(() => null))
  return job
}

async function ensureMediaNow(url: string, alt: string): Promise<number | null> {
  if (mediaCache.has(url)) return mediaCache.get(url)!
  const existing = await payload.find({ collection: 'media', where: { sourceUrl: { equals: url } }, limit: 1, depth: 0 })
  if (existing.docs[0]) {
    mediaCache.set(url, existing.docs[0].id)
    return existing.docs[0].id
  }
  let file: Awaited<ReturnType<typeof download>> | null = null
  let finalUrl = url
  const orig = originalOf(url)
  if (orig !== url) {
    file = await download(orig)
    if ('buf' in file) finalUrl = orig
  }
  if (!file || !('buf' in file)) file = await download(url)
  if (!('buf' in file) && MEDIA_ALIASES[url]) {
    file = await download(MEDIA_ALIASES[url])
    finalUrl = MEDIA_ALIASES[url]
  }
  if (!('buf' in file)) {
    for (const twin of byBasename.get(path.basename(orig).toLowerCase()) || []) {
      if (twin === orig || twin === url) continue
      const alt2 = await download(twin)
      if ('buf' in alt2) {
        log('  media', url, 'is missing on the live site, using', twin)
        file = alt2
        finalUrl = twin
        break
      }
    }
  }
  if (!('buf' in file)) {
    log('  ! media unavailable', url, file.error)
    failedMedia.set(url, file.error)
    mediaCache.set(url, null)
    return null
  }
  const name = decodeURIComponent(path.basename(new URL(finalUrl).pathname))
  const ext = name.split('.').pop()?.toLowerCase() || ''
  const mimetype = MIME[ext] || file.type || 'application/octet-stream'
  const buf = mimetype === 'image/svg+xml' ? sanitizeSvg(file.buf) : file.buf
  try {
    const create = () =>
      payload.create({
        collection: 'media',
        data: { alt: alt || '', sourceUrl: url },
        file: { data: buf, mimetype, name, size: buf.length },
        context: { ...ctx },
      })
    // A file name taken by a parallel upload makes the first attempt fail; Payload renames on retry
    const doc = await create().catch(async () => {
      await new Promise((r) => setTimeout(r, 500))
      return create()
    })
    mediaCache.set(url, doc.id)
    return doc.id
  } catch (e) {
    log('  ! media create failed', url, (e as Error).message)
    failedMedia.set(url, (e as Error).message)
    mediaCache.set(url, null)
    return null
  }
}

/* ------------------------------------------------------------------ rich text */

const isUploadLink = (href: string) =>
  /^(\/|https?:\/\/(www\.)?acornenvironment\.com\/)wp-content\/uploads\//.test(href)

const blankParagraph = () => ({
  type: 'paragraph',
  version: 1,
  format: '',
  indent: 0,
  direction: null,
  textFormat: 0,
  textStyle: '',
  children: [],
})

function convertFragment(html: string) {
  if (!html.trim()) return []
  const state = convertHTMLToLexical({ editorConfig, html, JSDOM })
  return (state.root.children || []) as Record<string, unknown>[]
}

/**
 * HTML -> Lexical. The stock converter handles text, headings, lists and links;
 * images, YouTube iframes and tables are converted here into upload/block/table nodes.
 */
async function htmlToLexical(html: string | null | undefined) {
  if (!html || (!html.replace(/<[^>]+>/g, '').trim() && !/<img|<iframe|<table/.test(html))) return null
  const dom = new JSDOM(`<body>${html}</body>`)
  const body = dom.window.document.body

  // Repoint document links (PDFs etc.) at Payload media
  for (const a of Array.from(body.querySelectorAll('a[href]'))) {
    const href = a.getAttribute('href') || ''
    if (isUploadLink(href) && !/\.(jpe?g|png|webp|gif|svg)$/i.test(href)) {
      const id = await ensureMedia(href)
      if (id) {
        const m = await payload.findByID({ collection: 'media', id, depth: 0 })
        // Local files: keep site-relative; Vercel Blob: keep the absolute CDN URL
        if (m?.url) a.setAttribute('href', m.url.includes('/api/media/file/') ? m.url.replace(/^https?:\/\/[^/]+/, '') : m.url)
      }
    }
  }

  // Hoist images / iframes / tables to top level so they become their own nodes
  for (const el of Array.from(body.querySelectorAll('img, iframe, table'))) {
    let top: Element = el
    while (top.parentElement && top.parentElement !== body) top = top.parentElement
    if (top !== el) top.after(el)
  }

  const out: Record<string, unknown>[] = []
  let buffer = ''
  const flush = () => {
    out.push(...convertFragment(buffer))
    buffer = ''
  }

  for (const node of Array.from(body.childNodes)) {
    if (node.nodeType === 3) {
      if (node.textContent?.trim()) buffer += `<p>${node.textContent}</p>`
      continue
    }
    if (node.nodeType !== 1) continue
    const el = node as Element
    const tag = el.tagName.toLowerCase()
    if (tag === 'img') {
      flush()
      const id = await ensureMedia(el.getAttribute('src'), el.getAttribute('alt') || '')
      if (id) out.push({ type: 'upload', version: 3, format: '', id: hex(), fields: null, relationTo: 'media', value: id })
    } else if (tag === 'iframe') {
      flush()
      const src = el.getAttribute('src') || ''
      if (/youtube|youtu\.be/.test(src)) {
        out.push({ type: 'block', version: 2, format: '', fields: { id: hex(), blockName: '', blockType: 'youtube', url: src } })
      }
    } else if (tag === 'table') {
      flush()
      const rows = Array.from(el.querySelectorAll('tr'))
      out.push({
        type: 'table',
        version: 1,
        format: '',
        indent: 0,
        direction: null,
        children: rows.map((tr) => ({
          type: 'tablerow',
          version: 1,
          format: '',
          indent: 0,
          direction: null,
          children: Array.from(tr.children).map((cell) => {
            const inner = cell.innerHTML.trim()
            const kids = convertFragment(/^<(p|h\d|ul|ol)/i.test(inner) ? inner : `<p>${inner}</p>`)
            return {
              type: 'tablecell',
              version: 1,
              format: '',
              indent: 0,
              direction: null,
              headerState: cell.tagName.toLowerCase() === 'th' ? 1 : 0,
              colSpan: Number(cell.getAttribute('colspan') || 1),
              rowSpan: Number(cell.getAttribute('rowspan') || 1),
              backgroundColor: null,
              children: kids.length ? kids : [blankParagraph()],
            }
          }),
        })),
      })
    } else {
      buffer += el.outerHTML
    }
  }
  flush()
  if (!out.length) return null
  return { root: { type: 'root', version: 1, format: '', indent: 0, direction: null, children: out } }
}

const textState = (msg: string) => ({
  root: {
    type: 'root',
    version: 1,
    format: '',
    indent: 0,
    direction: null,
    children: [
      {
        ...blankParagraph(),
        children: [{ type: 'text', version: 1, text: msg, format: 0, detail: 0, mode: 'normal', style: '' }],
      },
    ],
  },
})

/* ------------------------------------------------------------------ generic upsert */

async function upsert(collection: string, where: Record<string, unknown>, docData: Record<string, unknown>, draft = false) {
  const found = await payload.find({
    collection: collection as never,
    where: where as never,
    limit: 1,
    depth: 0,
    draft: true,
  })
  const args = {
    collection: collection as never,
    data: docData as never,
    context: { ...ctx },
    ...(draft ? { draft: false } : {}),
  }
  if (found.docs[0]) return payload.update({ ...args, id: (found.docs[0] as { id: number }).id })
  return payload.create(args)
}

/* ------------------------------------------------------------------ forms */

// Gravity Forms sent visitors to these thank-you pages after submitting.
const FORM_REDIRECTS: Record<string, string> = { gf1: '/appointment-thank-you', gf3: '/thank-you' }

const formIds: Record<string, number> = {}
async function seedForms() {
  for (const [key, f] of Object.entries(data.forms as Record<string, { title: string; submitButtonLabel: string; fields: Record<string, unknown>[] }>)) {
    const fields = f.fields.map((fld) => {
      const out: Record<string, unknown> = { ...fld }
      for (const k of Object.keys(out)) if (out[k] === null) delete out[k]
      return out
    })
    if (!want('forms')) {
      // Only look the form up so page blocks can point at it; leave admin edits alone.
      const { docs } = await payload.find({ collection: 'forms', where: { title: { equals: f.title } }, limit: 1, depth: 0 })
      if (docs[0]) {
        formIds[key] = docs[0].id as number
        continue
      }
      // A form added to content.json since the last full import: create it.
    }
    const redirect = FORM_REDIRECTS[key]
    const doc = await upsert(
      'forms',
      { title: { equals: f.title } },
      {
        title: f.title,
        submitButtonLabel: f.submitButtonLabel,
        fields,
        confirmationType: redirect ? 'redirect' : 'message',
        redirect: redirect ? { url: redirect } : undefined,
        confirmationMessage: textState('Thank you for getting in touch. A member of our team will be in touch shortly.'),
      },
    )
    formIds[key] = (doc as { id: number }).id
  }
  log('forms', Object.keys(formIds).length)
}

/* ------------------------------------------------------------------ resolve placeholders */

async function resolve(value: unknown): Promise<unknown> {
  if (Array.isArray(value)) {
    const out = []
    for (const v of value) {
      const r = await resolve(v)
      if (r !== undefined && r !== null) out.push(r)
    }
    return out
  }
  if (!value || typeof value !== 'object') return value
  const obj = value as Record<string, unknown>
  if ('$media' in obj) return ensureMedia(obj.$media as string, (obj.alt as string) || '')
  if ('$form' in obj) return formIds[obj.$form as string] ?? null
  const out: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(obj)) {
    if (k.endsWith('_html')) {
      const state = await htmlToLexical(v as string)
      if (state) out[k.slice(0, -5)] = state
    } else {
      const r = await resolve(v)
      if (r !== null && r !== undefined) out[k] = r // null groups crash Payload's validation
    }
  }
  // Drop rows whose required image could not be imported
  if (obj.blockType === 'logos' && Array.isArray(out.logos)) out.logos = (out.logos as { image?: unknown }[]).filter((l) => l.image)
  if (obj.blockType === 'gallery' && Array.isArray(out.images)) out.images = (out.images as { image?: unknown }[]).filter((l) => l.image)
  // Required relationships / uploads: drop the block if they are missing
  if (obj.blockType === 'formBlock' && !out.form) return null
  if (obj.blockType === 'imageBlock' && !out.image) return null
  return out
}

const metaOf = async (m: { title?: string; description?: string; image?: unknown; noIndex?: boolean } | null | undefined) =>
  m
    ? {
        title: m.title || undefined,
        description: m.description || undefined,
        image: (await resolve(m.image)) || undefined,
        noIndex: Boolean(m.noIndex),
      }
    : undefined

/* ------------------------------------------------------------------ main */

async function preloadMedia() {
  // Download every referenced image up front, a few at a time.
  const urls = new Map<string, string>()
  const walk = (v: unknown) => {
    if (Array.isArray(v)) return v.forEach(walk)
    if (!v || typeof v !== 'object') return
    const o = v as Record<string, unknown>
    if (typeof o.$media === 'string') urls.set(o.$media, (o.alt as string) || '')
    for (const [k, x] of Object.entries(o)) {
      if (k.endsWith('_html') && typeof x === 'string') {
        for (const m of x.matchAll(/<img[^>]*src="([^"]+)"[^>]*?(?:alt="([^"]*)")?/g)) urls.set(m[1], m[2] || '')
      } else walk(x)
    }
  }
  walk(data)
  for (const u of urls.keys()) indexUpload(new URL(u, SITE).toString())
  const list = [...urls.entries()]
  log(`media: ${list.length} referenced`)
  const queue = [...list]
  let done = 0
  await Promise.all(
    Array.from({ length: 6 }).map(async () => {
      while (queue.length) {
        const [u, alt] = queue.shift()!
        await ensureMedia(u, alt)
        if (++done % 50 === 0) log(`  media ${done}/${list.length}`)
      }
    }),
  )
}

const ONLY = process.env.SEED_ONLY?.split(',').map((x) => x.trim())
const want = (step: string) => !ONLY || ONLY.includes(step)

async function ensureAdmin() {
  const email = process.env.SEED_ADMIN_EMAIL
  const password = process.env.SEED_ADMIN_PASSWORD
  if (!email || !password) return
  const { totalDocs } = await payload.count({ collection: 'users' })
  if (totalDocs) return log('admin: users already exist, skipping')
  await payload.create({ collection: 'users', data: { email, password, name: 'Admin' } })
  log('admin user created:', email)
}

async function main() {
  await ensureAdmin()
  if (want('media')) await preloadMedia()
  await seedForms()

  if (want('testimonials')) {
    let order = 0
    for (const t of data.testimonials) {
      await upsert(
        'testimonials',
        { name: { equals: t.name }, content: { equals: t.content } },
        { name: t.name, content: t.content, rating: t.rating, sortOrder: order++ },
      )
    }
    log('testimonials', data.testimonials.length)
  }

  const catIds: Record<string, number> = {}
  for (const post of want('posts') ? data.posts : [])
    for (const c of post.categories) {
      if (catIds[c.slug]) continue
      const doc = await upsert('categories', { slug: { equals: c.slug } }, { title: c.title, slug: c.slug })
      catIds[c.slug] = (doc as { id: number }).id
    }

  // Pages: parents before children
  const onlyPaths = process.env.SEED_PAGES?.split(',').map((x) => x.trim())
  const pages = [...data.pages]
    .filter((pg: { path: string }) => !onlyPaths || onlyPaths.includes(pg.path))
    .sort((a, b) => a.path.split('/').length - b.path.split('/').length)
  const pageIds: Record<string, number> = {}
  const parentId = async (parentPath: string) => {
    if (!pageIds[parentPath]) {
      const { docs } = await payload.find({ collection: 'pages', where: { path: { equals: parentPath } }, limit: 1, depth: 0 })
      if (docs[0]) pageIds[parentPath] = docs[0].id as number
    }
    return pageIds[parentPath] ?? null
  }
  for (const pg of want('pages') ? pages : []) {
    try {
      const docData = {
        title: pg.title,
        slug: pg.slug,
        parent: pg.parentPath ? await parentId(pg.parentPath) : null,
        layout: await resolve(pg.layout),
        meta: await metaOf(pg.meta),
        _status: 'published',
      }
      const doc = await upsert('pages', { path: { equals: pg.path } }, docData, true)
      pageIds[pg.path] = (doc as { id: number }).id
      log('page', pg.path)
    } catch (e) {
      log('  ! page failed', pg.path, (e as Error).message)
    }
  }

  for (const post of want('posts') ? data.posts : []) {
    try {
      await upsert(
        'posts',
        { slug: { equals: post.slug } },
        {
          title: post.title,
          slug: post.slug,
          publishedAt: post.publishedAt,
          excerpt: post.excerpt,
          readingTime: post.readingTime || undefined,
          featuredImage: (await resolve(post.featuredImage)) || (await resolve(post.meta?.image)) || null,
          layout: await resolve(post.layout),
          categories: post.categories.map((c: { slug: string }) => catIds[c.slug]).filter(Boolean),
          meta: await metaOf(post.meta),
          relatedHeading: post.relatedHeading || null,
          cta: post.cta || {},
          _status: post._status || 'published',
        },
        true,
      )
      log('post', post.slug)
    } catch (e) {
      log('  ! post failed', post.slug, (e as Error).message)
    }
  }
  // Related posts point at other posts, so they are set once every post exists.
  for (const post of want('posts') ? data.posts : []) {
    const related = (post.relatedPosts || []) as { $post: string }[]
    const { docs } = await payload.find({ collection: 'posts', where: { slug: { equals: post.slug } }, limit: 1, depth: 0, draft: true })
    if (!docs[0]) continue
    const ids: number[] = []
    for (const r of related) {
      const hit = await payload.find({ collection: 'posts', where: { slug: { equals: r.$post } }, limit: 1, depth: 0 })
      if (hit.docs[0]) ids.push(hit.docs[0].id as number)
      else log('  ! related post missing', r.$post)
    }
    const current = ((docs[0].relatedPosts || []) as (number | { id: number })[]).map((x) => (typeof x === 'object' ? x.id : x))
    if (JSON.stringify(current) === JSON.stringify(ids)) continue
    await payload.update({ collection: 'posts', id: docs[0].id, data: { relatedPosts: ids } as never, context: { ...ctx } })
    log('related', post.slug, ids.length)
  }
  if (want('posts')) {
    // The blog templates call the index "Help and Guidance". Only replace the old default, never an admin's own wording.
    const settings = await payload.findGlobal({ slug: 'settings', depth: 0 })
    const blog = (settings as { blog?: Record<string, unknown> }).blog || {}
    if (!blog.breadcrumbLabel || blog.breadcrumbLabel === 'Help & Advice') {
      await payload.updateGlobal({ slug: 'settings', data: { blog: { ...blog, breadcrumbLabel: 'Help and Guidance' } } as never, context: { ...ctx } })
      log('settings', 'blog label')
    }
  }

  if (want('globals')) {
    await payload.updateGlobal({ slug: 'header', data: (await resolve(data.header)) as never, context: { ...ctx } })
    await payload.updateGlobal({ slug: 'footer', data: (await resolve(data.footer)) as never, context: { ...ctx } })
    await payload.updateGlobal({
      slug: 'settings',
      data: (await resolve({
        ...data.settings,
        defaultMetaImage: data.pages.find((p: { path: string }) => p.path === '/')?.meta?.image,
      })) as never,
      context: { ...ctx },
    })
    log('globals done')
  }

  if (want('redirects')) {
    for (const [from, to] of data.redirects as [string, string][]) {
      await upsert('redirects', { from: { equals: from } }, { from, to: { type: 'custom', url: to } })
    }
    log('redirects', data.redirects.length)
  }

  if (failedMedia.size) {
    const hosts = new Map<string, number>()
    for (const u of failedMedia.keys()) hosts.set(new URL(u).host, (hosts.get(new URL(u).host) || 0) + 1)
    log(`media that could not be imported: ${failedMedia.size}`, Object.fromEntries(hosts))
  }
}

await main()
log('finished')
process.exit(0)
