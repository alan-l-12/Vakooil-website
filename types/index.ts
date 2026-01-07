export interface Product {
  id: string
  name: string
  size: string
  price: number
  description: string
  image: string
  category?: string
  inStock?: boolean
}

export interface Testimonial {
  id: string
  name: string
  text: string
  rating: number
  position?: string
  company?: string
  avatar?: string
  date?: string
}

export interface Feature {
  id: string
  icon: string
  title: string
  description: string
  color?: string
}

export interface ContactForm {
  name: string
  email: string
  phone?: string
  message: string
}

export interface SectionProps {
  className?: string
  children?: React.ReactNode
}
