import { SvPost } from '@/components/blocks/service/Blog'
import type { Post } from '@/payload-types'

import { ReadingProgress } from './ReadingProgress'

/** Post template: article hero, body with a contents sidebar, related guides and the booking band. */
export function PostView({ post }: { post: Post }) {
  return (
    <>
      <ReadingProgress />
      <SvPost post={post} />
    </>
  )
}
