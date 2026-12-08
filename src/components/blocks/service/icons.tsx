import { cn } from '@/lib/utils'

/** Stroke icons from the "Acorn service page templates" design (24×24 viewBox). */
const PATHS: Record<string, string> = {
  phone:
    'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z',
  camera: 'M3 7h4l2-3h6l2 3h4v13H3z M8.5 13a3.5 3.5 0 1 0 7.0 0a3.5 3.5 0 1 0 -7.0 0',
  award: 'M6 9a6 6 0 1 0 12 0a6 6 0 1 0 -12 0 M8.2 13.9L7 22l5-3 5 3-1.2-8.1',
  clock: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0 M12 7v5l3 2',
  arrow: 'M5 12h14 M13 6l6 6-6 6',
  tick: 'M5 12.5l4.5 4.5L19 7',
  chevron: 'M6 9l6 6 6-6',
  rat: 'M3 16c0-4 3.6-7 8-7 3.6 0 6.5 2.1 7.6 5.1L21 15l-2.4 1.6H3z M15.5 12h.01 M13 8.6a2 2 0 1 1 2.6 1.1 M3 16c-1 2 .5 4 3 4h3',
  mouse: 'M5 15c0-3.3 2.7-6 6-6s6 2.7 6 6H5z M15 9.8a2.2 2.2 0 1 0-2.5-1.7 M14 12h.01 M17 15l3 .5 M5 15c-2 0-3 1.5-2.5 3.5S5 21 8 20',
  wasp: 'M9.5 6a2.5 2.5 0 1 0 5.0 0a2.5 2.5 0 1 0 -5.0 0 M9.5 11h5l-.8 6.5L12 20l-1.7-2.5z M10 14.5h4 M9.5 11C7 8.5 3.5 9 3.5 11s3.5 2 6 0 M14.5 11c2.5-2.5 6-2 6 0s-3.5 2-6 0',
  ant: 'M10 5.5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0 M9.8 11a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0 M9 17.5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M6 8l4 2 M18 8l-4 2 M5 14l5-2 M19 14l-5-2 M6 20l3.5-2 M18 20l-3.5-2',
  cockroach: 'M12 5c-3 0-5 3.5-5 8.5S9 21 12 21s5-2.5 5-7.5S15 5 12 5z M12 9v12 M9 3l2 2 M15 3l-2 2 M7 10l-4-2 M17 10l4-2 M7 15H3 M17 15h4 M7.5 19L4 21 M16.5 19l3.5 2',
  flea: 'M6 14c0-4 3-7 7-7 3 0 5 2 5 5s-3 6-7 6c-3 0-5-1.5-5-4z M17 9l3-2 M8 17l-3 4 M12 18l1 3 M15 17l3 3',
  fly: 'M10 7a2 2 0 1 0 4 0a2 2 0 1 0 -4 0 M10 10h4v7a2 2 0 0 1-4 0z M10 10C6 6 2 8 3.5 11s5 1.5 6.5-1 M14 10c4-4 8-2 6.5 1s-5 1.5-6.5-1 M10 13h4',
  squirrel: 'M15.5 21H8a4 4 0 0 1-4-4c0-3 2.5-4 4-6 1.7-2.3 1-6 4-7 2.7-.9 5 1 5 3.5 0 1.6-1 2.5-2 3 2.5.5 4 2.5 4 5 0 3-2 5.5-3.5 5.5z M14 6h.01 M9 21c0-2.5 1.5-4 3.5-4',
  mole: 'M2 20h20 M4.5 20c0-4.5 3.4-8 7.5-8s7.5 3.5 7.5 8 M16.5 15.5h.01 M19 16l2.5-1',
  bird: 'M16 7h.01 M3.5 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.3-2.2L2 20 M20 7l2 .5-2 .5 M10 18v3 M14 17.5v3.5',
  siren: 'M7 18v-6a5 5 0 0 1 10 0v6 M4 21h16 M5 18h14 M12 3v1.5 M4.2 6.2l1.2 1.2 M19.8 6.2l-1.2 1.2',
  search: 'M3.5 11a7.5 7.5 0 1 0 15.0 0a7.5 7.5 0 1 0 -15.0 0 M21 21l-4.3-4.3',
  building: 'M3 21h18 M5 21V5h10v16 M15 9h4v12 M8 9h.01 M12 9h.01 M8 13h.01 M12 13h.01 M8 17h.01 M12 17h.01',
  hotel: 'M2 19V7 M2 15h20v4 M22 15v-2a3 3 0 0 0-3-3h-8v5 M4.5 11.5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',
  farm: 'M3 21V10l9-6 9 6v11z M9 21v-6h6v6 M3 10h18 M9 15l6 6 M15 15l-6 6',
  warehouse: 'M2 21V8l10-5 10 5v13 M6 21v-9h12v9 M6 15h12 M6 18h12',
  contract: 'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z M14 3v6h6 M9 15l2 2 4-4',
  doc: 'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z M14 3v6h6 M8 13h8 M8 17h5',
  home: 'M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4',
  pin: 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z M9.5 10a2.5 2.5 0 1 0 5.0 0a2.5 2.5 0 1 0 -5.0 0',
  droppings: 'M5 15a2 2 0 1 0 4 0a2 2 0 1 0 -4 0 M11.5 10a2 2 0 1 0 4 0a2 2 0 1 0 -4 0 M13 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0 M6.5 7a1.5 1.5 0 1 0 3.0 0a1.5 1.5 0 1 0 -3.0 0',
  gnaw: 'M4 4h16v16H4z M4 13c1.3 0 1.3-2 2.7-2s1.3 2 2.6 2 1.4-2 2.7-2 1.3 2 2.7 2 1.3-2 2.6-2 1.4 2 2.7 2',
  sound: 'M11 5L6 9H2v6h4l5 4z M15.5 8.5a5 5 0 0 1 0 7 M19 5a10 10 0 0 1 0 14',
  smell: 'M7 20c-1.5-2.7 1.5-4.3 0-7s1.5-4.3 0-7 M12 20c-1.5-2.7 1.5-4.3 0-7s1.5-4.3 0-7 M17 20c-1.5-2.7 1.5-4.3 0-7s1.5-4.3 0-7',
  burrow: 'M2 18h20 M5.5 18a6.5 6.5 0 0 1 13 0 M9 18a3 3 0 0 1 6 0',
  smear: 'M3 9h18v4H3z M5 13v8 M19 13v8 M8 9V6 M12 9V5 M16 9V6',
  box: 'M21 8l-9-5-9 5v8l9 5 9-5z M3 8l9 5 9-5 M12 13v8',
  drop: 'M12 3s6.5 6.8 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 9.8 12 3 12 3z',
  calendar: 'M3 5h18v16H3z M3 10h18 M8 3v4 M16 3v4',
  flask: 'M9 3h6 M10 3v6L4.2 19a1.5 1.5 0 0 0 1.3 2h13a1.5 1.5 0 0 0 1.3-2L14 9V3 M7 15h10',
  pound: 'M17 6.5A4 4 0 0 0 9 7v10 M6 12h8 M6 20h12 M9 17c0 1.5-1 3-3 3',
  alert: 'M12 3l10 18H2z M12 10v5 M12 18h.01',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M2 21v-1a6 6 0 0 1 12 0v1 M16 3.5a4 4 0 0 1 0 7 M18 14.5a6 6 0 0 1 4 5.5v1',
  cap: 'M2 9l10-5 10 5-10 5z M6 11v5c3 2.5 9 2.5 12 0v-5 M22 9v6',
  heart: 'M12 20s-8-4.9-8-10.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 8 3.5C20 15.1 12 20 12 20z',
  wrench: 'M14.5 6.5a4 4 0 0 0 5 5L21 13l-8 8-3-3 1.5-1.5a4 4 0 0 0-5-5L3 10l4-4 3 3 1.5-1.5a4 4 0 0 0 3-1z',
  map: 'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z M9 4v14 M15 6v14',
}
const ALIASES: Record<string, string> = { bell: 'siren', medal: 'award', emergency: 'siren', check: 'tick' }

export const STAR = 'M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z'

export function Ico({ name, className }: { name?: string | null; className?: string }) {
  const d = name ? PATHS[ALIASES[name] || name] : undefined
  if (!d) return null
  return (
    <svg className={cn('sv-ico', className)} viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

export function Tile({ name }: { name?: string | null }) {
  if (!name) return null
  return (
    <span className="sv-tile">
      <Ico name={name} />
    </span>
  )
}

export function Stars({ small }: { small?: boolean }) {
  return (
    <span className={cn('sv-stars', small && 'sm')} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24">
          <path d={STAR} />
        </svg>
      ))}
    </span>
  )
}
