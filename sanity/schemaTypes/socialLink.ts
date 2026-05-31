import { defineField, defineType } from 'sanity';

export const socialLinkType = defineType({
  name: 'socialLink',
  title: 'Social Link',
  type: 'document',
  description: 'Icons appear in the site header after you publish each document.',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      description: 'Accessible name for the link (e.g. “Ryan Draga on LinkedIn”).',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'URL',
      type: 'url',
      validation: (rule) =>
        rule.required().uri({
          allowRelative: false,
          scheme: ['http', 'https'],
        }),
    }),
    defineField({
      name: 'brandfetchDomain',
      title: 'Brandfetch domain',
      description:
        'Platform domain used for the Brandfetch Logo CDN icon (e.g. linkedin.com, github.com, bsky.app).',
      type: 'string',
      validation: (rule) =>
        rule
          .required()
          .regex(
            /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/i,
            { name: 'domain', invert: false }
          ),
    }),
    defineField({
      name: 'iconTheme',
      title: 'Icon theme',
      description: 'Brandfetch asset variant. Use dark icons on the light nav bar.',
      type: 'string',
      options: {
        list: [
          { title: 'Dark', value: 'dark' },
          { title: 'Light', value: 'light' },
        ],
        layout: 'radio',
      },
      initialValue: 'dark',
    }),
    defineField({
      name: 'displayOrder',
      title: 'Display Order',
      type: 'number',
      initialValue: 0,
      validation: (rule) => rule.required().integer().min(0),
    }),
  ],
  orderings: [
    {
      title: 'Display order',
      name: 'displayOrderAsc',
      by: [{ field: 'displayOrder', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'label',
      subtitle: 'brandfetchDomain',
    },
  },
});
