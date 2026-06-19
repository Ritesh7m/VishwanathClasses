# Vishwanath Classes — Sanity CMS Migration Plan

## Objective

Integrate Sanity CMS into the existing Next.js website without changing the current UI, styling, routes, animations, or user experience.

The CMS must be:

* Simple for non-technical admins
* Descriptive and easy to navigate
* Structured around existing website sections
* Flexible enough for future content updates
* Safe to maintain without developer intervention

Do not redesign any components.

Do not refactor working UI unnecessarily.

Replace hardcoded data with CMS-driven data only.

---

# General Rules

## Must Do

* Keep all existing layouts unchanged.
* Preserve all routes.
* Preserve all styling.
* Preserve all animations.
* Preserve all filtering logic.
* Preserve all buttons and links.
* Preserve all responsive behavior.

## Must Not Do

* No UI redesign.
* No component rewrites unless required.
* No CSS changes unless required for dynamic content.
* No new dependencies unless necessary.
* No overengineering.
* No generic page builder approach.
* No portable text unless long-form content is needed.
* No nested objects when simple fields work.

---

# Existing Sections to Migrate

1. Hero Section
2. Achievers Section
3. Faculty Section
4. Testimonials Section
5. Contact Information
6. Footer Information
7. Site Announcements

---

# CMS Information Architecture

Create these top-level document types:

* Hero Section
* Achievers Section Settings
* Achiever
* Faculty Section Settings
* Faculty Member
* Testimonials Section Settings
* Testimonial
* Contact Information
* Footer Settings

Use intuitive titles and field descriptions.

Use field groups where helpful.

Use validation rules.

Use initial values.

---

# 1. Hero Section

## Schema Name

heroSection

## Document Type

Singleton document.

Only one document should exist.

## Fields

### Badge Text

Example:

"Since 1992 · 32+ Years of Excellence"

### Heading Line 1

Example:

"Ignite Your"

### Highlight Line 2

Example:

"Potential."

### Heading Line 3

Example:

"Achieve"

### Highlight Line 4

Example:

"Excellence."

### Description

Textarea.

### Primary Button Text

Example:

"Book Free Demo"

### Primary Button URL

### Secondary Button Text

Example:

"Explore Courses"

### Secondary Button URL

### Statistics Array

Maximum: 4 items.

Each item:

* label
* value

Examples:

* 32+ / Years of Trust
* 38+ / Students 90%+
* 1000+ / Mentored

### Hero Posters

Optional.

Maximum: 4 images.

Purpose:

Right-side rotating/horizontal hero posters.

Each item:

* image
* altText
* priority

Sort by priority ascending.

### Announcement Marquee

Array of strings.

Examples:

* Admissions open for batch 2026–27
* Congratulations to AIR 15
* New NEET batch starting soon

Optional.

---

# 2. Achievers

Already implemented.

Review implementation only.

## Required Filters

* JEE
* NEET
* MHT-CET
* Boards

No custom values allowed.

Use enum radio buttons.

Homepage:

Show featured achievers only.

Results page:

Show all published achievers.

Keep existing filtering UI.

---

# 3. Faculty Section

## Schema Types

### facultySection

Singleton.

### facultyMember

Collection.

---

## Faculty Section Fields

### Section Badge

Example:

"The Team"

### Section Title

### Section Subtitle

### Homepage Limit

Default: 4

---

## Faculty Member Fields

### Full Name

### Photo (optional)

### Faculty Type

Radio:

* teaching
* nonTeaching

### Department

Dropdown.

Teaching:

* Physics
* Chemistry
* Biology
* Mathematics

Non-teaching:

* Administration
* Counseling
* Reception
* IT & Systems

### Designation

Examples:

* Founder & Head of Physics
* Academic Counselor

### Experience Years

Numeric.

Example:

25

Display format remains:

"25+ Years"

### Description

Short text.

### Featured on Homepage

Boolean.

### Display Order

Number.

### Published

Boolean.

---

## Faculty Rules

Homepage:

Show featured faculty only.

View Faculty page:

Show all published faculty.

Tabs:

* Teaching Faculty
* Non-Teaching Staff

Keep existing UI.

Keep existing filtering.

No UI changes.

---

# 4. Testimonials

## Schema Types

### testimonialsSection

Singleton.

### testimonial

Collection.

---

## Testimonials Section Fields

### Badge

### Title

### Subtitle

### Rating Text

Example:

"4.9/5"

### Reviews Count Text

Example:

"2,000+ Reviews"

---

## Testimonial Fields

### Name

### Role

Examples:

* IIT Bombay 2023
* Parent of Riya Sharma

### Photo (optional)

### Rating

1–5

### Quote

Textarea.

### Featured

Boolean.

### Display Order

Number.

### Published

Boolean.

---

## Rules

Homepage:

Show featured testimonials only.

Keep existing layout.

No carousel redesign.

No UI changes.

---

# 5. Contact Information

## Schema Name

contactInformation

Singleton.

Admin should only manage contact details.

Do not CMS-enable the form itself.

---

## Fields

### Address

Textarea.

### Google Maps URL

### Phone Number

### WhatsApp Number

### Email

### Office Hours Weekdays

### Office Hours Sunday

### Programs Dropdown

Array of strings.

Examples:

* JEE Advanced
* NEET UG
* MHT-CET
* Foundation 8–10

Used in contact form select.

---

## Rules

Existing form logic remains unchanged.

Only contact details become dynamic.

No UI changes.

---

# 6. Footer Settings

## Schema Name

footerSettings

Singleton.

---

## Fields

### Footer Description

### Quick Links

Array:

* label
* href

### Courses

Array:

* label
* href

### Address

### Phone

### Email

### WhatsApp URL

### Instagram URL

### Copyright Text

### Privacy Policy URL

### Terms URL

---

## Rules

Keep footer layout unchanged.

Only replace hardcoded values.

---

# Sanity Studio UX Requirements

Use clear titles.

Examples:

* Hero Section
* Faculty Members
* Contact Information

Avoid technical naming.

Add field descriptions.

Use:

* radio buttons
* dropdowns
* initial values
* validation

Use orderable numeric fields.

Group fields logically.

Example:

Hero Section:

* Content
* Buttons
* Statistics
* Posters
* Announcements

Faculty:

* Basic Info
* Classification
* Homepage Settings

Do not expose unnecessary fields.

---

# Queries

Create:

* lib/queries.ts

Organize queries by section.

Examples:

* heroSectionQuery
* homepageFacultyQuery
* allFacultyQuery
* homepageTestimonialsQuery
* contactInformationQuery
* footerSettingsQuery

---

# Images

Use:

* @sanity/image-url

Use existing image rendering components.

Do not change image UI.

---

# Loading States

Keep existing loading behavior.

Add empty states where needed.

Do not fall back to hardcoded mock data.

CMS must be the single source of truth.

---

# Validation Checklist

Before completing implementation:

* Studio loads without errors
* All schemas visible
* Homepage renders CMS data
* Faculty tabs work
* Achiever tabs work
* Testimonials render correctly
* Contact details update dynamically
* Footer updates dynamically
* Hero posters render correctly
* Marquee announcements render correctly
* npm run build passes
* No console errors
* No hydration errors
* No TypeScript errors

---

# Final Deliverable

The final result must allow a non-technical admin to:

* Add achievers
* Add faculty
* Add testimonials
* Change hero content
* Change marquee announcements
* Update posters
* Update contact details
* Update footer details

without developer assistance and without changing any code.
