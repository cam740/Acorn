import type { GlobalConfig } from 'payload'

import { revalidateGlobal } from '@/hooks/revalidate'

export const Footer: GlobalConfig = {
  slug: 'footer',
  admin: { group: 'Site' },
  access: { read: () => true },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    { name: 'logo', type: 'upload', relationTo: 'media' },
    {
      type: 'row',
      fields: [
        { name: 'address', type: 'textarea' },
        { name: 'phone', type: 'text' },
        { name: 'email', type: 'text' },
      ],
    },
    {
      name: 'menu',
      type: 'array',
      labels: { singular: 'Link', plural: 'Menu links' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'url', type: 'text', required: true },
          ],
        },
      ],
    },
    {
      name: 'socials',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'platform',
              type: 'select',
              required: true,
              options: ['facebook', 'linkedin', 'x', 'instagram', 'google', 'youtube', 'tiktok'].map((v) => ({
                label: v,
                value: v,
              })),
            },
            { name: 'url', type: 'text', required: true },
          ],
        },
      ],
    },
    {
      name: 'badges',
      type: 'array',
      admin: { description: 'Review badges under the social icons.' },
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'url', type: 'text' },
      ],
    },
    {
      name: 'linkGroups',
      type: 'array',
      labels: { singular: 'Link group', plural: 'Expandable link groups' },
      admin: { description: 'The "Pest Control Near Me +" buttons that open a list of links.' },
      fields: [
        { name: 'title', type: 'text', required: true },
        {
          name: 'links',
          type: 'array',
          dbName: 'footer_group_links',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'label', type: 'text', required: true },
                { name: 'url', type: 'text', required: true },
              ],
            },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'copyright', type: 'text', admin: { description: 'Shown after "© {year}".' } },
        { name: 'creditText', type: 'text', defaultValue: 'Website created by', admin: { description: 'Linked to the credit URL.' } },
        { name: 'creditLabel', type: 'text', defaultValue: 'Own Your Space' },
        { name: 'creditUrl', type: 'text' },
      ],
    },
  ],
}
