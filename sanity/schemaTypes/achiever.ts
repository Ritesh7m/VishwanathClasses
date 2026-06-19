import { defineField, defineType } from 'sanity'

export const achieverType = defineType({
  name: 'achiever',
  title: 'Achiever',
  type: 'document',
  fields: [
    defineField({
      name: 'studentName',
      title: 'Student Name',
      type: 'string',
      validation: (Rule) => Rule.required().min(2).max(80),
    }),
    defineField({
      name: 'studentPhoto',
      title: 'Student Photo',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'exam',
      title: 'Exam',
      type: 'string',
      options: {
        list: [
          { title: 'JEE', value: 'jee' },
          { title: 'NEET', value: 'neet' },
          { title: 'MHT-CET', value: 'mhtcet' },
          { title: 'Boards', value: 'boards' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      description: 'e.g. "JEE AIR 310" or "SSC Board Topper"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'scoreLabel',
      title: 'Score Label',
      type: 'string',
      description: 'e.g. "Percentile" or "Percentage"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'scoreValue',
      title: 'Score Value',
      type: 'number',
      description: 'Numeric score (e.g. 99.9)',
      validation: (Rule) => Rule.required().min(0).max(100),
    }),
    defineField({
      name: 'examYear',
      title: 'Exam Year',
      type: 'number',
      description: 'Year of the achievement (e.g. 2026)',
      validation: (Rule) =>
        Rule.required().min(1990).max(new Date().getFullYear() + 1),
    }),
    defineField({
      name: 'featured',
      title: 'Featured on Homepage',
      type: 'boolean',
      description: 'Show this achiever in the homepage preview section',
      initialValue: false,
    }),
    defineField({
      name: 'priority',
      title: 'Display Priority',
      type: 'number',
      description: 'Higher number = displayed first (homepage and listing)',
      initialValue: 0,
    }),
    defineField({
      name: 'published',
      title: 'Published',
      type: 'boolean',
      description: 'Only published achievers appear on the site',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'studentName',
      subtitle: 'headline',
      media: 'studentPhoto',
    },
    prepare({ title, subtitle, media }) {
      return {
        title: title ?? 'Unnamed Achiever',
        subtitle: subtitle ?? '',
        media,
      }
    },
  },
  orderings: [
    {
      title: 'Priority (High → Low)',
      name: 'priorityDesc',
      by: [{ field: 'priority', direction: 'desc' }],
    },
    {
      title: 'Student Name (A → Z)',
      name: 'studentNameAsc',
      by: [{ field: 'studentName', direction: 'asc' }],
    },
  ],
})
