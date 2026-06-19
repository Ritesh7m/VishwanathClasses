import Navbar from '@/components/navbar'
import HeroSection from '@/components/hero-section'
import WhyVishwanathSection from '@/components/why-vishwanath-section'
import AcademicDivisionsSection from '@/components/academic-divisions-section'
import MeetOurStarsSection from '@/components/meet-our-stars-section'
import FacultySection from '@/components/faculty-section'
import TestimonialsSection from '@/components/testimonials-section'
import ContactSection from '@/components/contact-section'
import Footer from '@/components/footer'
import FloatingActions from '@/components/floating-actions'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <WhyVishwanathSection />
      <AcademicDivisionsSection />
      <MeetOurStarsSection />
      <FacultySection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
      <FloatingActions />
    </div>
  )
}
