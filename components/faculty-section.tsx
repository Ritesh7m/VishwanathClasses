'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { sanityClient } from '@/lib/sanity.client'
import {
  homepageFacultyQuery,
  type HomepageFacultyData,
  type FacultyMember,
} from '@/lib/queries'

const SUBJECT_COLORS: Record<string, { bg: string; color: string }> = {
  Physics:        { bg: '#FEF08A', color: '#0F172A' },
  Biology:        { bg: '#BBF7D0', color: '#0F172A' },
  Mathematics:    { bg: '#BFDBFE', color: '#0F172A' },
  Chemistry:      { bg: '#FBCFE8', color: '#0F172A' },
  Administration: { bg: '#E2E8F0', color: '#0F172A' },
  Counseling:     { bg: '#FDE047', color: '#0F172A' },
  'IT & Systems': { bg: '#BFDBFE', color: '#0F172A' },
  Reception:      { bg: '#FED7AA', color: '#0F172A' },
}

export default function FacultySection() {
  const [data, setData] = useState<HomepageFacultyData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    sanityClient
      .fetch<HomepageFacultyData>(homepageFacultyQuery)
      .then(setData)
      .catch(() => setData(null))
      .finally(() => setLoading(false))
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.15 },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  }

  const badge    = data?.section?.sectionBadge  ?? 'The Team'
  const title    = data?.section?.sectionTitle   ?? 'Our Expert Faculty'
  const subtitle = data?.section?.sectionSubtitle ?? 'Learn from the masters who have shaped thousands of careers.'
  const limit    = data?.section?.homepageLimit  ?? 4
  const faculty: FacultyMember[] = (data?.faculty ?? []).slice(0, limit)

  return (
    <section id="faculty" style={{ padding: '7rem 0', background: '#FFFFFF' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>

        {/* Section Header */}
        <motion.div
          style={{ textAlign: 'center', marginBottom: '4rem' }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.25rem' }}>
            <span className="gold-badge">
              <span className="gold-dot" />
              {badge}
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
            {title}
          </h2>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '1.0625rem',
              lineHeight: 1.65,
              color: '#64748B',
              maxWidth: '440px',
              margin: '0 auto',
            }}
          >
            {subtitle}
          </p>
        </motion.div>

        {/* Faculty Grid */}
        {loading ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: '2rem',
            }}
          >
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                style={{
                  height: '280px',
                  background: '#E2E8F0',
                  border: '3.5px solid #0F172A',
                  borderRadius: '8px',
                  boxShadow: '6px 6px 0px 0px #0F172A',
                  animation: 'skeleton-pulse 1.5s ease-in-out infinite',
                  animationDelay: `${i * 0.1}s`,
                }}
              />
            ))}
          </div>
        ) : (
          <motion.div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: '2rem',
            }}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {faculty.map((member) => {
              const subjectStyle = SUBJECT_COLORS[member.department] ?? { bg: '#E2E8F0', color: '#0F172A' }
              const experienceLabel = `${member.experienceYears}+ Years`
              return (
                <motion.div
                  key={member._id}
                  variants={cardVariants}
                  style={{
                    background: '#FFFFFF',
                    border: '3.5px solid #0F172A',
                    borderRadius: '8px',
                    transition: 'all 0.15s ease-in-out',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '6px 6px 0px 0px #0F172A',
                    padding: '2rem 1.5rem',
                    position: 'relative',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement
                    el.style.transform = 'translate(-4px, -4px)'
                    el.style.boxShadow = '10px 10px 0px 0px #0F172A'
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement
                    el.style.transform = 'translate(0, 0)'
                    el.style.boxShadow = '6px 6px 0px 0px #0F172A'
                  }}
                >
                  {/* Subject badge and experience */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <span
                      style={{
                        background: subjectStyle.bg,
                        color: subjectStyle.color,
                        border: '2px solid #0F172A',
                        borderRadius: '4px',
                        padding: '0.35rem 0.875rem',
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        boxShadow: '2px 2px 0px 0px #0F172A',
                      }}
                    >
                      {member.department}
                    </span>
                    <span
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '0.8125rem',
                        fontWeight: 700,
                        color: '#475569',
                        background: '#F1F5F9',
                        border: '1.5px solid #0F172A',
                        borderRadius: '4px',
                        padding: '0.25rem 0.5rem',
                      }}
                    >
                      {experienceLabel}
                    </span>
                  </div>

                  {/* Name & Title */}
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <h3
                      style={{
                        fontFamily: "'Plus Jakarta Sans', Inter, sans-serif",
                        fontSize: '1.35rem',
                        fontWeight: 850,
                        color: '#0F172A',
                        margin: '0 0 0.5rem',
                        letterSpacing: '-0.02em',
                        lineHeight: 1.2,
                      }}
                    >
                      {member.fullName}
                    </h3>

                    <p
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        color: '#C9A227',
                        lineHeight: 1.4,
                        margin: '0 0 1.25rem',
                      }}
                    >
                      {member.designation}
                    </p>

                    {/* Divider */}
                    <div style={{ height: '3px', background: '#0F172A', margin: '0 0 1.25rem' }} />

                    <p
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        color: '#334155',
                        lineHeight: 1.6,
                        margin: 0,
                        fontStyle: 'italic',
                        marginTop: 'auto',
                      }}
                    >
                      &ldquo;{member.description}&rdquo;
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        )}

        {/* View All Faculty Button */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3.5rem' }}>
          <Link
            href="/faculty"
            className="btn-gold"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
          >
            View Faculty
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
        @keyframes skeleton-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }
      `}</style>
    </section>
  )
}
