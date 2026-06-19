'use client'

import React, { useEffect, useState } from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'
import Image from 'next/image'
import { sanityClient } from '@/lib/sanity.client'
import { footerSettingsQuery, type FooterSettings } from '@/lib/queries'

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 448 512"
    fill="currentColor"
    className={props.className}
  >
    <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
  </svg>
)

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const [data, setData] = useState<FooterSettings | null>(null)

  useEffect(() => {
    sanityClient
      .fetch<FooterSettings>(footerSettingsQuery)
      .then(setData)
      .catch(() => setData(null))
  }, [])

  const footerDescription = data?.footerDescription ?? '32 Years of Academic Excellence. Empowering students since 1992 through concept-based learning and dedicated mentorship.'
  const address = data?.address ?? 'C-3, Sahakar Housing Society, Shivaji Nagar, Asalpha Link Road, Ghatkopar West, Mumbai – 400084'
  const phone = data?.phone ?? '95947 39801'
  const phoneLink = data?.phoneLink ?? '9594739801'
  const email = data?.email ?? 'vishwanathclasses1992@gmail.com'
  const copyrightText = data?.copyrightText ?? 'Vishwanath Classes. 32 Years of Academic Excellence.'
  const privacyPolicyUrl = data?.privacyPolicyUrl ?? '#'
  const termsUrl = data?.termsUrl ?? '#'

  const quickLinks = data?.quickLinks ?? [
    { label: 'Home', href: '/#home' },
    { label: 'Courses', href: '/#courses' },
    { label: 'Results', href: '/#results' },
    { label: 'Faculty', href: '/#faculty' },
    { label: 'Contact Us', href: '/#contact' },
  ]

  const courses = data?.courses ?? [
    { label: 'JEE Advanced', href: '/#courses' },
    { label: 'NEET UG', href: '/#courses' },
    { label: 'Foundation Class 8–10', href: '/#courses' },
    { label: 'MHT-CET', href: '/#courses' },
  ]

  const whatsappUrl = data?.whatsappUrl ?? 'https://wa.me/919594739801'
  const instagramUrl = data?.instagramUrl ?? 'https://www.instagram.com/vishwanathclasses_official?igsh=emd6aTJma2dxaTJn'

  const socialIcons = [
    {
      name: 'WhatsApp',
      href: whatsappUrl,
      icon: (props: any) => <WhatsAppIcon {...props} />,
      hoverBg: '#25D366',
      hoverBorder: '#128C7E',
    },
    {
      name: 'Phone',
      href: `tel:${phoneLink}`,
      icon: (props: any) => <Phone {...props} />,
      hoverBg: '#C9A227',
      hoverBorder: '#B8911F',
    },
    {
      name: 'Mail',
      href: `mailto:${email}`,
      icon: (props: any) => <Mail {...props} />,
      hoverBg: '#EA4335',
      hoverBorder: '#D93025',
    },
    {
      name: 'Instagram',
      href: instagramUrl,
      icon: (props: any) => <InstagramIcon {...props} />,
      hoverBg: '#E1306C',
      hoverBorder: '#C13584',
    },
  ]

  return (
    <footer style={{ background: '#081120', color: '#CBD5E1', overflowX: 'hidden' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '4rem 1rem 2rem', boxSizing: 'border-box' }}>

        {/* Main Grid */}
        <div className="footer-grid">

          {/* Brand Column */}
          <div className="footer-brand">
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  border: '2px solid rgba(201,162,39,0.5)',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  flexShrink: 0,
                  boxShadow: '2px 2px 0px rgba(201,162,39,0.4)',
                }}
              >
                <Image
                  src="/images/logo_vishwanath.jpeg"
                  alt="Vishwanath Classes Logo"
                  width={44}
                  height={44}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
              <span
                style={{
                  fontFamily: 'Plus Jakarta Sans, Inter, sans-serif',
                  fontWeight: 800,
                  fontSize: '1.0625rem',
                  color: '#FFFFFF',
                  letterSpacing: '-0.02em',
                }}
              >
                Vishwanath Classes
              </span>
            </div>

            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.9rem',
                fontWeight: 400,
                lineHeight: 1.65,
                color: '#94A3B8',
                maxWidth: '300px',
                margin: '0 0 1.5rem',
              }}
            >
              {footerDescription}
            </p>

            {/* Social Icons */}
            <div style={{ display: 'flex', gap: '0.625rem', flexWrap: 'wrap' }}>
              {socialIcons.map((icon, idx) => {
                const IconComp = icon.icon
                return (
                  <a
                    key={idx}
                    href={icon.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={icon.name}
                    style={{
                      width: '38px',
                      height: '38px',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#94A3B8',
                      textDecoration: 'none',
                      transition: 'all 0.2s ease-out',
                      cursor: 'pointer',
                      flexShrink: 0,
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLElement
                      el.style.background = icon.hoverBg + '25'
                      el.style.borderColor = icon.hoverBorder + '60'
                      el.style.color = icon.hoverBg
                      el.style.transform = 'translateY(-2px)'
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLElement
                      el.style.background = 'rgba(255,255,255,0.06)'
                      el.style.borderColor = 'rgba(255,255,255,0.1)'
                      el.style.color = '#94A3B8'
                      el.style.transform = 'translateY(0)'
                    }}
                  >
                    <IconComp style={{ width: '18px', height: '18px' }} />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer-col-heading">Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.9rem',
                      fontWeight: 400,
                      color: '#94A3B8',
                      textDecoration: 'none',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#C9A227' }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#94A3B8' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="footer-col-heading">Courses</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {courses.map((course, i) => (
                <li key={i}>
                  <a
                    href={course.href}
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.9rem',
                      fontWeight: 400,
                      color: '#94A3B8',
                      textDecoration: 'none',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#C9A227' }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#94A3B8' }}
                  >
                    {course.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="footer-col-heading">Contact Us</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <MapPin style={{ width: '16px', height: '16px', color: '#C9A227', flexShrink: 0, marginTop: '2px', strokeWidth: 1.75 }} />
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', lineHeight: 1.6, color: '#94A3B8', margin: 0, wordBreak: 'break-word' }}>
                  {address}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Phone style={{ width: '16px', height: '16px', color: '#C9A227', flexShrink: 0, strokeWidth: 1.75 }} />
                <a
                  href={`tel:${phoneLink}`}
                  style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', color: '#94A3B8', textDecoration: 'none', transition: 'color 0.2s ease' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#FFFFFF' }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#94A3B8' }}
                >
                  {phone}
                </a>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', minWidth: 0 }}>
                <Mail style={{ width: '16px', height: '16px', color: '#C9A227', flexShrink: 0, strokeWidth: 1.75 }} />
                <a
                  href={`mailto:${email}`}
                  style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: '#94A3B8', textDecoration: 'none', transition: 'color 0.2s ease', wordBreak: 'break-all' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#FFFFFF' }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#94A3B8' }}
                >
                  {email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.8125rem',
              color: '#4B5563',
              margin: 0,
              textAlign: 'center',
            }}
          >
            © {currentYear} {copyrightText}
          </p>
          <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <a
              href={privacyPolicyUrl}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.8125rem',
                color: '#4B5563',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#94A3B8' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#4B5563' }}
            >
              Privacy Policy
            </a>
            <a
              href={termsUrl}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.8125rem',
                color: '#4B5563',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#94A3B8' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#4B5563' }}
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem 1.5rem;
          margin-bottom: 3rem;
        }
        .footer-brand {
          grid-column: 1 / -1;
        }
        .footer-col-heading {
          font-family: Inter, sans-serif;
          font-size: 0.6875rem;
          font-weight: 700;
          color: #FFFFFF;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          margin: 0 0 1.125rem;
        }
        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.07);
          padding-top: 1.75rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.875rem;
        }
        @media (min-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr 1fr;
          }
          .footer-brand {
            grid-column: 1 / -1;
          }
        }
        @media (min-width: 1024px) {
          .footer-grid {
            grid-template-columns: 2fr 1fr 1fr 1.5fr;
            gap: 3rem;
          }
          .footer-brand {
            grid-column: auto;
          }
          .footer-bottom {
            flex-direction: row;
            justify-content: space-between;
          }
          .footer-bottom p {
            text-align: left !important;
          }
        }
      `}</style>
    </footer>
  )
}
