import { defineField, defineType } from 'sanity'

const TEACHING_DEPARTMENTS = [
  { title: 'Physics', value: 'Physics' },
  { title: 'Chemistry', value: 'Chemistry' },
  { title: 'Biology', value: 'Biology' },
  { title: 'Mathematics', value: 'Mathematics' },
]

const NON_TEACHING_DEPARTMENTS = [
  { title: 'Administration', value: 'Administration' },
  { title: 'Counseling', value: 'Counseling' },
  { title: 'Reception', value: 'Reception' },
  { title: 'IT & Systems', value: 'IT & Systems' },
]

export const facultyMemberType = defineType({
  name: 'facultyMember',
  title: 'Faculty Member',
  type: 'document',
  groups: [
    { name: 'basicInfo', title: 'Basic Info' },
    { name: 'classification', title: 'Classification' },
    { name: 'homepageSettings', title: 'Homepage Settings' },
  ],
  fields: [
    defineField({
      name: 'fullName',
      title: 'Full Name',
      type: 'string',
      group: 'basicInfo',
      description: 'Full name of the faculty member. Example: "Prof. V. Vishwanath"',
      validation: (Rule) => Rule.required().min(2).max(80),
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      group: 'basicInfo',
      options: { hotspot: true },
      description: 'Profile photo (optional). Square crop recommended.',
    }),
    defineField({
      name: 'facultyType',
      title: 'Faculty Type',
      type: 'string',
      group: 'classification',
      description: 'Select whether this person is a teacher or support staff.',
      options: {
        list: [
          { title: 'Teaching', value: 'teaching' },
          { title: 'Non-Teaching', value: 'nonTeaching' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'department',
      title: 'Department',
      type: 'string',
      group: 'classification',
      description: 'Subject (Teaching) or functional role (Non-Teaching).',
      options: {
        list: [...TEACHING_DEPARTMENTS, ...NON_TEACHING_DEPARTMENTS],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'designation',
      title: 'Designation / Qualification',
      type: 'string',
      group: 'basicInfo',
      description: 'Short title shown in gold below the name. Example: "Founder & Head of Physics" or "MBBS, Medical Entrance Specialist"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'experienceYears',
      title: 'Experience (Years)',
      type: 'number',
      group: 'basicInfo',
      description: 'Number of years of experience. Displayed as "25+ Years" on the site.',
      validation: (Rule) => Rule.required().min(0).max(60),
    }),
    defineField({
      name: 'description',
      title: 'Short Description',
      type: 'text',
      rows: 2,
      group: 'basicInfo',
      description: 'One or two sentences shown in italics on the card.',
      validation: (Rule) => Rule.required().max(200),
    }),
    defineField({
      name: 'featured',
      title: 'Featured on Homepage',
      type: 'boolean',
      group: 'homepageSettings',
      description: 'Show this faculty member in the homepage preview section.',
      initialValue: false,
    }),
    defineField({
      name: 'displayOrder',
      title: 'Display Order',
      type: 'number',
      group: 'homepageSettings',
      description: 'Lower number = shown first. Controls order in both homepage and faculty page.',
      initialValue: 0,
    }),
    defineField({
      name: 'published',
      title: 'Published',
      type: 'boolean',
      group: 'homepageSettings',
      description: 'Only published members appear on the site.',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'fullName',
      subtitle: 'designation',
      media: 'photo',
    },
    prepare({ title, subtitle, media }) {
      return { title: title ?? 'Unnamed Faculty', subtitle: subtitle ?? '', media }
    },
  },
  orderings: [
    {
      title: 'Display Order (Low → High)',
      name: 'displayOrderAsc',
      by: [{ field: 'displayOrder', direction: 'asc' }],
    },
  ],
})
