import { Testimonial } from '@/types'
import { Feature } from '@/types'

// Testimonials Array
export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Karim R.',
    text: 'As someone who pushes my turbocharged engine hard, I need oil I can trust. TurboOil has never let me down. Even after track days in extreme heat, oil analysis shows minimal breakdown. Outstanding product for performance applications.',
    rating: 5,
    position: 'Auto Enthusiast',
    company: 'Pro Auto Service',
    avatar: '/avatars/karim.jpg',
    date: '2025-11-05',
  },
  {
    id: '2',
    name: 'Omar T.',
    text: 'We recommend TurboOil to all our customers now. Whether it is a compact car or a heavy-duty truck, we have the right grade in stock. Our clients report fewer engine issues and longer service intervals.',
    rating: 5,
    position: 'Service Center Owner',
    company: 'Logistics Pro',
    avatar: '/avatars/omar.jpg',
    date: '2025-10-22',
  },
  {
    id: '3',
    name: 'Hassan A.',
    text: 'My 1985 Mercedes requires special care, and TurboOil provides the heavy-duty protection these older engines need. No leaks, excellent oil pressure, and the peace of mind that comes with premium quality.',
    rating: 5,
    position: 'Vintage Car Collector',
    company: 'Classic Auto Club',
    avatar: '/avatars/hassan.jpg',
    date: '2025-10-08',
  },
]


// Features Array
export const FEATURES: Feature[] = [
  {
    id: '1',
    icon: 'zap',
    title: 'Performance',
    description: 'Advanced synthetic formula engineered to deliver peak engine performance under all driving conditions with optimal combustion efficiency and responsive power delivery',
    color: 'primary',
  },
  {
    id: '2',
    icon: 'shield',
    title: 'Protection',
    description: 'Superior wear protection technology creates a resilient barrier between moving parts, defending against friction, heat, and contaminants while preventing sludge buildup',
    color: 'primary',
  },
  {
    id: '3',
    icon: 'clock',
    title: 'Long Life',
    description: 'Extended drain intervals and exceptional thermal stability mean fewer oil changes without compromising protection, maximizing engine longevity and reducing maintenance costs',
    color: 'primary',
  },
  {
    id: '4',
    icon: 'droplet',
    title: 'Efficiency',
    description: 'Low-friction synthetic base oils reduce internal engine resistance, improving fuel economy while maintaining full protection with enhanced flow characteristics',
    color: 'primary',
  },
]


// Navigation Links Array
export interface NavLink {
  id: string
  label: string
  href: string
}


export const NAV_LINKS: NavLink[] = [
  {
    id: 'home',
    label: 'Home',
    href: '#home',
  },
  {
    id: 'about',
    label: 'About',
    href: '#about',
  },
  {
    id: 'products',
    label: 'Products',
    href: '#products',
  },
  {
    id: 'contact',
    label: 'Contact',
    href: '#contact',
  },
]


// Additional Constants
export const COMPANY_INFO = {
  name: 'TurboOil',
  tagline: 'Premium Motor Oil Solutions',
  email: 'info@turbooil.com',
  phone: '+1 (555) 123-4567',
  address: '123 Oil Street, Engine City, EC 12345',
  founded: 2005,
}


export const SOCIAL_LINKS = {
  facebook: 'https://facebook.com/turbooil',
  instagram: 'https://instagram.com/turbooil',
  twitter: 'https://twitter.com/turbooil',
  linkedin: 'https://linkedin.com/company/turbooil',
}


// Animation Configuration
export const ANIMATION_CONFIG = {
  staggerDelay: 150,
  fadeInDuration: 800,
  hoverScale: 1.05,
  transitionDuration: 300,
}


// Intersection Observer Options
export const OBSERVER_OPTIONS = {
  threshold: 0.1,
  rootMargin: '50px',
}
