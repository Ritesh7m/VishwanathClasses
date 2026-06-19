'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import CarouselDemo from '@/components/carousel-demo'
import { sanityClient } from '@/lib/sanity.client'
import { heroSectionQuery, type HeroSection, type HeroStatistic } from '@/lib/queries'

export default function HeroSection() {
  const [data, setData] = useState<HeroSection | null>(null)

  useEffect(() => {
    sanityClient.fetch<HeroSection>(heroSectionQuery).then(setData).catch(() => setData(null))
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.18, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  }

  const badgeText       = data?.badgeText        ?? 'Since 1992 · 32+ Years of Excellence'
  const headingLine1    = data?.headingLine1      ?? 'Ignite Your'
  const highlightLine2  = data?.highlightLine2    ?? 'Potential.'
  const headingLine3    = data?.headingLine3      ?? 'Achieve'
  const highlightLine4  = data?.highlightLine4    ?? 'Excellence.'
  const description     = data?.description       ?? 'Guiding students towards excellence through concept-based teaching, personalized attention, and rigorous academic discipline. Your success is our mission.'
  const primaryText     = data?.primaryButtonText ?? 'Book Free Demo'
  const primaryUrl      = data?.primaryButtonUrl  ?? 'https://wa.me/919594739801?text=Hi!%20I%20would%20like%20to%20book%20a%20free%20demo%20session%20at%20Vishwanath%20Classes.'
  const secondaryText   = data?.secondaryButtonText ?? 'Explore Courses'
  const secondaryUrl    = data?.secondaryButtonUrl  ?? '/#courses'
  const statistics: HeroStatistic[] = data?.statistics?.length
    ? data.statistics
    : [
        { value: '32+', label: 'Years of Trust' },
        { value: '38+', label: 'Students 90%+' },
        { value: '1000+', label: 'Mentored' },
      ]

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100svh',
        background: '#F8F7F4',
        paddingTop: '5rem',
        paddingBottom: '4rem',
        overflow: 'hidden',
      }}
    >
      {/* Subtle background texture */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(circle at 70% 20%, rgba(201,162,39,0.06) 0%, transparent 50%), radial-gradient(circle at 10% 80%, rgba(15,23,42,0.04) 0%, transparent 50%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem', position: 'relative' }}>
        <motion.div
          style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '4rem', alignItems: 'center' }}
          className="lg:grid-cols-2-hero"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left Content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', maxWidth: '600px' }}>

            {/* Badge */}
            <motion.div variants={itemVariants}>
              <span className="gold-badge">
                <span className="gold-dot" />
                {badgeText}
              </span>
            </motion.div>

            {/* Hero Heading */}
            <motion.h1
              variants={itemVariants}
              style={{
                fontFamily: "'Plus Jakarta Sans', Inter, sans-serif",
                fontSize: 'clamp(2.75rem, 5.5vw, 4.25rem)',
                fontWeight: 800,
                lineHeight: 0.97,
                letterSpacing: '-0.04em',
                color: '#0F172A',
                margin: 0,
              }}
            >
              {headingLine1}{' '}
              <span style={{ position: 'relative', display: 'inline-block' }}>
                <span style={{ color: '#C9A227' }}>{highlightLine2}</span>
              </span>
              <br />
              {headingLine3}{' '}
              <span style={{ color: '#C9A227' }}>{highlightLine4}</span>
            </motion.h1>

            {/* Body */}
            <motion.p
              variants={itemVariants}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '1.125rem',
                fontWeight: 500,
                lineHeight: 1.7,
                color: '#64748B',
                margin: 0,
                maxWidth: '480px',
              }}
            >
              {description}
            </motion.p>

            {/* CTA Row */}
            <motion.div variants={itemVariants} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a
                href={primaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                {primaryText}
                <ArrowRight style={{ width: '16px', height: '16px' }} />
              </a>
              <a href={secondaryUrl} className="btn-outline">
                {secondaryText}
              </a>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              variants={itemVariants}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1.5rem',
                paddingTop: '1rem',
                borderTop: '1px solid #E5E7EB',
              }}
            >
              {statistics.slice(0, 4).map((stat, i) => (
                <div key={i} className="stat-item">
                  <div className="stat-number">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Visuals */}
          <motion.div
            variants={itemVariants}
            style={{
              position: 'relative',
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              paddingBottom: '3rem',
            }}
          >
            <CarouselDemo posters={data?.heroPosters ?? []} />
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .lg\\:grid-cols-2-hero {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
