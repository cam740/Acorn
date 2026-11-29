import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import { Breadcrumbs } from '@/components/blocks/Heroes'
import { getGlobals } from '@/lib/payload'
import type { Post } from '@/payload-types'

import { Calendar, Clock } from './Icons'
import { ReadingProgress } from './ReadingProgress'

/** Post template: green header with breadcrumbs, date and reading time, then the post's sections. */
export async function PostView({ post }: { post: Post }) {
  const { settings } = await getGlobals()
  const blog = settings.blog
  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    : null
  return (
    <>
      <ReadingProgress />
      <section className="relative flex overflow-hidden bg-primary pb-[100px] pt-[50px] text-white lg:py-[160px]">
        <div className="container relative z-30">
          <div className="lg:w-2/3">
            <Breadcrumbs
              crumbs={[
                { label: blog?.breadcrumbLabel || 'Help & Advice', url: blog?.indexPath || '/help-and-advice' },
                { label: post.title, url: `/${post.slug}` },
              ]}
            />
            <h1 className="text-4xl tracking-tight text-white lg:text-6xl">{post.title}</h1>
            {date ? (
              <p className="mb-4 flex items-center gap-2 font-semibold">
                <Calendar className="h-5 w-5" />
                <span>{date}</span>
              </p>
            ) : null}
            {post.readingTime ? (
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                <p className="mb-0">
                  {blog?.readingTimeLabel} <span className="font-bold">{post.readingTime}</span>
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </section>
      <div className="pt-0">
        <RenderBlocks blocks={post.layout} excludePostId={post.id} />
      </div>
    </>
  )
}
