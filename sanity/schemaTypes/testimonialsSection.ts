import { defineField, defineType } from 'sanity'

export const testimonialsSectionType = defineType({
  name: 'testimonialsSection',
  title: 'Testimonials Section Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'badge',
      title: 'Section Badge',
      type: 'string',
      description: 'Small overline badge text. Example: "Testimonials"',
      initialValue: 'Testimonials',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Section Title',
      type: 'string',
      description: 'Main heading for the testimonials section.',
      initialValue: 'Voice of Success',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Section Subtitle',
      type: 'string',
      description: 'Short sub-text shown below the title.',
      initialValue: 'Hear from the parents and students who achieved their dreams with us.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'ratingText',
      title: 'Rating Text',
      type: 'string',
      description: 'Rating shown in the summary pill at the bottom. Example: "4.9/5"',
      initialValue: '4.9/5',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'reviewsCountText',
      title: 'Reviews Count Text',
      type: 'string',
      description: 'Reviews count shown next to the rating. Example: "2,000+ Reviews"',
      initialValue: '2,000+ Reviews',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: 'title' },
    prepare({ title }) {
      return { title: 'Testimonials Section Settings', subtitle: title }
    },
  },
})
