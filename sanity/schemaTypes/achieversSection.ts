import { defineField, defineType } from 'sanity'

export const achieversSectionType = defineType({
  name: 'achieversSection',
  title: 'Achievers Section Settings',
  type: 'document',
  // Singleton — one document only, managed via Studio
  fields: [
    defineField({
      name: 'sectionTitle',
      title: 'Section Title',
      type: 'string',
      description: 'Heading shown above the achievers grid (homepage)',
      initialValue: 'Meet Our Stars',
    }),
    defineField({
      name: 'sectionSubtitle',
      title: 'Section Subtitle',
      type: 'string',
      description: 'Sub-text shown below the heading',
      initialValue:
        "Results that speak louder than words. Our students' consistent success.",
    }),
    defineField({
      name: 'homepageLimit',
      title: 'Homepage Preview Limit',
      type: 'number',
      description:
        'Max number of featured achievers shown on the homepage (recommended: 5)',
      initialValue: 5,
      validation: (Rule) => Rule.required().min(1).max(20),
    }),
  ],
  preview: {
    select: {
      title: 'sectionTitle',
    },
    prepare({ title }) {
      return {
        title: title ?? 'Achievers Section',
        subtitle: 'Global settings for the achievers section',
      }
    },
  },
})
