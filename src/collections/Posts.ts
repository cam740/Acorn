import type { CollectionConfig } from 'payload'

import { authenticated, authenticatedOrPublished } from '@/access'
import { layoutBlocks } from '@/blocks/config'
import { slugField } from '@/fields/slug'
import { fillBlockNames } from '@/hooks/blockNames'
import { revalidateDelete, revalidateDoc } from '@/hooks/revalidate'
import { getServerURL } from '@/lib/serverURL'

/** Posts live at the site root (/{slug}), as they did on WordPress. */
export const postPath = (d: Record<string, unknown>) => (d.slug ? `/${d.slug}` : null)

const previewURL = (data: Record<string, unknown> | undefined) =>
  `${getServerURL()}/next/preview?path=${encodeURIComponent(`/${data?.slug ?? ''}`)}`

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Post', plural: 'Posts (Help & Advice)' },
  admin: {
    livePreview: { url: ({ data }) => previewURL(data) },
    preview: (data) => previewURL(data),
    useAsTitle: 'title',
    group: 'Blog',
    defaultColumns: ['title', 'publishedAt', '_status'],
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  versions: { drafts: { autosave: { interval: 800 } }, maxPerDoc: 20 },
  defaultSort: '-publishedAt',
  hooks: {
    beforeChange: [fillBlockNames],
    afterChange: [revalidateDoc(postPath), revalidateDoc(() => '/help-and-advice'), revalidateDoc(() => '/')],
    afterDelete: [revalidateDelete(postPath)],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: layoutBlocks,
              admin: { initCollapsed: true, description: 'The article body, built from the same sections as pages.' },
            },
          ],
        },
        {
          label: 'Card & header',
          fields: [
            { name: 'featuredImage', type: 'upload', relationTo: 'media' },
            { name: 'excerpt', type: 'textarea' },
            {
              name: 'readingTime',
              type: 'text',
              admin: { description: 'Shown in the header, e.g. "3 minutes". Leave empty to hide.' },
            },
          ],
        },
      ],
    },
    slugField(),
    {
      name: 'publishedAt',
      type: 'date',
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' } },
      hooks: {
        beforeChange: [({ value, siblingData }) => value ?? (siblingData._status === 'published' ? new Date() : value)],
      },
    },
    {
      name: 'categories',
      type: 'relationship',
      relationTo: 'categories',
      hasMany: true,
      admin: { position: 'sidebar' },
    },
  ],
}
