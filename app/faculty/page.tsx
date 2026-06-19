'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import FloatingActions from '@/components/floating-actions'
import { sanityClient } from '@/lib/sanity.client'
import { allFacultyQuery, type FacultyMember } from '@/lib/queries'

const subjectColors: Record<string, { bg: string; color: string }> = {
  Physics: { bg: '#FEF08A', color: '#0F172A' },
  Biology: { bg: '#BBF7D0', color: '#0F172A' },
  Mathematics: { bg: '#BFDBFE', color: '#0F172A' },
  Chemistry: { bg: '#FBCFE8', color: '#0F172A' },
  // Staff Departments
  Administration: { bg: '#E2E8F0', color: '#0F172A' },
  Counseling: { bg: '#FDE047', color: '#0F172A' },
  'IT & Systems': { bg: '#BFDBFE', color: '#0F172A' },
  Reception: { bg: '#FED7AA', color: '#0F172A' },
}

export default function FacultyPage() {
  const [activeTab, setActiveTab] = useState<'teaching' | 'non-teaching'>('teaching')
  const [faculty, setFaculty] = useState<FacultyMember[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    sanityClient
      .fetch<FacultyMember[]>(allFacultyQuery)
      .then((res) => {
        setFaculty(res || [])
      })
      .catch((err) => {
        console.error(err)
        setFaculty([])
      })
      .finally(() => setLoading(false))
  }, [])

  const teachingFaculty = faculty.filter((m) => m.facultyType === 'teaching')
  const nonTeachingStaff = faculty.filter((m) => m.facultyType === 'nonTeaching')

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main style={{ padding: '7rem 0', background: '#F8F7F4' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>

          {/* Header */}
          <motion.div
            style={{ textAlign: 'center', marginBottom: '4rem' }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.25rem' }}>
              <span className="gold-badge">
                <span className="gold-dot" />
                Meet The Team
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
              Our Faculty & Staff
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
              The driving force behind our student success stories. Dedicated instructors and support staff here for you.
            </p>

            {/* Custom Interactive Tabs */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem' }}>
              <button
                onClick={() => setActiveTab('teaching')}
                style={{
                  fontFamily: "'Plus Jakarta Sans', Inter, sans-serif",
                  fontSize: '1rem',
                  fontWeight: 800,
                  padding: '0.75rem 1.75rem',
                  borderRadius: '0px',
                  border: '2.5px solid #0F172A',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease-in-out',
                  background: activeTab === 'teaching' ? '#C9A227' : '#FFFFFF',
                  color: '#0F172A',
                  boxShadow: activeTab === 'teaching' ? '4px 4px 0px #0F172A' : '2px 2px 0px #0F172A',
                }}
              >
                Teaching Faculty
              </button>
              <button
                onClick={() => setActiveTab('non-teaching')}
                style={{
                  fontFamily: "'Plus Jakarta Sans', Inter, sans-serif",
                  fontSize: '1rem',
                  fontWeight: 800,
                  padding: '0.75rem 1.75rem',
                  borderRadius: '0px',
                  border: '2.5px solid #0F172A',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease-in-out',
                  background: activeTab === 'non-teaching' ? '#C9A227' : '#FFFFFF',
                  color: '#0F172A',
                  boxShadow: activeTab === 'non-teaching' ? '4px 4px 0px #0F172A' : '2px 2px 0px #0F172A',
                }}
              >
                Non-Teaching Staff
              </button>
            </div>
          </motion.div>

          {/* Grids with Transitions */}
          {loading ? (
            <div className="faculty-grid">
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
            <AnimatePresence mode="wait">
              {activeTab === 'teaching' ? (
                <motion.div
                  key="teaching-grid"
                  className="faculty-grid"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, y: -10 }}
                >
                  {teachingFaculty.length === 0 ? (
                    <div style={{ textAlign: 'center', gridColumn: '1 / -1', padding: '3rem 0', color: '#64748B', fontFamily: 'Inter, sans-serif' }}>
                      No teaching faculty found.
                    </div>
                  ) : (
                    teachingFaculty.map((member) => {
                      const tagStyle = subjectColors[member.department] || { bg: '#E2E8F0', color: '#0F172A' }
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
                          whileHover={{
                            y: -4,
                            x: -4,
                            boxShadow: '10px 10px 0px 0px #0F172A',
                          }}
                        >
                          {/* Avatar & Subject Tag */}
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <span
                              style={{
                                background: tagStyle.bg,
                                color: tagStyle.color,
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

                          {/* Name & Role details */}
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

                            <div style={{ height: '3px', background: '#0F172A', margin: '0 0 1.25rem' }} />

                            <p
                              style={{
                                fontFamily: 'Inter, sans-serif',
                                fontSize: '0.875rem',
                                fontWeight: 500,
                                color: '#475569',
                                lineHeight: 1.6,
                                margin: 0,
                                fontStyle: 'italic',
                              }}
                            >
                              "{member.description}"
                            </p>
                          </div>
                        </motion.div>
                      )
                    })
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="non-teaching-grid"
                  className="faculty-grid"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, y: -10 }}
                >
                  {nonTeachingStaff.length === 0 ? (
                    <div style={{ textAlign: 'center', gridColumn: '1 / -1', padding: '3rem 0', color: '#64748B', fontFamily: 'Inter, sans-serif' }}>
                      No non-teaching staff found.
                    </div>
                  ) : (
                    nonTeachingStaff.map((member) => {
                      const tagStyle = subjectColors[member.department] || { bg: '#E2E8F0', color: '#0F172A' }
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
                          whileHover={{
                            y: -4,
                            x: -4,
                            boxShadow: '10px 10px 0px 0px #0F172A',
                          }}
                        >
                          {/* Avatar & Role Tag */}
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <span
                              style={{
                                background: tagStyle.bg,
                                color: tagStyle.color,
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

                          {/* Details */}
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

                            <div style={{ height: '3px', background: '#0F172A', margin: '0 0 1.25rem' }} />

                            <p
                              style={{
                                fontFamily: 'Inter, sans-serif',
                                fontSize: '0.875rem',
                                fontWeight: 500,
                                color: '#475569',
                                lineHeight: 1.6,
                                margin: 0,
                                fontStyle: 'italic',
                              }}
                            >
                              "{member.description}"
                            </p>
                          </div>
                        </motion.div>
                      )
                    })
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          )}

        </div>
      </main>

      <Footer />
      <FloatingActions />

      <style>{`
        .faculty-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 1.5rem;
        }
        @media (min-width: 640px) {
          .faculty-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.75rem;
          }
        }
        @media (min-width: 1024px) {
          .faculty-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 2rem;
          }
        }
        @keyframes skeleton-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }
      `}</style>
    </div>
  )
}
