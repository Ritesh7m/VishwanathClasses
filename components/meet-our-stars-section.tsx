'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { sanityClient } from '@/lib/sanity.client'
import { urlFor } from '@/lib/sanity.image'
import {
  homepageAchieversQuery,
  type HomepageAchieversData,
  type Achiever,
} from '@/lib/queries'

// ---------------------------------------------------------------------------
// Fallback data shown while Sanity data loads or if none exists yet
// ---------------------------------------------------------------------------
const FALLBACK_STARS = [
  { _id: 'f1', studentName: 'Atharva Shinde',    headline: '80%ile JEE Mains 2026', exam: 'jee',    scoreLabel: 'Percentile', scoreValue: 80.0, examYear: 2026, studentPhoto: null },
  { _id: 'f2', studentName: 'Meet Vaishy',        headline: 'JEE 99.9 Percentile',   exam: 'jee',    scoreLabel: 'Percentile', scoreValue: 99.9, examYear: 2026, studentPhoto: null },
  { _id: 'f3', studentName: 'Yash Singh',         headline: 'SSC Board Topper',       exam: 'boards', scoreLabel: 'Percentage', scoreValue: 98.2, examYear: 2026, studentPhoto: null },
  { _id: 'f4', studentName: 'Ashutosh',           headline: 'JEE AIR 310',            exam: 'jee',    scoreLabel: 'Percentile', scoreValue: 99.4, examYear: 2026, studentPhoto: null },
  { _id: 'f5', studentName: 'Atharva Kondekar',   headline: 'JEE AIR 542',            exam: 'jee',    scoreLabel: 'Percentile', scoreValue: 99.1, examYear: 2026, studentPhoto: null },
] as any[]

// ---------------------------------------------------------------------------
// Fallback static images (local) keyed by index
// ---------------------------------------------------------------------------
const FALLBACK_IMAGES = [
  '/images/jee1.jpeg',
  '/images/jee2.jpeg',
  '/images/ssc1.jpeg',
  '/images/jee3.jpeg',
  '/images/jee4.jpeg',
]

const EXAM_LABEL: Record<string, string> = {
  jee: 'JEE',
  neet: 'NEET',
  mhtcet: 'MHT-CET',
  boards: 'Boards',
}

const categories = ['All', 'JEE', 'NEET', 'MHT-CET', 'Boards']

const EXAM_FILTER: Record<string, string> = {
  JEE: 'jee',
  NEET: 'neet',
  'MHT-CET': 'mhtcet',
  Boards: 'boards',
}

export default function MeetOurStarsSection() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [data, setData] = useState<HomepageAchieversData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    sanityClient
      .fetch<HomepageAchieversData>(homepageAchieversQuery)
      .then((res) => setData(res))
      .catch(() => setData(null))
      .finally(() => setLoading(false))
  }, [])

  // Resolve display data
  const rawAchievers: any[] =
    data && data.achievers && data.achievers.length > 0
      ? data.achievers
      : FALLBACK_STARS

  const homepageLimit = data?.section?.homepageLimit ?? 5
  const sectionTitle = data?.section?.sectionTitle ?? 'Meet Our Stars'
  const sectionSubtitle =
    data?.section?.sectionSubtitle ??
    "Results that speak louder than words. Our students' consistent success."

  // Client-side filter
  const filteredAchievers =
    activeCategory === 'All'
      ? rawAchievers
      : rawAchievers.filter(
          (a) => a.exam === EXAM_FILTER[activeCategory]
        )

  // Slice to homepage limit
  const displayedStars = filteredAchievers.slice(0, homepageLimit)

  return (
    <section id="results" style={{ padding: '7rem 0', background: '#F8F7F4' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>

        {/* Section Header */}
        <motion.div
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.25rem' }}>
            <span className="gold-badge">
              <span className="gold-dot" />
              Our Achievers
            </span>
          </div>
          <h2
            style={{
              fontFamily: "'Plus Jakarta Sans', Inter, sans-serif",
              fontSize: 'clamp(2rem, 4vw, 2.75rem)',
              fontWeight: 800,
              color: '#0F172A',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              margin: '0 0 1rem',
            }}
          >
            {sectionTitle}
          </h2>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '1.0625rem',
              lineHeight: 1.65,
              color: '#64748B',
              maxWidth: '480px',
              margin: '0 auto 2rem',
            }}
          >
            {sectionSubtitle}
          </p>

          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter Achievers by Category"
            style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.625rem' }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.875rem',
                  fontWeight: 700,
                  padding: '0.5rem 1.25rem',
                  borderRadius: '0px',
                  border: '2px solid #0F172A',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease-in-out',
                  background: activeCategory === cat ? '#C9A227' : '#FFFFFF',
                  color: '#0F172A',
                  borderColor: '#0F172A',
                  boxShadow: activeCategory === cat ? '3.5px 3.5px 0px 0px #0F172A' : '1.5px 1.5px 0px 0px #0F172A',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Bento Grid */}
        {loading ? (
          /* Skeleton placeholders while loading */
          <div id="achievers-grid" className="bento-grid">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                style={{
                  background: '#E2E8F0',
                  border: '3.5px solid #0F172A',
                  borderRadius: '8px',
                  boxShadow: '6px 6px 0px 0px #0F172A',
                  aspectRatio: '1/1',
                  gridColumn: i === 0 ? 'span 2' : 'span 1',
                  gridRow: i === 0 ? 'span 2' : 'span 1',
                  animation: 'pulse 1.5s ease-in-out infinite',
                }}
              />
            ))}
          </div>
        ) : (
          <div id="achievers-grid" className="bento-grid">
            {displayedStars.map((star: any, index: number) => {
              const isFeatured = index === 0
              // Resolve image: Sanity CDN or local fallback
              const imgSrc: string =
                star.studentPhoto?.asset
                  ? urlFor(star.studentPhoto).width(800).height(800).fit('crop').auto('format').url()
                  : FALLBACK_IMAGES[index % FALLBACK_IMAGES.length]

              const examLabel = EXAM_LABEL[star.exam] ?? star.exam?.toUpperCase()

              return (
                <motion.div
                  key={star._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
                    delay: (index % 5) * 0.05,
                  }}
                  whileHover={{
                    y: -4,
                    x: -4,
                    boxShadow: '10px 10px 0px 0px #0F172A',
                  }}
                  className="bento-star"
                  style={{
                    background: '#FFFFFF',
                    border: '3.5px solid #0F172A',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    boxShadow: '6px 6px 0px 0px #0F172A',
                    position: 'relative',
                    aspectRatio: '1/1',
                    gridColumn: isFeatured ? 'span 2' : 'span 1',
                    gridRow: isFeatured ? 'span 2' : 'span 1',
                  }}
                >
                  <Image
                    src={imgSrc}
                    alt={star.studentName}
                    fill
                    sizes={isFeatured ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw'}
                    style={{ objectFit: 'cover', objectPosition: 'top center' }}
                    loading="lazy"
                  />
                  {/* Exam badge */}
                  <span
                    style={{
                      position: 'absolute',
                      top: '0.75rem',
                      right: '0.75rem',
                      background: star.exam === 'jee' ? '#FEF08A' : star.exam === 'neet' ? '#BBF7D0' : '#BFDBFE',
                      color: '#0F172A',
                      border: '2px solid #0F172A',
                      borderRadius: '4px',
                      padding: '0.2rem 0.5rem',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.65rem',
                      fontWeight: 800,
                      boxShadow: '1.5px 1.5px 0px 0px #0F172A',
                      textTransform: 'uppercase',
                    }}
                  >
                    {examLabel}
                  </span>
                </motion.div>
              )
            })}
          </div>
        )}

        {/* View All Button */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3rem' }}>
          <Link
            href="/achievers"
            className="btn-gold"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
          >
            View All Achievers
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ transform: 'rotate(-90deg)', transition: 'transform 0.2s ease' }}
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </Link>
        </div>
      </div>

      <style>{`
        .bento-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }
        .bento-star {
          position: relative;
          width: 100%;
        }
        @media (min-width: 768px) {
          .bento-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 1.5rem;
          }
        }
        @media (min-width: 1024px) {
          .bento-grid {
            grid-template-columns: repeat(4, 1fr);
            gap: 1.75rem;
          }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </section>
  )
}
