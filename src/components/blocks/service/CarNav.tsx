'use client'

import { Ico } from './icons'

/** Previous / next buttons that scroll a horizontal track (scroll-snap carousel). */
export function CarNav({ target, label = '' }: { target: string; label?: string }) {
  const go = (d: number) => () => {
    const el = document.getElementById(target)
    if (el) el.scrollBy({ left: d * el.clientWidth * 0.85, behavior: 'smooth' })
  }
  return (
    <div className="sv-car-nav">
      <button type="button" className="sv-car-btn prev" aria-label={`Previous${label}`} aria-controls={target} onClick={go(-1)}>
        <Ico name="arrow" />
      </button>
      <button type="button" className="sv-car-btn" aria-label={`Next${label}`} aria-controls={target} onClick={go(1)}>
        <Ico name="arrow" />
      </button>
    </div>
  )
}
