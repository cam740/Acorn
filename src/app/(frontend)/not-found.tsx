import Link from 'next/link'

import { getGlobals } from '@/lib/payload'

export default async function NotFound() {
  const { settings } = await getGlobals()
  const nf = settings.notFound
  return (
    <section className="section py-24">
      <div className="container text-center">
        <p className="mb-2 font-bold text-primary md:text-xl">404</p>
        <h1 className="text-tertiary">{nf?.heading || 'Sorry, we couldn’t find that page'}</h1>
        {nf?.text ? <p>{nf.text}</p> : null}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="button button--primary">
            {nf?.buttonLabel || 'Back to home'}
          </Link>
        </div>
      </div>
    </section>
  )
}
