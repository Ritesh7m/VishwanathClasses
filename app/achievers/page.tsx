'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import FloatingActions from '@/components/floating-actions'
import { sanityClient } from '@/lib/sanity.client'
import { urlFor } from '@/lib/sanity.image'
import { allAchieversQuery, type Achiever } from '@/lib/queries'

// ---------------------------------------------------------------------------
// Fallback static data (used while Sanity has no published documents yet)
// ---------------------------------------------------------------------------
const FALLBACK_STARS: Achiever[] = [
  { _id: 'f1', studentName: 'Atharva Shinde',   headline: '80%ile JEE Mains 2026', exam: 'jee',    scoreLabel: 'Percentile', scoreValue: 80.0, examYear: 2026, studentPhoto: null as any },
  { _id: 'f2', studentName: 'Meet Vaishy',       headline: 'JEE 99.9 Percentile',   exam: 'jee',    scoreLabel: 'Percentile', scoreValue: 99.9, examYear: 2026, studentPhoto: null as any },
  { _id: 'f3', studentName: 'Yash Singh',        headline: 'SSC Board Topper',       exam: 'boards', scoreLabel: 'Percentage', scoreValue: 98.2, examYear: 2026, studentPhoto: null as any },
  { _id: 'f4', studentName: 'Ashutosh',          headline: 'JEE AIR 310',            exam: 'jee',    scoreLabel: 'Percentile', scoreValue: 99.4, examYear: 2026, studentPhoto: null as any },
  { _id: 'f5', studentName: 'Atharva Kondekar',  headline: 'JEE AIR 542',            exam: 'jee',    scoreLabel: 'Percentile', scoreValue: 99.1, examYear: 2026, studentPhoto: null as any },
  { _id: 'f6', studentName: 'Veer Jamdar',       headline: 'SSC Board Topper',       exam: 'boards', scoreLabel: 'Percentage', scoreValue: 97.8, examYear: 2026, studentPhoto: null as any },
  { _id: 'f7', studentName: 'Sanjita Shukla',    headline: 'SSC Board Topper',       exam: 'boards', scoreLabel: 'Percentage', scoreValue: 97.4, examYear: 2026, studentPhoto: null as any },
  { _id: 'f8', studentName: 'Truptimayee Behera',headline: 'SSC Board Topper',       exam: 'boards', scoreLabel: 'Percentage', scoreValue: 97.0, examYear: 2026, studentPhoto: null as any },
  { _id: 'f9', studentName: 'Bhola Mahanta',     headline: 'SSC Board Topper',       exam: 'boards', scoreLabel: 'Percentage', scoreValue: 96.8, examYear: 2026, studentPhoto: null as any },
  { _id: 'f10',studentName: 'Rohit Verma',       headline: 'SSC Board Topper',       exam: 'boards', scoreLabel: 'Percentage', scoreValue: 96.5, examYear: 2026, studentPhoto: null as any },
]

const FALLBACK_IMAGES = [
  '/images/jee1.jpeg', '/images/jee2.jpeg', '/images/ssc1.jpeg', '/images/jee3.jpeg',
  '/images/jee4.jpeg', '/images/ssc2.jpeg', '/images/ssc3.jpeg', '/images/ssc4.jpeg',
  '/images/ssc5.jpeg', '/images/ssc6.jpeg',
]

// ---------------------------------------------------------------------------
// Tab → exam value mapping
// ---------------------------------------------------------------------------
const TABS = [
  { label: 'All',     value: 'all' },
  { label: 'JEE',     value: 'jee' },
  { label: 'NEET',    value: 'neet' },
  { label: 'MHT-CET', value: 'mhtcet' },
  { label: 'Boards',  value: 'boards' },
]

const EXAM_LABEL: Record<string, string> = {
  jee: 'JEE',
  neet: 'NEET',
  mhtcet: 'MHT-CET',
  boards: 'Boards',
}

const EXAM_BADGE_COLOR: Record<string, string> = {
  jee:    '#FEF08A',
  neet:   '#BBF7D0',
  mhtcet: '#FDE68A',
  boards: '#BFDBFE',
}

export default function AchieversPage() {
  const [activeTab, setActiveTab] = useState('all')
  const [achievers, setAchievers] = useState<Achiever[]>([])
  const [loading, setLoading] = useState(true)
  const [useFallback, setUseFallback] = useState(false)

  useEffect(() => {
    sanityClient
      .fetch<Achiever[]>(allAchieversQuery)
      .then((res) => {
        if (res && res.length > 0) {
          setAchievers(res)
          setUseFallback(false)
        } else {
          setAchievers(FALLBACK_STARS)
          setUseFallback(true)
        }
      })
      .catch(() => {
        setAchievers(FALLBACK_STARS)
        setUseFallback(true)
      })
      .finally(() => setLoading(false))
  }, [])

  // Client-side filtering by exam
  const filteredAchievers =
    activeTab === 'all'
      ? achievers
      : achievers.filter((a) => a.exam === activeTab)

  // Count per tab for badge display
  const countFor = (tab: string) =>
    tab === 'all'
      ? achievers.length
      : achievers.filter((a) => a.exam === tab).length

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main style={{ padding: '7rem 0', background: '#F8F7F4' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>

          {/* Page Header */}
          <motion.div
            style={{ textAlign: 'center', marginBottom: '4rem' }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.25rem' }}>
              <span className="gold-badge">
                <span className="gold-dot" />
                Hall of Fame
              </span>
            </div>
            <h1
              style={{
                fontFamily: "'Plus Jakarta Sans', Inter, sans-serif",
                fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                fontWeight: 800,
                color: '#0F172A',
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                margin: '0 0 1rem',
              }}
            >
              Our Proud Achievers
            </h1>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '1.125rem',
                lineHeight: 1.65,
                color: '#64748B',
                maxWidth: '560px',
                margin: '0 auto 2.5rem',
              }}
            >
              Excellence is not an act, but a habit. Discover our students&apos; stellar performances in JEE, NEET, MHT-CET and Board Exams.
            </p>

            {/* Category Tabs */}
            <div
              role="tablist"
              aria-label="Filter Achievers by Category"
              style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.625rem' }}
            >
              {TABS.map((tab) => {
                const count = countFor(tab.value)
                const isActive = activeTab === tab.value
                return (
                  <button
                    key={tab.value}
                    id={`tab-${tab.value}`}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.value)}
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.875rem',
                      fontWeight: 700,
                      padding: '0.5rem 1.25rem',
                      borderRadius: '0px',
                      border: '2px solid #0F172A',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease-in-out',
                      background: isActive ? '#C9A227' : '#FFFFFF',
                      color: '#0F172A',
                      borderColor: '#0F172A',
                      boxShadow: isActive ? '3.5px 3.5px 0px 0px #0F172A' : '1.5px 1.5px 0px 0px #0F172A',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                    }}
                  >
                    {tab.label}
                    {count > 0 && (
                      <span
                        style={{
                          background: '#0F172A',
                          color: '#FFFFFF',
                          fontSize: '0.65rem',
                          fontWeight: 800,
                          borderRadius: '3px',
                          padding: '0.1rem 0.35rem',
                          lineHeight: 1.4,
                        }}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </motion.div>

          {/* Achievers Gallery Grid */}
          {loading ? (
            <div className="achievers-grid">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  style={{
                    background: '#E2E8F0',
                    border: '3.5px solid #0F172A',
                    borderRadius: '8px',
                    boxShadow: '6px 6px 0px 0px #0F172A',
                    aspectRatio: '1/1.2',
                    animation: 'skeleton-pulse 1.5s ease-in-out infinite',
                    animationDelay: `${i * 0.08}s`,
                  }}
                />
              ))}
            </div>
          ) : filteredAchievers.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '4rem 1rem',
                fontFamily: 'Inter, sans-serif',
                color: '#64748B',
              }}
            >
              <p style={{ fontSize: '1.125rem', fontWeight: 600 }}>
                No achievers found for this category yet.
              </p>
              <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
                Check back soon or add achievers via the CMS.
              </p>
            </div>
          ) : (
            <div className="achievers-grid">
              {filteredAchievers.map((star, index) => {
                const imgSrc: string =
                  star.studentPhoto?.asset
                    ? urlFor(star.studentPhoto).width(600).height(600).fit('crop').auto('format').url()
                    : FALLBACK_IMAGES[index % FALLBACK_IMAGES.length]

                const examLabel = EXAM_LABEL[star.exam] ?? star.exam?.toUpperCase()
                const badgeColor = EXAM_BADGE_COLOR[star.exam] ?? '#E2E8F0'

                return (
                  <motion.div
                    key={star._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                      delay: (index % 8) * 0.05,
                    }}
                    whileHover={{
                      y: -5,
                      x: -5,
                      boxShadow: '10px 10px 0px 0px #0F172A',
                    }}
                    className="achiever-card"
                    style={{
                      background: '#FFFFFF',
                      border: '3.5px solid #0F172A',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      boxShadow: '6px 6px 0px 0px #0F172A',
                      position: 'relative',
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%',
                    }}
                  >
                    {/* Image Container */}
                    <div style={{ position: 'relative', width: '100%', aspectRatio: '1/1', background: '#F1F5F9' }}>
                      <Image
                        src={imgSrc}
                        alt={star.studentName}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                        style={{ objectFit: 'cover', objectPosition: 'top center' }}
                        loading="lazy"
                      />
                      {/* Category Badge overlay */}
                      <span
                        style={{
                          position: 'absolute',
                          top: '0.75rem',
                          right: '0.75rem',
                          background: badgeColor,
                          color: '#0F172A',
                          border: '2px solid #0F172A',
                          borderRadius: '4px',
                          padding: '0.25rem 0.5rem',
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '0.7rem',
                          fontWeight: 800,
                          boxShadow: '1.5px 1.5px 0px 0px #0F172A',
                        }}
                      >
                        {examLabel}
                      </span>
                    </div>

                    {/* Content details */}
                    <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flexGrow: 1, borderTop: '3px solid #0F172A' }}>
                      <h3
                        style={{
                          fontFamily: "'Plus Jakarta Sans', Inter, sans-serif",
                          fontSize: '1.125rem',
                          fontWeight: 800,
                          color: '#0F172A',
                          margin: '0 0 0.25rem',
                          lineHeight: 1.2,
                        }}
                      >
                        {star.studentName}
                      </h3>
                      <p
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          color: '#C9A227',
                          margin: '0 0 0.5rem',
                        }}
                      >
                        {star.headline}
                      </p>

                      {star.scoreValue != null && (
                        <div style={{ marginTop: 'auto', paddingTop: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', fontWeight: 650, color: '#64748B' }}>
                            {star.scoreLabel || 'Score'}:
                          </span>
                          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9375rem', fontWeight: 800, color: '#0F172A' }}>
                            {star.scoreValue}
                            {star.exam === 'jee' || star.exam === 'neet' ? '%ile' : '%'}
                          </span>
                        </div>
                      )}

                      {star.examYear && (
                        <div style={{ marginTop: '0.35rem', display: 'flex', justifyContent: 'flex-end' }}>
                          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', fontWeight: 600, color: '#94A3B8' }}>
                            {star.examYear}
                          </span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}

        </div>
      </main>

      <Footer />
      <FloatingActions />

      <style>{`
        .achievers-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.25rem;
        }
        @media (min-width: 640px) {
          .achievers-grid { grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
        }
        @media (min-width: 768px) {
          .achievers-grid { grid-template-columns: repeat(3, 1fr); gap: 1.75rem; }
        }
        @media (min-width: 1024px) {
          .achievers-grid { grid-template-columns: repeat(4, 1fr); gap: 2rem; }
        }
        @keyframes skeleton-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }
      `}</style>
    </div>
  )
}
