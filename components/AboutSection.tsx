'use client'

import { useEffect, useRef, useState } from 'react'
import { Zap, Shield, Clock, Droplet } from 'lucide-react'

interface Feature {
  id: string
  icon: React.ReactNode
  title: string
  description: string
}

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const features: Feature[] = [
    {
      id: '1',
      icon: <Zap size={48} className="text-primary" />,
      title: 'Performance',
      description: 'Maximum power delivery and acceleration for high-performance engines',
    },
    {
      id: '2',
      icon: <Shield size={48} className="text-primary" />,
      title: 'Protection',
      description: 'Advanced formula prevents wear and extends engine life significantly',
    },
    {
      id: '3',
      icon: <Clock size={48} className="text-primary" />,
      title: 'Long Life',
      description: 'Extended drain intervals save time and money on maintenance',
    },
    {
      id: '4',
      icon: <Droplet size={48} className="text-primary" />,
      title: 'Efficiency',
      description: 'Improved fuel economy through reduced friction and optimal flow',
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      {
        threshold: 0.2,
        rootMargin: '0px',
      }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 px-4 bg-gradient-to-b from-black via-gray-900 to-secondary"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-white">
          Why Choose{' '}
          <span className="bg-gradient-to-r from-primary via-accent to-yellow-400 bg-clip-text text-transparent">
            Vako Oil?
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className={`bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700 hover:border-primary transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-primary/20 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 150}ms` : '0ms',
              }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 p-4 bg-secondary rounded-full">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
