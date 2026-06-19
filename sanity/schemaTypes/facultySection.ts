import { defineField, defineType } from 'sanity'

export const facultySectionType = defineType({
  name: 'facultySection',
  title: 'Faculty Section Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'sectionBadge',
      title: 'Section Badge',
      type: 'string',
      description: 'Small overline badge. Example: "The Team"',
      initialValue: 'The Team',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'sectionTitle',
      title: 'Section Title',
      type: 'string',
      description: 'Main heading for the faculty section on the homepage.',
      initialValue: 'Our Expert Faculty',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'sectionSubtitle',
      title: 'Section Subtitle',
      type: 'string',
      description: 'Short sub-text shown below the title.',
      initialValue: 'Learn from the masters who have shaped thousands of careers.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'homepageLimit',
      title: 'Homepage Preview Limit',
      type: 'number',
      description: 'Max number of featured faculty shown on the homepage (recommended: 4).',
      initialValue: 4,
      validation: (Rule) => Rule.required().min(1).max(20),
    }),
  ],
  preview: {
    select: { title: 'sectionTitle' },
    prepare({ title }) {
      return { title: 'Faculty Section Settings', subtitle: title }
    },
  },
})
