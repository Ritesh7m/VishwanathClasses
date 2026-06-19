import { defineField, defineType } from 'sanity'

export const footerSettingsType = defineType({
  name: 'footerSettings',
  title: 'Footer Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'footerDescription',
      title: 'Footer Description',
      type: 'text',
      rows: 3,
      description: 'Short paragraph shown below the logo in the footer.',
      initialValue: '32 Years of Academic Excellence. Empowering students since 1992 through concept-based learning and dedicated mentorship.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'quickLinks',
      title: 'Quick Links',
      type: 'array',
      description: 'Navigation links shown in the Quick Links column of the footer.',
      of: [
        {
          type: 'object',
          name: 'link',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'href', title: 'URL / Anchor', type: 'string', description: 'Example: "/#home" or "/achievers"', validation: (Rule) => Rule.required() }),
          ],
          preview: { select: { title: 'label', subtitle: 'href' } },
        },
      ],
      initialValue: [
        { label: 'Home', href: '/#home' },
        { label: 'Courses', href: '/#courses' },
        { label: 'Results', href: '/#results' },
        { label: 'Faculty', href: '/#faculty' },
        { label: 'Contact Us', href: '/#contact' },
      ],
    }),
    defineField({
      name: 'courses',
      title: 'Courses Column',
      type: 'array',
      description: 'Course links shown in the Courses column of the footer.',
      of: [
        {
          type: 'object',
          name: 'courseLink',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'href', title: 'URL / Anchor', type: 'string', validation: (Rule) => Rule.required() }),
          ],
          preview: { select: { title: 'label', subtitle: 'href' } },
        },
      ],
      initialValue: [
        { label: 'JEE Advanced', href: '/#courses' },
        { label: 'NEET UG', href: '/#courses' },
        { label: 'Foundation Class 8–10', href: '/#courses' },
        { label: 'MHT-CET', href: '/#courses' },
      ],
    }),
    defineField({
      name: 'address',
      title: 'Address',
      type: 'text',
      rows: 2,
      description: 'Address shown in the footer Contact column.',
      initialValue: 'C-3, Sahakar Housing Society, Shivaji Nagar, Asalpha Link Road, Ghatkopar West, Mumbai – 400084',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'phone',
      title: 'Phone Display',
      type: 'string',
      description: 'Phone number shown in footer. Example: "95947 39801"',
      initialValue: '95947 39801',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'phoneLink',
      title: 'Phone Link (tel:)',
      type: 'string',
      description: 'Raw number for tel: link. Example: "9594739801"',
      initialValue: '9594739801',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      description: 'Email shown in footer.',
      initialValue: 'vishwanathclasses1992@gmail.com',
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: 'whatsappUrl',
      title: 'WhatsApp URL',
      type: 'url',
      description: 'Full wa.me link for WhatsApp social button.',
      initialValue: 'https://wa.me/919594739801',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'instagramUrl',
      title: 'Instagram URL',
      type: 'url',
      description: 'Full Instagram profile link.',
      initialValue: 'https://www.instagram.com/vishwanathclasses_official?igsh=emd6aTJma2dxaTJn',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'copyrightText',
      title: 'Copyright Text',
      type: 'string',
      description: 'Shown in the bottom bar. The current year is prepended automatically. Example: "Vishwanath Classes. 32 Years of Academic Excellence."',
      initialValue: 'Vishwanath Classes. 32 Years of Academic Excellence.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'privacyPolicyUrl',
      title: 'Privacy Policy URL',
      type: 'string',
      description: 'URL for Privacy Policy link. Use "#" if not yet available.',
      initialValue: '#',
    }),
    defineField({
      name: 'termsUrl',
      title: 'Terms of Service URL',
      type: 'string',
      description: 'URL for Terms of Service link. Use "#" if not yet available.',
      initialValue: '#',
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Footer Settings' }
    },
  },
})
