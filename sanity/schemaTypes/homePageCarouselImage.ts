import { defineField, defineType } from 'sanity';

export const homePageCarouselImageType = defineType({
  name: 'homePageCarouselImage',
  title: 'Home Page Carousel Image',
  type: 'document',
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          description: 'Optional. Leave blank for decorative carousel slides.',
          type: 'string',
        }),
      ],
      validation: (rule) => rule.required(),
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
      title: 'image.alt',
      media: 'image',
    },
    prepare({ title, media }) {
      return {
        title: title?.trim() || 'Carousel image',
        media,
      };
    },
  },
});
