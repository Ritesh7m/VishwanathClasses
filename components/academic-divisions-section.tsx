'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Zap, Target, ArrowRight, CheckCircle2 } from 'lucide-react'

const divisions = [
  {
    icon: BookOpen,
    label: 'Foundation',
    title: 'SSC Division',
    description:
      'Foundation building for Class 9 and 10 with a focus on core conceptual clarity and board exam excellence.',
    features: ['Comprehensive Board Prep', 'Interactive Study Material'],
    link: 'Explore Division',
  },
  {
    icon: Zap,
    label: 'Advanced',
    title: 'Science Division',
    description:
      'Advanced Class 11 and 12 curriculum focusing on Physics, Chemistry, Biology, and Mathematics excellence.',
    features: ['Regular Lab Practice', 'Conceptual Problem Solving'],
    link: 'Explore Division',
    featured: true,
  },
  {
    icon: Target,
    label: 'Competitive',
    title: 'Competitive',
    description:
      'Specialized coaching for JEE, NEET, and CET with rigorous testing and rank-oriented strategies.',
    features: ['Simulated Test Environment', 'Performance Analytics'],
    link: 'Explore Exams',
  },
]

export default function AcademicDivisionsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15,
      },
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

  return (
    <section
      id="courses"
      style={{
        padding: '7rem 0',
        background: '#FFFFFF',
      }}
    >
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
              Our Programs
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
            Academic Divisions
          </h2>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '1.0625rem',
              fontWeight: 400,
              lineHeight: 1.65,
              color: '#64748B',
              maxWidth: '480px',
              margin: '0 auto',
            }}
          >
            Tailored programs designed to bridge the gap between classroom
            concepts and real-world application.
          </p>
        </motion.div>

        {/* Divisions Grid */}
        <motion.div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {divisions.map((division, index) => {
            const Icon = division.icon
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                style={{
                  background: division.featured ? '#0F172A' : '#FFFFFF',
                  border: '3px solid #0F172A',
                  borderRadius: '8px',
                  padding: '2.25rem',
                  transition: 'all 0.15s ease-in-out',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: division.featured
                    ? '5px 5px 0px 0px #C9A227'
                    : '5px 5px 0px 0px #0F172A',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.transform = 'translate(-4px, -4px)'
                  if (!division.featured) {
                    el.style.boxShadow = '9px 9px 0px 0px #0F172A'
                  } else {
                    el.style.boxShadow = '9px 9px 0px 0px #C9A227'
                  }
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.transform = 'translate(0, 0)'
                  if (!division.featured) {
                    el.style.boxShadow = '5px 5px 0px 0px #0F172A'
                  } else {
                    el.style.boxShadow = '5px 5px 0px 0px #C9A227'
                  }
                }}
              >
                {/* Label pill */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <span
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.6875rem',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      color: division.featured ? '#C9A227' : '#0F172A',
                      background: division.featured ? 'rgba(201,162,39,0.15)' : '#FEF08A',
                      border: '2px solid #0F172A',
                      borderRadius: '4px',
                      padding: '0.35rem 0.875rem',
                      display: 'inline-block',
                      boxShadow: '2px 2px 0px 0px #0F172A',
                    }}
                  >
                    {division.label}
                  </span>
                </div>

                {/* Icon */}
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '52px',
                    height: '52px',
                    borderRadius: '4px',
                    background: division.featured ? 'rgba(201,162,39,0.15)' : 'rgba(15,23,42,0.06)',
                    border: '2px solid #0F172A',
                    marginBottom: '1.25rem',
                    flexShrink: 0,
                    boxShadow: '2px 2px 0px 0px ' + (division.featured ? '#C9A227' : '#0F172A'),
                  }}
                >
                  <Icon
                    style={{
                      width: '22px',
                      height: '22px',
                      color: division.featured ? '#C9A227' : '#0F172A',
                      strokeWidth: 2,
                    }}
                  />
                </div>

                {/* Content */}
                <h3
                  style={{
                    fontFamily: "'Plus Jakarta Sans', Inter, sans-serif",
                    fontSize: '1.375rem',
                    fontWeight: 700,
                    color: division.featured ? '#FFFFFF' : '#0F172A',
                    margin: '0 0 0.75rem',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {division.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.9375rem',
                    fontWeight: 400,
                    lineHeight: 1.65,
                    color: division.featured ? '#94A3B8' : '#64748B',
                    margin: '0 0 1.5rem',
                    flexGrow: 1,
                  }}
                >
                  {division.description}
                </p>

                {/* Features */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem', marginBottom: '1.75rem' }}>
                  {division.features.map((feature, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                      <CheckCircle2
                        style={{
                          width: '16px',
                          height: '16px',
                          color: '#C9A227',
                          strokeWidth: 2,
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '0.875rem',
                          fontWeight: 500,
                          color: division.featured ? '#CBD5E1' : '#475569',
                        }}
                      >
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Link */}
                <button
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.875rem',
                    fontWeight: 700,
                    color: division.featured ? '#C9A227' : '#0F172A',
                    background: 'transparent',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    transition: 'gap 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    const arrow = e.currentTarget.querySelector('svg')
                    if (arrow) (arrow as SVGElement).style.transform = 'translateX(4px)'
                  }}
                  onMouseLeave={(e) => {
                    const arrow = e.currentTarget.querySelector('svg')
                    if (arrow) (arrow as SVGElement).style.transform = 'translateX(0)'
                  }}
                >
                  {division.link}
                  <ArrowRight
                    style={{
                      width: '16px',
                      height: '16px',
                      strokeWidth: 2,
                      transition: 'transform 0.2s ease',
                    }}
                  />
                </button>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
