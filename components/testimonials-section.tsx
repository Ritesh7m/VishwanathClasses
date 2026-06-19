'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import Image from 'next/image'
import { sanityClient } from '@/lib/sanity.client'
import { urlFor } from '@/lib/sanity.image'
import {
  homepageTestimonialsQuery,
  type HomepageTestimonialsData,
  type Testimonial,
} from '@/lib/queries'

export default function TestimonialsSection() {
  const [data, setData] = useState<HomepageTestimonialsData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    sanityClient
      .fetch<HomepageTestimonialsData>(homepageTestimonialsQuery)
      .then(setData)
      .catch(() => setData(null))
      .finally(() => setLoading(false))
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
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

  const badge            = data?.section?.badge            ?? 'Testimonials'
  const title            = data?.section?.title            ?? 'Voice of Success'
  const subtitle         = data?.section?.subtitle         ?? 'Hear from the parents and students who achieved their dreams with us.'
  const ratingText       = data?.section?.ratingText       ?? '4.9/5'
  const reviewsCountText = data?.section?.reviewsCountText ?? '2,000+ Reviews'
  const testimonials     = data?.testimonials              ?? []

  return (
    <section
      id="testimonials"
      style={{
        padding: '7rem 0',
        background: '#F3F4F6',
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

        {/* Testimonials Grid */}
        {loading ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
              gap: '1.5rem',
              maxWidth: '900px',
              margin: '0 auto',
            }}
          >
            {Array.from({ length: 2 }).map((_, i) => (
              <div
                key={i}
                style={{
                  height: '240px',
                  background: '#E5E7EB',
                  border: '1.5px solid #D1D5DB',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
                  animation: 'skeleton-pulse 1.5s ease-in-out infinite',
                  animationDelay: `${i * 0.15}s`,
                }}
              />
            ))}
          </div>
        ) : testimonials.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              fontFamily: 'Inter, sans-serif',
              color: '#64748B',
              padding: '2rem 0',
            }}
          >
            No testimonials found.
          </div>
        ) : (
          <motion.div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
              gap: '1.5rem',
              maxWidth: '900px',
              margin: '0 auto',
            }}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {testimonials.map((testimonial) => {
              const photoUrl = testimonial.photo?.asset
                ? urlFor(testimonial.photo).width(96).height(96).fit('crop').auto('format').url()
                : `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(testimonial.name)}`

              return (
                <motion.div
                  key={testimonial._id}
                  variants={cardVariants}
                  className="testimonial-card"
                >
                  {/* Stars */}
                  <div style={{ display: 'flex', gap: '3px', marginBottom: '1.5rem' }}>
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        style={{
                          width: '18px',
                          height: '18px',
                          fill: '#C9A227',
                          color: '#C9A227',
                          strokeWidth: 0,
                        }}
                      />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '1.0625rem',
                      fontWeight: 500,
                      lineHeight: 1.7,
                      color: '#1E293B',
                      margin: '0 0 2rem',
                      fontStyle: 'normal',
                    }}
                  >
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>

                  {/* Author */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      borderTop: '1px solid #F3F4F6',
                      paddingTop: '1.25rem',
                    }}
                  >
                    <Image
                      src={photoUrl}
                      alt={testimonial.name}
                      width={48}
                      height={48}
                      style={{
                        borderRadius: '50%',
                        border: '2px solid #E5E7EB',
                        background: '#F8F7F4',
                        flexShrink: 0,
                      }}
                    />
                    <div>
                      <p
                        style={{
                          fontFamily: "'Plus Jakarta Sans', Inter, sans-serif",
                          fontSize: '1rem',
                          fontWeight: 700,
                          color: '#0F172A',
                          margin: 0,
                          letterSpacing: '-0.01em',
                        }}
                      >
                        {testimonial.name}
                      </p>
                      <p
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '0.8125rem',
                          fontWeight: 500,
                          color: '#94A3B8',
                          margin: '0.125rem 0 0',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                        }}
                      >
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            )}
          </motion.div>
        )}

        {/* Rating Summary */}
        <motion.div
          style={{ textAlign: 'center', marginTop: '3.5rem' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              background: '#FFFFFF',
              border: '1px solid #E5E7EB',
              borderRadius: '100px',
              padding: '0.875rem 1.75rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            }}
          >
            <div style={{ display: 'flex', gap: '2px' }}>
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  style={{ width: '16px', height: '16px', fill: '#C9A227', color: '#C9A227', strokeWidth: 0 }}
                />
              ))}
            </div>
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.9375rem',
                fontWeight: 600,
                color: '#0F172A',
              }}
            >
              {ratingText}
            </span>
            <span
              style={{
                width: '1px',
                height: '18px',
                background: '#E5E7EB',
                display: 'block',
              }}
            />
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.875rem',
                fontWeight: 500,
                color: '#64748B',
              }}
            >
              {reviewsCountText}
            </span>
          </div>
        </motion.div>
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
