'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

interface Product {
  id: string
  size: string
  description: string
  image: string
  popular?: boolean
}

export default function ProductsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  const products: Product[] = [
    {
      id: '1',
      size: '5 W 20',
      description: 'Ultra-Light Precision Flow',
      image: '/products/5w20.JPG',
    },
    {
      id: '2',
      size: '5 W 30',
      description: 'All-Season Performance Leader',
      image: '/products/5w30.JPG',
    },
    {
      id: '3',
      size: '5 W 40',
      description: 'High-Performance Protection',
      image: '/products/5w40.JPG',
      popular: true,
    },
    {
      id: '4',
      size: '10 W 30',
      description: 'Classic All-Purpose Reliability',
      image: '/products/10w30.JPG',
    },
    {
      id: '5',
      size: '10 W 40',
      description: 'Heavy-Duty Workhorse',
      image: '/products/10w40.JPG',
    },
    {
      id: '6',
      size: '15 W 40',
      description: 'Diesel-Grade Durability',
      image: '/products/15w40.JPG',
    },
    {
      id: '7',
      size: '20 W 50',
      description: 'Maximum Viscosity Shield',
      image: '/products/20w50.JPG',
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setIsVisible(true)
        })
      },
      { threshold: 0.1, rootMargin: '50px' }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current)
    }
  }, [])

  return (
    <section
      id="products"
      ref={sectionRef}
      className="py-20 px-4 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-secondary">
          Our Premium{' '}
          <span className="bg-gradient-to-r from-primary via-accent to-yellow-400 bg-clip-text text-transparent">
            Products
          </span>
        </h2>
        <p className="text-center text-gray-600 mb-16 text-lg">
          Choose the perfect size for your needs
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`relative bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-500 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              } ${
                hoveredProduct === product.id
                  ? 'transform scale-105 shadow-2xl shadow-primary/30'
                  : ''
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : '0ms',
              }}
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
             

              <div className="relative w-full h-72 flex items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5">
                <Image
                  src={product.image}
                  alt={`Vako Oil ${product.size}`}
                  fill
                  className="object-contain"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                />
              </div>

              <div className="p-6">
                <div className="text-center">
                  <h3 className="text-3xl font-bold text-secondary mb-2">
                    Vako Oil
                  </h3>
                  <p className="text-5xl font-extrabold text-primary mb-2">
                    {product.size}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed min-h-[40px]">
                    {product.description}
                  </p>
                </div>
              </div>

              <div
                className={`absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none transition-opacity duration-300 ${
                  hoveredProduct === product.id ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
