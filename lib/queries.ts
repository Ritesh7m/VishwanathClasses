import { groq } from 'next-sanity'

// ============================================================
// Shared image projection
// ============================================================
const imageProjection = groq`{
  asset->{
    _id,
    url,
    metadata { dimensions }
  },
  hotspot,
  crop
}`

// ============================================================
// 1. Hero Section
// ============================================================
export const heroSectionQuery = groq`
*[_type == "heroSection"][0] {
  badgeText,
  headingLine1,
  highlightLine2,
  headingLine3,
  highlightLine4,
  description,
  primaryButtonText,
  primaryButtonUrl,
  secondaryButtonText,
  secondaryButtonUrl,
  "statistics": statistics[] { value, label },
  "heroPosters": heroPosters[] | order(priority asc) {
    image ${imageProjection},
    altText,
    priority
  },
  announcementMarquee
}
`

// ============================================================
// 2. Achievers — Already implemented, kept for reference
// ============================================================
const achieverImageProjection = groq`
  studentPhoto {
    asset->{
      _id,
      url,
      metadata { dimensions }
    },
    hotspot,
    crop
  }
`

export const homepageAchieversQuery = groq`
{
  "section": *[_type == "achieversSection"][0] {
    sectionTitle,
    sectionSubtitle,
    homepageLimit
  },
  "achievers": *[
    _type == "achiever"
    && featured == true
    && published == true
  ] | order(priority desc) {
    _id,
    studentName,
    ${achieverImageProjection},
    exam,
    headline,
    scoreLabel,
    scoreValue,
    examYear
  }
}
`

export const allAchieversQuery = groq`
*[_type == "achiever" && published == true]
| order(exam asc, scoreValue desc) {
  _id,
  studentName,
  ${achieverImageProjection},
  exam,
  headline,
  scoreLabel,
  scoreValue,
  examYear,
  featured
}
`

// ============================================================
// 3. Faculty
// ============================================================
export const homepageFacultyQuery = groq`
{
  "section": *[_type == "facultySection"][0] {
    sectionBadge,
    sectionTitle,
    sectionSubtitle,
    homepageLimit
  },
  "faculty": *[
    _type == "facultyMember"
    && featured == true
    && published == true
  ] | order(displayOrder asc) {
    _id,
    fullName,
    photo ${imageProjection},
    facultyType,
    department,
    designation,
    experienceYears,
    description
  }
}
`

export const allFacultyQuery = groq`
*[_type == "facultyMember" && published == true]
| order(displayOrder asc) {
  _id,
  fullName,
  photo ${imageProjection},
  facultyType,
  department,
  designation,
  experienceYears,
  description,
  featured
}
`

// ============================================================
// 4. Testimonials
// ============================================================
export const homepageTestimonialsQuery = groq`
{
  "section": *[_type == "testimonialsSection"][0] {
    badge,
    title,
    subtitle,
    ratingText,
    reviewsCountText
  },
  "testimonials": *[
    _type == "testimonial"
    && featured == true
    && published == true
  ] | order(displayOrder asc) {
    _id,
    name,
    role,
    photo ${imageProjection},
    rating,
    quote
  }
}
`

// ============================================================
// 5. Contact Information
// ============================================================
export const contactInformationQuery = groq`
*[_type == "contactInformation"][0] {
  address,
  googleMapsUrl,
  phoneNumber,
  phoneLink,
  whatsappNumber,
  email,
  officeHoursWeekdays,
  officeHoursSunday,
  programs
}
`

// ============================================================
// 6. Footer Settings
// ============================================================
export const footerSettingsQuery = groq`
*[_type == "footerSettings"][0] {
  footerDescription,
  "quickLinks": quickLinks[] { label, href },
  "courses": courses[] { label, href },
  address,
  phone,
  phoneLink,
  email,
  whatsappUrl,
  instagramUrl,
  copyrightText,
  privacyPolicyUrl,
  termsUrl
}
`

// ============================================================
// TypeScript types
// ============================================================

export interface SanityImageAsset {
  _id: string
  url: string
  metadata?: { dimensions?: { width: number; height: number } }
}

export interface SanityImage {
  asset: SanityImageAsset
  hotspot?: { x: number; y: number; height: number; width: number }
  crop?: { top: number; bottom: number; left: number; right: number }
}

// Hero
export interface HeroStatistic {
  value: string
  label: string
}

export interface HeroPoster {
  image: SanityImage
  altText: string
  priority: number
}

export interface HeroSection {
  badgeText: string
  headingLine1: string
  highlightLine2: string
  headingLine3: string
  highlightLine4: string
  description: string
  primaryButtonText: string
  primaryButtonUrl: string
  secondaryButtonText: string
  secondaryButtonUrl: string
  statistics: HeroStatistic[]
  heroPosters: HeroPoster[]
  announcementMarquee: string[]
}

// Achievers
export interface AchieversSection {
  sectionTitle: string | null
  sectionSubtitle: string | null
  homepageLimit: number | null
}

export interface Achiever {
  _id: string
  studentName: string
  studentPhoto: SanityImage
  exam: 'jee' | 'neet' | 'mhtcet' | 'boards'
  headline: string
  scoreLabel: string
  scoreValue: number
  examYear: number
  featured?: boolean
}

export interface HomepageAchieversData {
  section: AchieversSection | null
  achievers: Achiever[]
}

// Faculty
export interface FacultySection {
  sectionBadge: string | null
  sectionTitle: string | null
  sectionSubtitle: string | null
  homepageLimit: number | null
}

export interface FacultyMember {
  _id: string
  fullName: string
  photo: SanityImage | null
  facultyType: 'teaching' | 'nonTeaching'
  department: string
  designation: string
  experienceYears: number
  description: string
  featured?: boolean
}

export interface HomepageFacultyData {
  section: FacultySection | null
  faculty: FacultyMember[]
}

// Testimonials
export interface TestimonialsSection {
  badge: string | null
  title: string | null
  subtitle: string | null
  ratingText: string | null
  reviewsCountText: string | null
}

export interface Testimonial {
  _id: string
  name: string
  role: string
  photo: SanityImage | null
  rating: number
  quote: string
}

export interface HomepageTestimonialsData {
  section: TestimonialsSection | null
  testimonials: Testimonial[]
}

// Contact
export interface ContactInformation {
  address: string
  googleMapsUrl: string | null
  phoneNumber: string
  phoneLink: string
  whatsappNumber: string
  email: string
  officeHoursWeekdays: string
  officeHoursSunday: string
  programs: string[]
}

// Footer
export interface FooterLink {
  label: string
  href: string
}

export interface FooterSettings {
  footerDescription: string
  quickLinks: FooterLink[]
  courses: FooterLink[]
  address: string
  phone: string
  phoneLink: string
  email: string
  whatsappUrl: string
  instagramUrl: string
  copyrightText: string
  privacyPolicyUrl: string
  termsUrl: string
}
