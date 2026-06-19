import { defineField, defineType } from 'sanity'

export const contactInformationType = defineType({
  name: 'contactInformation',
  title: 'Contact Information',
  type: 'document',
  fields: [
    defineField({
      name: 'address',
      title: 'Address',
      type: 'text',
      rows: 3,
      description: 'Full physical address shown in the contact section and footer.',
      initialValue: 'C-3, Sahakar Housing Society, Shivaji Nagar, Asalpha Link Road, Ghatkopar West, Mumbai - 400084',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'googleMapsUrl',
      title: 'Google Maps URL',
      type: 'url',
      description: 'Full Google Maps link for "Open in Google Maps" button.',
      initialValue: 'https://www.google.com/maps/search/?api=1&query=C-3%2C+Sahakar+Housing+Society%2C+Shivaji+Nagar%2C+Asalpha+Link+Road%2C+Ghatkopar+West%2C+Mumbai+-+400084',
    }),
    defineField({
      name: 'phoneNumber',
      title: 'Phone Number',
      type: 'string',
      description: 'Display format shown on site. Example: "95947 39801"',
      initialValue: '95947 39801',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'phoneLink',
      title: 'Phone Link (tel:)',
      type: 'string',
      description: 'Raw number used in tel: links. Example: "9594739801"',
      initialValue: '9594739801',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'whatsappNumber',
      title: 'WhatsApp Number',
      type: 'string',
      description: 'Full number with country code for wa.me links. Example: "919594739801"',
      initialValue: '919594739801',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'email',
      title: 'Email Address',
      type: 'string',
      description: 'Contact email shown on the site.',
      initialValue: 'vishwanathclasses1992@gmail.com',
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: 'officeHoursWeekdays',
      title: 'Office Hours — Mon–Sat',
      type: 'string',
      description: 'Example: "Mon – Sat: 8:00 AM – 8:00 PM"',
      initialValue: 'Mon – Sat: 8:00 AM – 8:00 PM',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'officeHoursSunday',
      title: 'Office Hours — Sunday',
      type: 'string',
      description: 'Example: "Sun: 10:00 AM – 6:00 PM"',
      initialValue: 'Sun: 10:00 AM – 6:00 PM',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'programs',
      title: 'Programs Dropdown Options',
      type: 'array',
      description: 'List of programs shown in the contact form "Class / Program" dropdown. Each item is the display label.',
      of: [{ type: 'string' }],
      initialValue: [
        'Class 9 (Foundation)',
        'Class 10 (Boards)',
        'Class 11 (Science)',
        'Class 12 (Boards)',
        'JEE Prep',
        'NEET Prep',
        'MHT-CET Prep',
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Contact Information' }
    },
  },
})
