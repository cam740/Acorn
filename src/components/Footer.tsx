import { Media } from '@/components/Media'
import { getGlobals } from '@/lib/payload'
import { localiseUrl, telHref } from '@/lib/utils'

import { SmartLink } from './CMSLink'
import { FooterLinkGroups } from './FooterLinkGroups'
import { SocialIcon } from './Icons'

export async function Footer() {
  const { footer } = await getGlobals()
  const year = new Date().getFullYear()
  return (
    <footer className="bg-footer text-white">
      <div className="container">
        <div className="lg:pb-40 lg:pt-20">
          <div className="lg:flex lg:flex-row">
            <div className="pt-10 lg:pr-32">
              {footer.logo ? <Media resource={footer.logo} className="mb-6 inline-block h-[50px] w-auto lg:h-[80px]" /> : null}
            </div>
            <div className="flex-1 pt-10 lg:px-3">
              {footer.address ? <p className="whitespace-pre-line font-semibold">{footer.address}</p> : null}
              {footer.phone ? (
                <p className="mb-2">
                  <a href={telHref(footer.phone)} className="text-lg font-semibold text-secondary hover:opacity-75">
                    {footer.phone}
                  </a>
                </p>
              ) : null}
              {footer.email ? (
                <p className="mb-2">
                  <a href={`mailto:${footer.email}`} className="text-lg font-semibold text-secondary hover:opacity-75">
                    {footer.email}
                  </a>
                </p>
              ) : null}
            </div>
            <div className="flex-1 pt-10 lg:px-3">
              <ul>
                {(footer.menu || []).map((l) => (
                  <li key={l.id} className="mb-6 font-semibold">
                    <SmartLink href={l.url} className="hover:opacity-75">
                      {l.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 pt-10 lg:px-3">
              <ul className="mb-5 flex gap-6 lg:mt-3">
                {(footer.socials || []).map((s) => (
                  <li key={s.id}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.platform} className="hover:opacity-75">
                      <SocialIcon platform={s.platform} className="h-6 w-6" />
                    </a>
                  </li>
                ))}
              </ul>
              {(footer.badges || []).map((b) =>
                b.url ? (
                  <a key={b.id} href={b.url} target="_blank" rel="noopener noreferrer" className="block">
                    <Media resource={b.image} className="my-2 h-5 w-auto lg:h-6" />
                  </a>
                ) : (
                  <Media key={b.id} resource={b.image} className="my-2 block h-5 w-auto lg:h-6" />
                ),
              )}
            </div>
          </div>
        </div>
        <FooterLinkGroups
          groups={(footer.linkGroups || []).map((g) => ({
            title: g.title,
            links: (g.links || []).map((l) => ({ label: l.label, url: localiseUrl(l.url) })),
          }))}
        />
        <div className="flex flex-col items-center justify-between gap-2 pb-12 pt-8 font-semibold lg:flex-row">
          <p className="mb-0">
            © {year} {footer.copyright}
          </p>
          {footer.creditText || footer.creditLabel ? (
            <p className="mb-0">
              {footer.creditUrl ? (
                <a href={footer.creditUrl} target="_blank" rel="noopener noreferrer" className="text-secondary hover:opacity-75">
                  {footer.creditText}
                </a>
              ) : (
                <span className="text-secondary">{footer.creditText}</span>
              )}{' '}
              {footer.creditLabel}
            </p>
          ) : null}
        </div>
      </div>
    </footer>
  )
}
