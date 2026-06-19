'use client'

import React from 'react'
import { motion } from 'framer-motion'
import {
  BookOpen,
  ClipboardList,
  BarChart3,
  Users,
  GraduationCap,
  Monitor,
} from 'lucide-react'

const features = [
  {
    icon: BookOpen,
    title: 'Concept-Based Teaching',
    description:
      'We focus on the Why behind every topic, ensuring students never have to memorize without understanding.',
  },
  {
    icon: ClipboardList,
    title: 'Daily Practice Papers',
    description:
      'Structured DIPs provided after every lecture to reinforce learning and track daily progress.',
  },
  {
    icon: BarChart3,
    title: 'Weekly Test Series',
    description:
      'Rigorous weekly assessment with detailed performance analysis to identify and fix weak areas.',
  },
  {
    icon: Users,
    title: 'Personal Attention',
    description:
      'Limited batch sizes ensuring every student gets focused attention and doubt-solving from faculty.',
  },
  {
    icon: GraduationCap,
    title: 'Expert Faculty',
    description:
      'Teachers with 10+ years of experience in preparing students for national level exams.',
  },
  {
    icon: Monitor,
    title: 'Modern Infrastructure',
    description:
      'Digitally equipped classrooms with a vast physical and digital library for self-study.',
  },
]

export default function WhyVishwanathSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
      id="why-vishwanath"
      style={{
        padding: '7rem 0',
        background: '#0F172A',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle radial background */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(ellipse 60% 50% at 80% 50%, rgba(201,162,39,0.06) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem', position: 'relative' }}>
        {/* Section Header */}
        <motion.div
          style={{ textAlign: 'center', marginBottom: '4rem' }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.25rem' }}>
            <span className="gold-badge">Why Choose Us</span>
          </div>
          <h2
            style={{
              fontFamily: "'Plus Jakarta Sans', Inter, sans-serif",
              fontSize: 'clamp(2rem, 4vw, 2.75rem)',
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              margin: '0 0 1rem',
            }}
          >
            Why Vishwanath Classes?
          </h2>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '1.125rem',
              fontWeight: 400,
              lineHeight: 1.65,
              color: '#94A3B8',
              maxWidth: '540px',
              margin: '0 auto',
            }}
          >
            More than just teaching — we build futures through a systematic
            approach to academic mastery.
          </p>
        </motion.div>

        {/* Features Grid */}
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
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="group"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '2px solid rgba(255,255,255,0.15)',
                  borderRadius: '4px',
                  padding: '2rem',
                  transition: 'all 0.15s ease-in-out',
                  cursor: 'default',
                  boxShadow: '4px 4px 0px 0px rgba(201, 162, 39, 0.2)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)'
                  ;(e.currentTarget as HTMLElement).style.borderColor = '#C9A227'
                  ;(e.currentTarget as HTMLElement).style.transform = 'translate(-3px, -3px)'
                  ;(e.currentTarget as HTMLElement).style.boxShadow = '7px 7px 0px 0px rgba(201, 162, 39, 0.45)'
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)'
                  ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.15)'
                  ;(e.currentTarget as HTMLElement).style.transform = 'translate(0, 0)'
                  ;(e.currentTarget as HTMLElement).style.boxShadow = '4px 4px 0px 0px rgba(201, 162, 39, 0.2)'
                }}
              >
                {/* Icon */}
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '48px',
                    height: '48px',
                    borderRadius: '4px',
                    background: 'rgba(201,162,39,0.12)',
                    border: '2px solid #C9A227',
                    marginBottom: '1.25rem',
                    boxShadow: '1.5px 1.5px 0px 0px rgba(201, 162, 39, 0.3)',
                  }}
                >
                  <Icon style={{ width: '22px', height: '22px', color: '#C9A227', strokeWidth: 1.75 }} />
                </div>

                <h3
                  style={{
                    fontFamily: "'Plus Jakarta Sans', Inter, sans-serif",
                    fontSize: '1.125rem',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    margin: '0 0 0.75rem',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {feature.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.9375rem',
                    fontWeight: 400,
                    lineHeight: 1.65,
                    color: '#94A3B8',
                    margin: 0,
                  }}
                >
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
