import type { Metadata } from 'next'
import Link from 'next/link'
import { draftMode } from 'next/headers'

import { CallButton } from '@/components/CallButton'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { getGlobals } from '@/lib/payload'
import { getServerURL } from '@/lib/serverURL'
import type { Media } from '@/payload-types'

import './globals.css'
import './service.css'

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getGlobals()
  const image = settings.defaultMetaImage as Media | null | undefined
  return {
    metadataBase: new URL(getServerURL()),
    title: { default: settings.siteName || 'Acorn Environment Services Ltd', template: '%s' },
    description: settings.defaultMetaDescription || undefined,
    openGraph: image?.url ? { images: [{ url: image.url }] } : undefined,
  }
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const { settings } = await getGlobals()
  const { isEnabled: draft } = await draftMode()
  return (
    <html lang="en-GB">
      <body>
        {draft ? (
          <div className="bg-black py-2 text-center text-sm text-white">
            Preview mode — showing draft content.{' '}
            <Link href="/next/exit-preview" prefetch={false} className="underline">
              Exit preview
            </Link>
          </div>
        ) : null}
        {draft ? <LivePreviewListener /> : null}
        <Header />
        <main>{children}</main>
        <Footer />
        {settings.showCallButton !== false && settings.phone ? <CallButton phone={settings.phone} /> : null}
      </body>
    </html>
  )
}
