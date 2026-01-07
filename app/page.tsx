'use client'

import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import ProductsSection from '@/components/ProductsSection'
import Testimonials from '@/components/sections/Testimonials'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <Navigation scrollToSection={scrollToSection} />
      <main className="min-h-screen bg-white">
        <HeroSection scrollToSection={scrollToSection} />
        <AboutSection />
        <ProductsSection />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}