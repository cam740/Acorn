import { telHref } from '@/lib/utils'

import { Phone } from './Icons'

/** Floating round phone button (bottom right), as on the old site. */
export function CallButton({ phone }: { phone: string }) {
  return (
    <a
      href={telHref(phone)}
      aria-label={`Call ${phone}`}
      className="fixed bottom-6 right-6 z-40 grid h-[60px] w-[60px] place-items-center rounded-full bg-primary text-white shadow-lg transition-transform hover:scale-105"
    >
      <Phone className="h-7 w-7" />
    </a>
  )
}
