'use client'

import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface HeroSectionProps {
  scrollToSection?: (sectionId: string) => void
}

export default function HeroSection({ scrollToSection }: HeroSectionProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    setIsVisible(true)

    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleShopNow = () => {
    if (scrollToSection) {
      scrollToSection('products')
    } else {
      document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleScrollDown = () => {
    if (scrollToSection) {
      scrollToSection('about')
    } else {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        transform: `translateY(${scrollY * 0.5}px)`,
      }}
    >
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary via-gray-900 to-gray-800">
        <svg
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop
                offset="0%"
                style={{ stopColor: '#EAB308', stopOpacity: 0.3 }}
              >
                <animate
                  attributeName="stop-opacity"
                  values="0.3;0.5;0.3"
                  dur="4s"
                  repeatCount="indefinite"
                />
              </stop>
              <stop
                offset="50%"
                style={{ stopColor: '#F59E0B', stopOpacity: 0.2 }}
              >
                <animate
                  attributeName="stop-opacity"
                  values="0.2;0.4;0.2"
                  dur="3s"
                  repeatCount="indefinite"
                />
              </stop>
              <stop
                offset="100%"
                style={{ stopColor: '#1F2937', stopOpacity: 0.8 }}
              />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#grad1)" />
          
          {/* Animated Circles */}
          <circle cx="10%" cy="20%" r="150" fill="#EAB308" opacity="0.1">
            <animate
              attributeName="r"
              values="150;180;150"
              dur="5s"
              repeatCount="indefinite"
            />
          </circle>
          <circle cx="85%" cy="75%" r="200" fill="#F59E0B" opacity="0.08">
            <animate
              attributeName="r"
              values="200;230;200"
              dur="6s"
              repeatCount="indefinite"
            />
          </circle>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <h1
          className={`text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-6 transition-all duration-1000 ${
            isVisible ? 'animate-fadeInUp opacity-100' : 'opacity-0 translate-y-10'
          }`}
        >
          Vako{' '}
          <span className="bg-gradient-to-r from-primary via-accent to-yellow-400 bg-clip-text text-transparent">
            Oil
          </span>
        </h1>

        <p
          className={`text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto transition-all duration-1000 delay-200 ${
            isVisible ? 'animate-fadeInUp opacity-100' : 'opacity-0 translate-y-10'
          }`}
        >
          Emirates Oil (U.A.E).
        </p>

        <button
          onClick={handleShopNow}
          className={`bg-primary hover:bg-accent text-secondary font-bold text-lg px-10 py-4 rounded-lg transition-all duration-300 transform hover:scale-110 hover:shadow-2xl shadow-lg group ${
            isVisible ? 'animate-fadeInUp opacity-100' : 'opacity-0 translate-y-10'
          }`}
          style={{ animationDelay: '0.4s' }}
        >
          <span className="flex items-center gap-2">
            Shop Now
            <svg
              className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </span>
        </button>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={handleScrollDown}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white hover:text-primary transition-colors cursor-pointer animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown size={40} strokeWidth={2} />
      </button>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-slideIn {
          animation: slideIn 0.5s ease-out forwards;
        }
      `}</style>
    </section>
  )
}
