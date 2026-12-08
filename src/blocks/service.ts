import type { Block, Field } from 'payload'

import { link, linkArray } from '@/fields/link'

/**
 * Service page blocks, built from the "Acorn service page templates" design
 * (hubs such as /pest-services and child pages such as /pest-services/rats).
 * They share the template's design tokens: navy headings, action-green buttons,
 * grey alternate sections and Mulish type.
 */

const ICONS =
  'droppings, gnaw, sound, smell, burrow, smear, box, siren, award, rat, mouse, wasp, ant, cockroach, flea, fly, squirrel, mole, bird, bell, search, building, hotel, farm, warehouse, contract, home, shield, medal, doc, clock, phone, pin, drop, alert, pound, camera, check, users, cap, heart, flask, wrench, calendar, map'

const icon: Field = {
  name: 'icon',
  type: 'text',
  admin: { description: `Icon name: ${ICONS}.` },
}

const rich = (name = 'content', label?: string): Field => ({ name, label, type: 'richText' })

const grey: Field = {
  name: 'grey',
  type: 'checkbox',
  label: 'Grey background',
  defaultValue: false,
}

const intro: Field[] = [
  { name: 'heading', type: 'text' },
  { name: 'anchor', type: 'text', admin: { description: 'Section id for #links.' } },
  rich('intro', 'Intro'),
]

const dark: Field = { name: 'dark', type: 'checkbox', label: 'Navy background', defaultValue: false }

export const SvcHero: Block = {
  slug: 'svcHero',
  interfaceName: 'SvcHeroBlock',
  labels: { singular: 'Service hero', plural: 'Service heroes' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    rich('content', 'Intro'),
    linkArray('links', 'Buttons', 2),
    { name: 'photo', type: 'upload', relationTo: 'media' },
    { name: 'showBreadcrumbs', type: 'checkbox', defaultValue: true },
    dark,
    {
      type: 'collapsible',
      label: 'Proof row',
      admin: { initCollapsed: true },
      fields: [
        { name: 'ratingText', type: 'text', admin: { description: 'e.g. "4.8 on Google". Leave empty to hide the proof row.' } },
        { name: 'proofLogos', type: 'upload', relationTo: 'media', hasMany: true },
      ],
    },
  ],
}

export const SvcTrust: Block = {
  slug: 'svcTrust',
  interfaceName: 'SvcTrustBlock',
  labels: { singular: 'Trust banner', plural: 'Trust banners' },
  fields: [
    {
      name: 'items',
      type: 'array',
      maxRows: 4,
      fields: [
        icon,
        { name: 'logo', type: 'upload', relationTo: 'media', admin: { description: 'Shown instead of the icon.' } },
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'text' },
      ],
    },
  ],
}

export const SvcReviews: Block = {
  slug: 'svcReviews',
  interfaceName: 'SvcReviewsBlock',
  labels: { singular: 'Reviews band', plural: 'Reviews bands' },
  fields: [
    { name: 'heading', type: 'text', admin: { description: 'Optional heading above the reviews.' } },
    { name: 'kicker', type: 'text', defaultValue: 'What our customers say' },
    { name: 'score', type: 'text', admin: { description: 'e.g. 4.8' } },
    { name: 'scoreLabel', type: 'text', admin: { description: 'e.g. "Rated on Google"' } },
    link({ name: 'reviewsLink', label: 'Read all reviews link' }),
    {
      name: 'testimonials',
      type: 'relationship',
      relationTo: 'testimonials',
      hasMany: true,
      admin: { description: 'Leave empty to show every testimonial.' },
    },
  ],
}

export const SvcGrid: Block = {
  slug: 'svcGrid',
  interfaceName: 'SvcGridBlock',
  labels: { singular: 'Service chooser', plural: 'Service choosers' },
  fields: [
    ...intro,
    grey,
    {
      name: 'items',
      type: 'array',
      fields: [
        icon,
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'text' },
        link({ name: 'link' }),
        {
          name: 'variant',
          type: 'text',
          admin: { description: 'Leave empty, or "featured" (navy) or "ghost" (dashed outline).' },
        },
      ],
    },
    { name: 'sectorHeading', type: 'text' },
    {
      name: 'sectors',
      type: 'array',
      fields: [icon, link({ name: 'link' })],
    },
  ],
}

export const SvcPanels: Block = {
  slug: 'svcPanels',
  interfaceName: 'SvcPanelsBlock',
  labels: { singular: 'Panels', plural: 'Panels' },
  fields: [
    ...intro,
    grey,
    {
      name: 'panels',
      type: 'array',
      maxRows: 3,
      fields: [icon, { name: 'title', type: 'text', required: true }, rich(), linkArray('links', 'Buttons', 1)],
    },
    rich('after', 'Text after the panels'),
  ],
}

export const SvcRows: Block = {
  slug: 'svcRows',
  interfaceName: 'SvcRowsBlock',
  labels: { singular: 'Text and photo rows', plural: 'Text and photo rows' },
  fields: [
    ...intro,
    grey,
    {
      name: 'rows',
      type: 'array',
      fields: [
        { name: 'kicker', type: 'text', admin: { description: 'Small label above the heading, e.g. "Solution 1 of 3".' } },
        { name: 'heading', type: 'text' },
        { name: 'headingLevel', type: 'select', defaultValue: 'h2', options: ['h2', 'h3'] },
        rich(),
        {
          name: 'accordion',
          type: 'array',
          admin: { description: 'Optional expandable sections under the text.' },
          fields: [{ name: 'title', type: 'text', required: true }, rich()],
        },
        rich('more', 'Read more text'),
        { name: 'moreLabel', type: 'text', admin: { description: 'e.g. "Read more about our approach"' } },
        { name: 'dropTitle', type: 'text', admin: { description: 'Title of a dropdown tick list, e.g. "Our services are for:"' } },
        rich('dropList', 'Dropdown tick list (a bulleted list)'),
        { name: 'dropOpen', type: 'checkbox', label: 'Dropdown starts open' },
        rich('after', 'Text after the dropdown'),
        linkArray('links', 'Buttons', 2),
        { name: 'image', type: 'upload', relationTo: 'media' },
        {
          name: 'linkCards',
          type: 'array',
          admin: { description: 'Shown instead of the photo.' },
          fields: [icon, link({ name: 'link' })],
        },
        { name: 'flip', type: 'checkbox', label: 'Photo on the left' },
        { name: 'anchor', type: 'text' },
      ],
    },
  ],
}

export const SvcIconCards: Block = {
  slug: 'svcIconCards',
  interfaceName: 'SvcIconCardsBlock',
  labels: { singular: 'Icon cards', plural: 'Icon cards' },
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'anchor', type: 'text' },
    rich('intro', 'Intro'),
    grey,
    { name: 'perView', type: 'select', defaultValue: '4', options: ['2', '3', '4'] },
    { name: 'layout', type: 'select', defaultValue: 'carousel', options: ['carousel', 'grid'], admin: { description: 'Grid shows every card without arrows.' } },
    { name: 'numbered', type: 'text', admin: { description: 'Counter label, e.g. "Sign" gives "Sign 1 of 8". Leave empty for none.' } },
    { name: 'image', type: 'upload', relationTo: 'media', admin: { description: 'Shows the cards in a grid next to this photo instead of a carousel.' } },
    {
      name: 'cards',
      type: 'array',
      fields: [
        icon,
        { name: 'image', type: 'upload', relationTo: 'media', admin: { description: 'Photo at the top of the card, instead of the icon.' } },
        { name: 'title', type: 'text' },
        rich(),
        { name: 'moreTitle', type: 'text', admin: { description: 'Optional dropdown inside the card, e.g. "This includes".' } },
        rich('more', 'Dropdown list'),
      ],
    },
    rich('after', 'Text after the cards'),
    linkArray('links', 'Buttons', 2),
    {
      type: 'collapsible',
      label: 'Call-out strip',
      admin: { initCollapsed: true },
      fields: [
        { name: 'stripIcon', type: 'text' },
        { name: 'stripTitle', type: 'text' },
        { name: 'stripText', type: 'text' },
        linkArray('stripLinks', 'Strip buttons', 2),
      ],
    },
    {
      type: 'collapsible',
      label: 'Accreditations',
      admin: { initCollapsed: true },
      fields: [
        { name: 'accredHeading', type: 'text' },
        { name: 'logos', type: 'upload', relationTo: 'media', hasMany: true },
      ],
    },
  ],
}

export const SvcProcess: Block = {
  slug: 'svcProcess',
  interfaceName: 'SvcProcessBlock',
  labels: { singular: 'Process steps', plural: 'Process steps' },
  fields: [
    { name: 'hideStepLabel', type: 'checkbox', label: 'Hide the "Step N:" label' },
    { name: 'heading', type: 'text' },
    { name: 'anchor', type: 'text' },
    rich('intro', 'Intro'),
    grey,
    {
      name: 'steps',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        rich('lead', 'Lead'),
        rich(),
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}

export const SvcCta: Block = {
  slug: 'svcCta',
  interfaceName: 'SvcCtaBlock',
  labels: { singular: 'CTA band', plural: 'CTA bands' },
  fields: [{ name: 'heading', type: 'text' }, icon, rich(), linkArray('links', 'Buttons', 2), grey, dark],
}

export const SvcFaq: Block = {
  slug: 'svcFaq',
  interfaceName: 'SvcFaqBlock',
  labels: { singular: 'FAQ accordion', plural: 'FAQ accordions' },
  fields: [
    ...intro,
    grey,
    {
      name: 'items',
      type: 'array',
      fields: [{ name: 'question', type: 'text', required: true }, rich('answer', 'Answer')],
    },
    rich('after', 'Text after the questions'),
  ],
}

export const SvcForm: Block = {
  slug: 'svcForm',
  interfaceName: 'SvcFormBlock',
  labels: { singular: 'Booking form band', plural: 'Booking form bands' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    rich(),
    link({ name: 'phoneLink', label: 'Phone link' }),
    { name: 'form', type: 'relationship', relationTo: 'forms', required: true },
    { name: 'anchor', type: 'text', defaultValue: 'book', admin: { description: 'Buttons link here with #book.' } },
    { name: 'service', type: 'text', admin: { description: 'Sent with each enquiry, e.g. "Rat control".' } },
    { name: 'submitLabel', type: 'text', admin: { description: 'Overrides the form\'s button text.' } },
  ],
}

export const SvcCards: Block = {
  slug: 'svcCards',
  interfaceName: 'SvcCardsBlock',
  labels: { singular: 'Link cards', plural: 'Link cards' },
  fields: [
    ...intro,
    grey,
    { name: 'columns', type: 'select', defaultValue: '3', options: ['2', '3', '4'] },
    {
      name: 'cards',
      type: 'array',
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media' },
        icon,
        { name: 'title', type: 'text', required: true },
        rich('text', 'Text'),
        link({ name: 'link', label: 'Link (optional)' }),
      ],
    },
    linkArray('links', 'Buttons under the cards', 2),
  ],
}

export const SvcAreas: Block = {
  slug: 'svcAreas',
  interfaceName: 'SvcAreasBlock',
  labels: { singular: 'Areas we cover', plural: 'Areas we cover' },
  fields: [
    ...intro,
    grey,
    { name: 'regions', type: 'array', fields: [link({ name: 'link' })] },
    { name: 'townsLabel', type: 'text', defaultValue: 'Show all towns we cover' },
    {
      name: 'groups',
      type: 'array',
      fields: [{ name: 'region', type: 'text', required: true }, rich('towns', 'Towns (a bulleted list of links)')],
    },
  ],
}

export const serviceBlocks: Block[] = [
  SvcHero,
  SvcTrust,
  SvcReviews,
  SvcGrid,
  SvcPanels,
  SvcRows,
  SvcIconCards,
  SvcProcess,
  SvcCta,
  SvcFaq,
  SvcForm,
  SvcCards,
  SvcAreas,
]
