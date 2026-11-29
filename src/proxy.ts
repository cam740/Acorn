import { type NextRequest, NextResponse } from 'next/server'

/**
 * Old WordPress short links (/?p=123, /?page_id=123) all hit the homepage route.
 * Hand them to /next/legacy, which looks them up in the Redirects collection.
 */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone()
  url.pathname = '/next/legacy'
  return NextResponse.rewrite(url)
}

export const config = {
  matcher: [
    { source: '/', has: [{ type: 'query', key: 'p' }] },
    { source: '/', has: [{ type: 'query', key: 'page_id' }] },
  ],
}
