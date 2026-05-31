import { defineArrayMember, defineField, defineType } from 'sanity';

export const profileType = defineType({
  name: 'profile',
  title: 'Profile',
  type: 'document',
  fields: [
    defineField({
      name: 'profileTitle',
      title: 'Profile Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'profileText',
      title: 'Profile Text',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      validation: (rule) => rule.required(),
    }),
  ],
});
