import { type SchemaTypeDefinition } from 'sanity'
import { heroSectionType } from './heroSection'
import { achieverType } from './achiever'
import { achieversSectionType } from './achieversSection'
import { facultyMemberType } from './facultyMember'
import { facultySectionType } from './facultySection'
import { testimonialType } from './testimonial'
import { testimonialsSectionType } from './testimonialsSection'
import { contactInformationType } from './contactInformation'
import { footerSettingsType } from './footerSettings'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // Singleton documents
    heroSectionType,
    achieversSectionType,
    facultySectionType,
    testimonialsSectionType,
    contactInformationType,
    footerSettingsType,
    // Collections
    achieverType,
    facultyMemberType,
    testimonialType,
  ],
}
