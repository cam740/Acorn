import type { GlobalConfig } from 'payload'

import { revalidateGlobal } from '@/hooks/revalidate'

/**
 * Site-wide settings. Tabs are unnamed so field paths stay flat
 * (e.g. settings.phone, settings.blog.readMore).
 */
export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Site settings',
  admin: { group: 'Site' },
  access: { read: () => true },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Company',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'siteName', type: 'text', defaultValue: 'Acorn Environment Services Ltd' },
                { name: 'phone', type: 'text', defaultValue: '0161 483 7112' },
                { name: 'email', type: 'text', defaultValue: 'sales@acornenvironment.com' },
              ],
            },
            { name: 'address', type: 'textarea' },
            {
              name: 'showCallButton',
              type: 'checkbox',
              defaultValue: true,
              label: 'Show the floating green phone button',
            },
          ],
        },
        {
          label: 'SEO',
          fields: [
            {
              name: 'titleSuffix',
              type: 'text',
              defaultValue: ' - Acorn Environment Services Ltd',
              admin: { description: 'Added to page titles that have no SEO title of their own.' },
            },
            {
              name: 'defaultMetaDescription',
              type: 'textarea',
              defaultValue:
                'Pest control, pest proofing and water hygiene specialists covering the North West and Yorkshire. Call Acorn Environment Services 24/7.',
              admin: { description: 'Used when a page has no meta description of its own.' },
            },
            { name: 'defaultMetaImage', type: 'upload', relationTo: 'media' },
          ],
        },
        {
          label: 'Text & labels',
          description: 'Wording used by site-wide components.',
          fields: [
            {
              name: 'blog',
              type: 'group',
              label: 'Blog (Help & Advice)',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'breadcrumbLabel', type: 'text', defaultValue: 'Help and Guidance' },
                    { name: 'indexPath', type: 'text', defaultValue: '/help-and-advice' },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'categoryBadge', type: 'text', defaultValue: 'News', admin: { description: 'Badge on post cards when a post has no category.' } },
                    { name: 'readMore', type: 'text', defaultValue: 'Read more' },
                    { name: 'readingTimeLabel', type: 'text', defaultValue: 'Estimated reading time:' },
                    { name: 'byLabel', type: 'text', defaultValue: '' },
                  ],
                },
              ],
            },
            {
              name: 'notFound',
              type: 'group',
              label: 'Page not found (404)',
              fields: [
                { name: 'heading', type: 'text', defaultValue: 'Sorry, we couldn’t find that page' },
                {
                  name: 'text',
                  type: 'textarea',
                  defaultValue: 'The page may have moved. Try our homepage, or call us and we will point you in the right direction.',
                },
                { name: 'buttonLabel', type: 'text', defaultValue: 'Back to home' },
              ],
            },
          ],
        },
      ],
    },
  ],
}
