import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from '@/access'
import { revalidateEverything } from '@/hooks/revalidate'

/** Customer reviews shown in the "What our clients say" carousels. */
export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  admin: { useAsTitle: 'name', group: 'Content', defaultColumns: ['name', 'rating', 'updatedAt'] },
  access: { create: authenticated, delete: authenticated, read: anyone, update: authenticated },
  defaultSort: 'sortOrder',
  hooks: { afterChange: [revalidateEverything] },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'content', type: 'textarea', required: true, label: 'Review' },
    {
      type: 'row',
      fields: [
        { name: 'rating', type: 'number', min: 1, max: 5, defaultValue: 5 },
        { name: 'sortOrder', type: 'number', defaultValue: 0, admin: { description: 'Lower numbers show first.' } },
      ],
    },
  ],
}
