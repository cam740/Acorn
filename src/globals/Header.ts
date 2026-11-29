import type { Field, GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { revalidateGlobal } from '@/hooks/revalidate'

const navLink = (): Field[] => [
  {
    type: 'row',
    fields: [
      { name: 'label', type: 'text', required: true },
      { name: 'url', type: 'text', admin: { description: 'Leave empty for a non-clickable heading.' } },
    ],
  },
]

/** Navy top bar, logo, dropdown menu and "Contact Us" button. */
export const Header: GlobalConfig = {
  slug: 'header',
  admin: { group: 'Site' },
  access: { read: () => true },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'collapsible',
      label: 'Top bar',
      fields: [
        { name: 'showTopBar', type: 'checkbox', defaultValue: true, label: 'Show the navy top bar (desktop)' },
        {
          name: 'ratingImage',
          type: 'upload',
          relationTo: 'media',
          admin: { description: 'Google rating graphic on the left.' },
        },
        {
          name: 'topLinks',
          type: 'array',
          labels: { singular: 'Link', plural: 'Links' },
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'icon',
                  type: 'select',
                  defaultValue: 'pin',
                  options: [
                    { label: 'Map pin', value: 'pin' },
                    { label: 'Phone', value: 'phone' },
                    { label: 'Email', value: 'email' },
                    { label: 'None', value: 'none' },
                  ],
                },
                { name: 'label', type: 'text', required: true },
                { name: 'url', type: 'text', required: true },
              ],
            },
          ],
        },
      ],
    },
    { name: 'logo', type: 'upload', relationTo: 'media' },
    {
      name: 'navItems',
      type: 'array',
      labels: { singular: 'Menu item', plural: 'Menu items' },
      admin: { initCollapsed: true },
      fields: [
        ...navLink(),
        {
          name: 'children',
          type: 'array',
          labels: { singular: 'Dropdown link', plural: 'Dropdown links' },
          admin: { initCollapsed: true },
          fields: navLink(),
        },
      ],
    },
    link({ name: 'ctaButton', label: 'Header button' }),
  ],
}
