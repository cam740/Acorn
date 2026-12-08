import type { Block, Field } from 'payload'

import { serviceBlocks } from './service'

import { link, linkArray } from '@/fields/link'

/**
 * Layout blocks. Each one mirrors a section template of the original WordPress theme
 * (the "acorn-theme" ACF flexible content layouts), so editors build pages from the
 * same pieces the old site used.
 */

const richText = (name = 'content', label?: string, description?: string): Field => ({
  name,
  label,
  type: 'richText',
  admin: description ? { description } : undefined,
})

const imagePosition: Field = {
  name: 'imagePosition',
  type: 'select',
  defaultValue: 'left',
  options: [
    { label: 'Left', value: 'left' },
    { label: 'Right', value: 'right' },
  ],
}

export const HomeHero: Block = {
  slug: 'homeHero',
  interfaceName: 'HomeHeroBlock',
  labels: { singular: 'Home hero', plural: 'Home heroes' },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'headingLine1', type: 'text', required: true, admin: { description: 'First line (navy).' } },
        { name: 'headingLine2', type: 'text', admin: { description: 'Second line (green).' } },
      ],
    },
    {
      name: 'subheading',
      type: 'textarea',
      admin: { description: 'Say how you deliver what the heading promises: who it is for, where, and why you.' },
    },
    linkArray('links', 'Buttons', 2),
    {
      name: 'ctaNote',
      type: 'text',
      admin: { description: 'Short line under the buttons that answers the main reason not to click, e.g. "Free quotes · 24/7 call-outs".' },
    },
    link({ name: 'mobileCall', label: 'Call link (mobile only)' }),
    {
      type: 'collapsible',
      label: 'Social proof',
      admin: { initCollapsed: true, description: 'Shown under the buttons so the promise is believable at a glance.' },
      fields: [
        { name: 'ratingText', type: 'text', admin: { description: 'Shown next to five stars, e.g. "Rated 4.8 on Google".' } },
        {
          name: 'proofLogos',
          type: 'upload',
          relationTo: 'media',
          hasMany: true,
          admin: { description: 'Accreditation logos (CHAS, NPTA…).' },
        },
      ],
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Real photo of the team or the work, shown beside the heading. When set, it replaces the background image.' },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Wide background image (the insects and green circles). Only used when no photo is set.' },
    },
  ],
}

export const PageHero: Block = {
  slug: 'pageHero',
  interfaceName: 'PageHeroBlock',
  labels: { singular: 'Page hero', plural: 'Page heroes' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    richText('content', 'Intro'),
    linkArray('links', 'Buttons', 2),
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Background photo. It is shown in greyscale under a navy overlay.' },
    },
    { name: 'showBreadcrumbs', type: 'checkbox', defaultValue: true },
  ],
}

export const TextImage: Block = {
  slug: 'textImage',
  interfaceName: 'TextImageBlock',
  labels: { singular: 'Text & image', plural: 'Text & image' },
  fields: [
    richText(),
    {
      name: 'features',
      type: 'array',
      admin: { initCollapsed: true, description: 'Optional icon list under the text ("Why choose us").' },
      fields: [
        { name: 'icon', type: 'upload', relationTo: 'media' },
        { name: 'title', type: 'text', required: true },
        richText(),
      ],
    },
    linkArray('links', 'Buttons', 2),
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'logos',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      admin: { description: 'Optional small accreditation logos under the image.' },
    },
    {
      type: 'row',
      fields: [
        imagePosition,
        {
          name: 'style',
          type: 'select',
          defaultValue: 'contained',
          options: [
            { label: 'Contained (image with circles)', value: 'contained' },
            { label: 'Full bleed (oval image to the edge)', value: 'fullBleed' },
          ],
        },
        {
          name: 'background',
          type: 'select',
          defaultValue: 'white',
          options: [
            { label: 'White', value: 'white' },
            { label: 'Light grey', value: 'grey' },
            { label: 'Navy', value: 'tertiary' },
          ],
          admin: { condition: (_, s) => s?.style === 'fullBleed' },
        },
      ],
    },
  ],
}

export const TextBlock: Block = {
  slug: 'textBlock',
  interfaceName: 'TextBlockType',
  labels: { singular: 'Text', plural: 'Text' },
  fields: [richText(), linkArray('links', 'Buttons', 2)],
}

export const HeadingText: Block = {
  slug: 'headingText',
  interfaceName: 'HeadingTextBlock',
  labels: { singular: 'Heading with text', plural: 'Heading with text' },
  fields: [{ name: 'heading', type: 'text', required: true }, richText(), linkArray('links', 'Buttons', 2)],
}

export const Columns: Block = {
  slug: 'columns',
  interfaceName: 'ColumnsBlock',
  labels: { singular: 'Columns', plural: 'Columns' },
  fields: [
    {
      name: 'style',
      type: 'select',
      defaultValue: 'cards',
      options: [
        { label: 'Cards with curved header', value: 'cards' },
        { label: 'Image cards (links)', value: 'imageCards' },
        { label: 'Location links', value: 'locations' },
      ],
    },
    { name: 'heading', type: 'text' },
    { name: 'subheading', type: 'text' },
    richText('intro', 'Intro'),
    {
      name: 'items',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        { name: 'title', type: 'text', required: true },
        {
          name: 'colour',
          type: 'select',
          defaultValue: 'primary',
          options: [
            { label: 'Green', value: 'primary' },
            { label: 'Navy', value: 'tertiary' },
            { label: 'Pale green', value: 'light' },
          ],
          admin: { description: 'Card header colour (cards style).' },
        },
        { name: 'image', type: 'upload', relationTo: 'media', admin: { description: 'Image cards style.' } },
        richText(),
        link({ name: 'link' }),
      ],
    },
    {
      name: 'showCta',
      type: 'checkbox',
      label: 'Show the navy call-to-action band under the cards',
      defaultValue: false,
    },
    {
      name: 'cta',
      type: 'group',
      label: 'Call-to-action band',
      admin: { condition: (_, s) => Boolean(s?.showCta) },
      fields: [{ name: 'heading', type: 'text' }, richText(), link({ name: 'link', label: 'Phone / button' })],
    },
    link({ name: 'footerLink', label: 'Button under the columns' }),
  ],
}

export const Logos: Block = {
  slug: 'logos',
  interfaceName: 'LogosBlock',
  labels: { singular: 'Logos / accreditations', plural: 'Logos / accreditations' },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'heading', type: 'text' },
        {
          name: 'headingSize',
          type: 'select',
          defaultValue: 'small',
          options: [
            { label: 'Small', value: 'small' },
            { label: 'Large', value: 'large' },
          ],
        },
      ],
    },
    { name: 'intro', type: 'textarea' },
    {
      name: 'logos',
      type: 'array',
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'url', type: 'text', admin: { description: 'Optional link.' } },
      ],
    },
  ],
}

export const Faq: Block = {
  slug: 'faq',
  interfaceName: 'FaqBlock',
  labels: { singular: 'FAQs', plural: 'FAQs' },
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'items',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        { name: 'question', type: 'text', required: true },
        richText('answer'),
      ],
    },
  ],
}

export const Reviews: Block = {
  slug: 'reviews',
  interfaceName: 'ReviewsBlock',
  labels: { singular: 'Reviews carousel', plural: 'Reviews carousels' },
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'logo', type: 'upload', relationTo: 'media', admin: { description: 'e.g. the Trustpilot logo.' } },
    { name: 'backgroundImage', type: 'upload', relationTo: 'media' },
    {
      name: 'testimonials',
      type: 'relationship',
      relationTo: 'testimonials',
      hasMany: true,
      admin: { description: 'Leave empty to show every testimonial.' },
    },
  ],
}

export const Usps: Block = {
  slug: 'usps',
  interfaceName: 'UspsBlock',
  labels: { singular: 'Icon steps (USPs)', plural: 'Icon steps (USPs)' },
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'text', type: 'textarea' },
    {
      name: 'items',
      type: 'array',
      fields: [
        { name: 'icon', type: 'upload', relationTo: 'media' },
        { name: 'title', type: 'text', required: true },
        { name: 'content', type: 'textarea' },
      ],
    },
  ],
}

export const FormBlock: Block = {
  slug: 'formBlock',
  interfaceName: 'FormBlockType',
  labels: { singular: 'Form', plural: 'Forms' },
  fields: [
    {
      name: 'style',
      type: 'select',
      defaultValue: 'dark',
      options: [
        { label: 'Navy, text left / form right', value: 'dark' },
        { label: 'White, text left / form right', value: 'light' },
        { label: 'Pale green, one-line form', value: 'horizontal' },
      ],
    },
    richText('content', 'Text'),
    link({ name: 'phoneLink', label: 'Phone button' }),
    {
      name: 'sideLabel',
      type: 'text',
      admin: {
        description: 'Label above the phone number in the navy tab (one-line form).',
        condition: (_, s) => s?.style === 'horizontal',
      },
    },
    { name: 'form', type: 'relationship', relationTo: 'forms', required: true },
    {
      name: 'anchor',
      type: 'text',
      admin: { description: 'Optional anchor so buttons can link here, e.g. "book-a-visit" for a #book-a-visit link.' },
    },
  ],
}

export const CtaBanner: Block = {
  slug: 'ctaBanner',
  interfaceName: 'CtaBannerBlock',
  labels: { singular: 'CTA banner', plural: 'CTA banners' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'text', type: 'textarea' },
    link({ name: 'link', withAppearance: true }),
  ],
}

export const FullwidthCta: Block = {
  slug: 'fullwidthCta',
  interfaceName: 'FullwidthCtaBlock',
  labels: { singular: 'Image CTA', plural: 'Image CTAs' },
  fields: [
    {
      name: 'variant',
      type: 'select',
      defaultValue: 'overlay',
      options: [
        { label: 'Green box over a full-width image', value: 'overlay' },
        { label: 'Green box beside a large image', value: 'large' },
      ],
    },
    richText(),
    link({ name: 'link', withAppearance: true }),
    { name: 'image', type: 'upload', relationTo: 'media' },
  ],
}

export const Areas: Block = {
  slug: 'areas',
  interfaceName: 'AreasBlock',
  labels: { singular: 'Areas we cover', plural: 'Areas we cover' },
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'intro', type: 'textarea' },
    {
      type: 'row',
      fields: [
        { name: 'filterLabel', type: 'text', defaultValue: 'Find your town:' },
        { name: 'filterUrl', type: 'text' },
        { name: 'placeholder', type: 'text', defaultValue: 'Filter by place name' },
        { name: 'loadMoreLabel', type: 'text', defaultValue: 'Load more' },
      ],
    },
    {
      name: 'items',
      type: 'array',
      labels: { singular: 'Area', plural: 'Areas' },
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', required: true },
            { name: 'url', type: 'text' },
          ],
        },
      ],
    },
  ],
}

export const TeamProfile: Block = {
  slug: 'teamProfile',
  interfaceName: 'TeamProfileBlock',
  labels: { singular: 'Team profile', plural: 'Team profiles' },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'role', type: 'text' },
      ],
    },
    { name: 'image', type: 'upload', relationTo: 'media' },
    richText('bio', 'Biography'),
    link({ name: 'link', label: 'Button', withAppearance: true }),
    {
      type: 'row',
      fields: [
        imagePosition,
        {
          name: 'background',
          type: 'select',
          defaultValue: 'white',
          options: [
            { label: 'White', value: 'white' },
            { label: 'Light navy tint', value: 'grey' },
          ],
        },
      ],
    },
  ],
}

export const Stacked: Block = {
  slug: 'stacked',
  interfaceName: 'StackedBlock',
  labels: { singular: 'Stacked panels', plural: 'Stacked panels' },
  fields: [
    richText('intro', 'Intro'),
    {
      name: 'items',
      type: 'array',
      labels: { singular: 'Panel', plural: 'Panels' },
      fields: [richText(), { name: 'image', type: 'upload', relationTo: 'media' }, { ...imagePosition, defaultValue: 'left' } as Field],
    },
  ],
}

export const Sponsor: Block = {
  slug: 'sponsor',
  interfaceName: 'SponsorBlock',
  labels: { singular: 'Sponsorship banner', plural: 'Sponsorship banners' },
  fields: [
    richText(),
    { name: 'backgroundImage', type: 'upload', relationTo: 'media' },
    {
      type: 'row',
      fields: [
        { name: 'crest', type: 'upload', relationTo: 'media', admin: { description: 'Club crest (left).' } },
        { name: 'kit', type: 'upload', relationTo: 'media', admin: { description: 'Shirt image (right).' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'sponsoredByLabel', type: 'text', defaultValue: 'Sponsored by' },
        { name: 'sponsorLogo', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}

export const ImageBlock: Block = {
  slug: 'imageBlock',
  interfaceName: 'ImageBlockType',
  labels: { singular: 'Image', plural: 'Images' },
  fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
}

export const Gallery: Block = {
  slug: 'gallery',
  interfaceName: 'GalleryBlock',
  labels: { singular: 'Gallery', plural: 'Galleries' },
  fields: [
    richText('intro', 'Intro'),
    { name: 'images', type: 'array', fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }] },
  ],
}

export const MapBlock: Block = {
  slug: 'map',
  interfaceName: 'MapBlock',
  labels: { singular: 'Map', plural: 'Maps' },
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'embedUrl',
      type: 'text',
      admin: { description: 'Google Maps embed URL, e.g. https://maps.google.com/maps?q=Leeds&z=11&output=embed' },
    },
    { name: 'title', type: 'text', admin: { description: 'Accessible title for the map.' } },
  ],
}

export const LatestPosts: Block = {
  slug: 'latestPosts',
  interfaceName: 'LatestPostsBlock',
  labels: { singular: 'Latest posts carousel', plural: 'Latest posts carousels' },
  fields: [
    { name: 'heading', type: 'text', defaultValue: 'Industry news' },
    { name: 'limit', type: 'number', defaultValue: 8, min: 1, max: 24 },
  ],
}

export const PostGrid: Block = {
  slug: 'postGrid',
  interfaceName: 'PostGridBlock',
  labels: { singular: 'Post list (blog index)', plural: 'Post lists' },
  fields: [
    { name: 'heading', type: 'text', defaultValue: 'Help and Guidance' },
    { name: 'intro', type: 'textarea', admin: { description: 'Optional text under the heading.' } },
    link({ name: 'parentCrumb', label: 'Parent breadcrumb', withLabel: true }),
    { name: 'perPage', type: 'number', defaultValue: 24, min: 3, max: 48 },
  ],
}

export const layoutBlocks: Block[] = [
  HomeHero,
  PageHero,
  TextImage,
  TextBlock,
  HeadingText,
  Columns,
  Usps,
  Logos,
  Faq,
  Reviews,
  FormBlock,
  CtaBanner,
  FullwidthCta,
  Areas,
  TeamProfile,
  Stacked,
  Sponsor,
  ImageBlock,
  Gallery,
  MapBlock,
  LatestPosts,
  PostGrid,
  ...serviceBlocks,
]
