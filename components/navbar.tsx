'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Home, BookOpen, Trophy, Users, MessageSquare } from 'lucide-react'
import { sanityClient } from '@/lib/sanity.client'

export default function Navbar() {
  const [activeTab, setActiveTab] = useState('#home')
  const [scrolled, setScrolled] = useState(false)
  const [marquee, setMarquee] = useState<string[]>([
    'ADMISSIONS OPEN FOR BATCH 2026-27! BOOK A FREE DEMO TODAY.',
    'CONGRATULATIONS TO ROHAN SHARMA FOR SECURING AIR 15 IN JEE ADVANCED!',
    'NEW COACHING BATCHES STARTING FOR NEET & MHT-CET PREPARATION SOON.'
  ])
  const [whatsappNumber, setWhatsappNumber] = useState('919594739801')
  const [phoneLink, setPhoneLink] = useState('9594739801')

  const navLinks = [
    { name: 'Home', href: '/#home' },
    { name: 'Courses', href: '/#courses' },
    { name: 'Results', href: '/#results' },
    { name: 'Faculty', href: '/#faculty' },
    { name: 'Testimonials', href: '/#testimonials' },
    { name: 'Contact', href: '/#contact' },
  ]

  const bottomNavLinks = [
    { name: 'Home', href: '/#home', icon: Home },
    { name: 'Courses', href: '/#courses', icon: BookOpen },
    { name: 'Results', href: '/#results', icon: Trophy },
    { name: 'Faculty', href: '/#faculty', icon: Users },
    { name: 'Contact', href: '/#contact', icon: MessageSquare },
  ]

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = ['home', 'courses', 'results', 'faculty', 'contact']
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0,
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveTab(`#${entry.target.id}`)
        }
      })
    }, observerOptions)

    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id)
        if (el) observer.unobserve(el)
      })
    }
  }, [])

  useEffect(() => {
    // Fetch announcement marquee
    sanityClient
      .fetch<string[]>(`*[_type == "heroSection"][0].announcementMarquee`)
      .then((res) => {
        if (res && res.length > 0) {
          setMarquee(res)
        }
      })
      .catch(() => {})

    // Fetch contact details for links
    sanityClient
      .fetch<{ whatsappNumber?: string; phoneLink?: string }>(
        `*[_type == "contactInformation"][0] { whatsappNumber, phoneLink }`
      )
      .then((res) => {
        if (res?.whatsappNumber) setWhatsappNumber(res.whatsappNumber)
        if (res?.phoneLink) setPhoneLink(res.phoneLink)
      })
      .catch(() => {})
  }, [])

  const bookDemoUrl = `https://wa.me/${whatsappNumber}?text=Hi!%20I%20would%20like%20to%20book%20a%20free%20demo%20session%20at%20Vishwanath%20Classes.`

  return (
    <>
      {/* Top Navbar */}
      <nav
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          background: scrolled ? 'rgba(248,247,244,0.92)' : 'rgba(248,247,244,0.97)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: scrolled ? '1px solid #E5E7EB' : '1px solid transparent',
          boxShadow: scrolled ? '0 1px 24px rgba(15,23,42,0.06)' : 'none',
          transition: 'all 0.3s ease-out',
        }}
      >
        {/* Announcement Bar */}
        <div style={{
          background: '#0F172A',
          color: '#FFFFFF',
          borderBottom: '2.5px solid #0F172A',
          fontSize: '0.75rem',
          fontWeight: 700,
          padding: '0.5rem 0',
          display: 'flex',
          overflow: 'hidden',
          position: 'relative',
        }}>
          <div className="marquee-container">
            <div className="marquee-content">
              {marquee.map((msg, index) => (
                <React.Fragment key={`p1-${index}`}>
                  <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: index === 1 ? '#C9A227' : '#FFFFFF'
                  }}>
                    {index === 0 && <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#EF4444', display: 'inline-block', marginRight: '0.25rem' }} />}
                    {msg.toUpperCase()}
                  </span>
                  <span>•</span>
                </React.Fragment>
              ))}
              {/* Duplicate for marquee loop effect */}
              {marquee.map((msg, index) => (
                <React.Fragment key={`p2-${index}`}>
                  <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: index === 1 ? '#C9A227' : '#FFFFFF'
                  }}>
                    {index === 0 && <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#EF4444', display: 'inline-block', marginRight: '0.25rem' }} />}
                    {msg.toUpperCase()}
                  </span>
                  <span>•</span>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '68px' }}>

            {/* Logo */}
            <Link href="/#home" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
              <div style={{
                width: '44px',
                height: '44px',
                border: '2px solid #0F172A',
                borderRadius: '6px',
                overflow: 'hidden',
                flexShrink: 0,
                boxShadow: '2px 2px 0px #C9A227',
              }}>
                <Image
                  src="/images/logo_vishwanath.jpeg"
                  alt="Vishwanath Classes Logo"
                  width={44}
                  height={44}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
                <span style={{
                  fontFamily: 'Plus Jakarta Sans, Inter, sans-serif',
                  fontWeight: 800,
                  fontSize: '0.9375rem',
                  color: '#0F172A',
                  letterSpacing: '-0.02em',
                }}>Vishwanath Classes</span>
                <span style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.6875rem',
                  fontWeight: 500,
                  color: '#94A3B8',
                  letterSpacing: '0.04em',
                }}>Est. 1992 · 32+ Years</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex" style={{ alignItems: 'center', gap: '2rem' }}>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`nav-link ${(activeTab === link.href || link.href.endsWith(activeTab)) ? 'active' : ''}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Desktop CTA Button */}
            <div className="hidden md:flex">
              <a
                href={bookDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ fontSize: '0.875rem', padding: '0.625rem 1.5rem' }}
              >
                Book Free Demo
              </a>
            </div>

            {/* Mobile Call Shortcut */}
            <div className="md:hidden">
              <a
                href={`tel:${phoneLink}`}
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.8125rem',
                  fontWeight: 750,
                  color: '#FFFFFF',
                  background: '#0F172A',
                  border: '2px solid #0F172A',
                  borderRadius: '0px',
                  padding: '0.5rem 1rem',
                  textDecoration: 'none',
                  transition: 'all 0.15s ease-in-out',
                  display: 'inline-block',
                  boxShadow: '2px 2px 0px #C9A227',
                }}
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navbar */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50 md:hidden flex justify-around items-center"
        style={{
          background: '#FFFFFF',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderTop: '1px solid #E5E7EB',
          boxShadow: '0 -4px 24px rgba(0,0,0,0.06)',
          height: '64px',
        }}
      >
        {bottomNavLinks.map((link) => {
          const Icon = link.icon
          const isActive = activeTab === link.href || link.href.endsWith(activeTab)
          return (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setActiveTab(link.href)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 1,
                padding: '0.5rem 0',
                gap: '3px',
                textDecoration: 'none',
                transition: 'all 0.2s ease-out',
                color: isActive ? '#0F172A' : '#94A3B8',
              }}
            >
              <div style={{
                width: isActive ? '28px' : '24px',
                height: isActive ? '28px' : '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: isActive ? '#0F172A' : 'transparent',
                borderRadius: '8px',
                transition: 'all 0.2s ease-out',
              }}>
                <Icon
                  style={{
                    width: '16px',
                    height: '16px',
                    color: isActive ? '#C9A227' : '#94A3B8',
                    strokeWidth: isActive ? 2.5 : 2,
                    transition: 'all 0.2s ease-out',
                  }}
                />
              </div>
              <span style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.625rem',
                fontWeight: isActive ? 700 : 500,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}>{link.name}</span>
            </Link>
          )
        })}
      </div>
    </>
  )
}
