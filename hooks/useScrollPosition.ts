'use client'

import { useState, useEffect } from 'react'

export function useScrollPosition(): number {
  const [scrollY, setScrollY] = useState<number>(0)

  useEffect(() => {
    // Set initial scroll position
    setScrollY(window.scrollY)

    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll, { passive: true })

    // Cleanup function to remove listener
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return scrollY
}

// Alternative hook with throttling for better performance
export function useThrottledScrollPosition(throttleMs: number = 100): number {
  const [scrollY, setScrollY] = useState<number>(0)

  useEffect(() => {
    let timeoutId: NodeJS.Timeout | null = null

    const handleScroll = () => {
      if (timeoutId !== null) return

      timeoutId = setTimeout(() => {
        setScrollY(window.scrollY)
        timeoutId = null
      }, throttleMs)
    }

    // Set initial position
    setScrollY(window.scrollY)

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (timeoutId) {
        clearTimeout(timeoutId)
      }
    }
  }, [throttleMs])

  return scrollY
}
