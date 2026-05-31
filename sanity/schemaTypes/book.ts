import { defineArrayMember, defineField, defineType } from 'sanity';

export const bookType = defineType({
  name: 'book',
  title: 'Book',
  type: 'document',
  fields: [
    defineField({
      name: 'bookTitle',
      title: 'Book Title',
      type: 'object',
      fields: [
        defineField({
          name: 'text',
          title: 'Text',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'bookDescription',
      title: 'Book Description',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'bookImage',
      title: 'Book Image',
      type: 'object',
      fields: [
        defineField({
          name: 'asset',
          title: 'Image',
          type: 'image',
          options: { hotspot: true },
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'shelf',
      title: 'Shelf',
      description: 'Used for Books submenu categories (Adult, All Ages, Ben Dunn Classics).',
      type: 'string',
      options: {
        list: [
          { title: 'Adult', value: 'adult' },
          { title: 'All Ages', value: 'allAges' },
          { title: 'Ben Dunn Classics', value: 'benDunnClassics' },
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'displayOrder',
      title: 'Display Order',
      type: 'number',
      initialValue: 0,
      validation: (rule) => rule.required().integer().min(0),
    }),
  ],
  preview: {
    select: {
      title: 'bookTitle.text',
      media: 'bookImage.asset',
      subtitle: 'shelf',
    },
  },
});
