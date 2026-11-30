// ─── Enums ────────────────────────────────────────────────────────────────────

export type UserRole = 'USER' | 'AGENCY' | 'ADMIN'

export type PriceType = 'FIXED' | 'HOURLY' | 'CUSTOM' | 'STARTING_FROM' | 'PER_PERSON' | 'NEGOTIABLE'

// ─── Core Entities ────────────────────────────────────────────────────────────

export interface Agency {
  id: number
  userId: number
  name: string
  slug: string
  description?: string
  logo?: string
  coverImage?: string
  address?: string
  city?: string
  country?: string
  phone?: string
  email?: string
  website?: string
  isVerified: boolean
  isActive: boolean
  rating: number
  totalReviews: number
  totalBookings: number
  createdAt: string
}

export interface User {
  id: number
  name: string
  email: string
  phone?: string
  avatar?: string
  role: UserRole
  isActive: boolean
  isEmailVerified: boolean
  agency?: Agency
  createdAt: string
  unreadNotifications?: number
}

export interface ServiceCategory {
  id: number
  name: string
  slug: string
  icon?: string
  description?: string
  sortOrder: number
  isActive: boolean
  _count?: {
    services: number
  }
}

export interface Service {
  id: number
  agencyId: number
  categoryId: number
  title: string
  slug: string
  description: string
  features?: string[]
  requirements?: string[]
  price: number
  priceType: PriceType
  currency: string
  duration?: number
  durationUnit?: string
  thumbnail?: string
  isFeatured: boolean
  isActive: boolean
  totalBookings: number
  rating: number
  totalReviews: number
  agency?: Agency
  category?: ServiceCategory
  createdAt: string
}

export interface Blog {
  id: number
  authorId: number
  title: string
  slug: string
  excerpt?: string
  content: string
  thumbnail?: string
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'
  publishedAt?: string
  author?: Pick<User, 'name' | 'avatar'>
  createdAt: string
}

// ─── API Response Shapes ──────────────────────────────────────────────────────

export interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

