'use client'

import { useEffect, useState, RefObject } from 'react'

interface UseScrollAnimationOptions {
  threshold?: number
  rootMargin?: string
}

export function useScrollAnimation(
  options: UseScrollAnimationOptions = {}
): Set<string> {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set())

  useEffect(() => {
    const observerOptions: IntersectionObserverInit = {
      threshold: options.threshold || 0.1,
      rootMargin: options.rootMargin || '0px',
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const sectionId = entry.target.id

        if (entry.isIntersecting && sectionId) {
          setVisibleSections((prev) => {
            const newSet = new Set(prev)
            newSet.add(sectionId)
            return newSet
          })
        }
      })
    }, observerOptions)

    // Observe all sections with IDs
    const sections = document.querySelectorAll('section[id]')
    sections.forEach((section) => observer.observe(section))

    // Cleanup function
    return () => {
      sections.forEach((section) => observer.unobserve(section))
      observer.disconnect()
    }
  }, [options.threshold, options.rootMargin])

  return visibleSections
}

// Alternative hook for single element observation
export function useIntersectionObserver(
  elementRef: RefObject<Element>,
  options: UseScrollAnimationOptions = {}
): boolean {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const observerOptions: IntersectionObserverInit = {
      threshold: options.threshold || 0.1,
      rootMargin: options.rootMargin || '0px',
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      })
    }, observerOptions)

    observer.observe(element)

    return () => {
      observer.unobserve(element)
      observer.disconnect()
    }
  }, [elementRef, options.threshold, options.rootMargin])

  return isVisible
}
