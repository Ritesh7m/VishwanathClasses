import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Inter } from 'next/font/google'
import './globals.css'
import SmoothScroll from '@/components/smooth-scroll'

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: '--font-plus-jakarta',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Coaching Classes in Ghatkopar West, Mumbai | Vishwanath Classes',
  description:
    'Vishwanath Classes in Ghatkopar West, Mumbai offers premium academic coaching for Class IX, X, XI, and XII (CBSE & SSC Board). Expert Maths Tuition and Science Classes by proven faculty with 32+ years of excellence.',
  keywords: 'Coaching Classes Ghatkopar, Maths Tuition Mumbai, Science Classes Mumbai, SSC Coaching Ghatkopar, CBSE Classes Mumbai, Class 9/10 Coaching, Vishwanath Classes Mumbai',
  alternates: {
    canonical: 'https://vishwanathclasses.com',
  },
  generator: 'next.js',
  icons: {
    icon: [
      {
        url: '/images/logo_vishwanath_svg.svg',
        type: 'image/svg+xml',
      },
      {
        url: '/images/logo_vishwanath.jpeg',
        type: 'image/jpeg',
      },
    ],
    apple: '/images/logo_vishwanath.jpeg',
  },
  openGraph: {
    title: 'Coaching Classes in Ghatkopar West, Mumbai | Vishwanath Classes',
    description: 'Premier coaching for CBSE & SSC (Class 9th to 12th). 32+ years of excellence in Maths Tuition & Science Classes in Ghatkopar, Mumbai.',
    url: 'https://vishwanathclasses.com',
    siteName: 'Vishwanath Classes',
    images: [
      {
        url: 'https://vishwanathclasses.com/images/logo_vishwanath.jpeg',
        width: 1200,
        height: 630,
        alt: 'Vishwanath Classes Logo',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Coaching Classes in Ghatkopar West, Mumbai | Vishwanath Classes',
    description: 'Premier coaching for CBSE & SSC (Class 9th to 12th). 32+ years of excellence in Maths Tuition & Science Classes in Ghatkopar, Mumbai.',
    images: ['https://vishwanathclasses.com/images/logo_vishwanath.jpeg'],
  },
}

const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://vishwanathclasses.com/#localbusiness",
    "name": "Vishwanath Classes",
    "image": "https://vishwanathclasses.com/images/logo_vishwanath.jpeg",
    "telephone": "+919594739801",
    "email": "vishwanathclasses1992@gmail.com",
    "url": "https://vishwanathclasses.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "C-3, Sahakar Housing Society, Shivaji Nagar, Asalpha Link Road, Ghatkopar West",
      "addressLocality": "Mumbai",
      "addressRegion": "Maharashtra",
      "postalCode": "400084",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 19.0963,
      "longitude": 72.9015
    },
    "priceRange": "$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "08:00",
        "closes": "20:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Sunday",
        "opens": "10:00",
        "closes": "18:00"
      }
    ],
    "sameAs": [
      "https://www.facebook.com/vishwanathclasses",
      "https://www.instagram.com/vishwanathclasses_official?igsh=emd6aTJma2dxaTJn"
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": "https://vishwanathclasses.com/#organization",
    "name": "Vishwanath Classes",
    "url": "https://vishwanathclasses.com",
    "logo": "https://vishwanathclasses.com/images/logo_vishwanath.jpeg",
    "description": "32+ years of academic excellence. Premium coaching for Class IX, X, XI, XII (CBSE/SSC) with expert faculty and proven results in Mumbai.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "C-3, Sahakar Housing Society, Shivaji Nagar, Asalpha Link Road, Ghatkopar West",
      "addressLocality": "Mumbai",
      "addressRegion": "Maharashtra",
      "postalCode": "400084",
      "addressCountry": "IN"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Where is Vishwanath Classes located in Ghatkopar West?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Vishwanath Classes is located at C-3, Sahakar Housing Society, Shivaji Nagar, Asalpha Link Road, Ghatkopar West, Mumbai - 400084."
        }
      },
      {
        "@type": "Question",
        "name": "Which classes and boards do you teach?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We provide coaching for Class IX, X, XI, and XII covering both CBSE and SSC boards, specializing in Maths and Science."
        }
      },
      {
        "@type": "Question",
        "name": "How can I book a free demo coaching class?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can book a free demo session via the Book Free Demo form on our website or by calling us directly at 95947 39801."
        }
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Vishwanath Classes Coaching Services",
    "image": "https://vishwanathclasses.com/images/logo_vishwanath.jpeg",
    "description": "Premium coaching classes for CBSE & SSC Board (Class 9th-12th), JEE prep, and NEET prep in Ghatkopar, Mumbai.",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "bestRating": "5",
      "worstRating": "1",
      "ratingCount": "2000"
    }
  }
]

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-[#F8F7F4]">
        <SmoothScroll />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
        />
      </body>
    </html>
  )
}
