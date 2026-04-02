export type UserRole = 'admin' | 'editor' | 'writer'
export type PostStatus = 'draft' | 'published' | 'archived'

export interface User {
  id: string
  email: string
  password_hash: string
  name: string
  role: UserRole
  avatar_url: string | null
  bio: string | null
  created_at: Date
  updated_at: Date
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  created_at: Date
}

export interface Post {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string
  featured_image_url: string | null
  author_id: string
  category_id: string | null
  status: PostStatus
  published_at: Date | null
  meta_title: string | null
  meta_description: string | null
  created_at: Date
  updated_at: Date
  // Joined fields
  author_name?: string
  author_avatar?: string | null
  category_name?: string | null
  category_slug?: string | null
  view_count?: number
}

export interface Image {
  id: string
  url: string
  alt_text: string | null
  uploaded_by: string
  created_at: Date
}

export interface PostView {
  id: string
  post_id: string
  viewed_at: Date
  ip_hash: string | null
  user_agent: string | null
}

export interface AuditLog {
  id: string
  user_id: string
  action: string
  entity_type: string
  entity_id: string | null
  details: Record<string, unknown> | null
  created_at: Date
}

export interface JWTPayload {
  userId: string
  email: string
  role: UserRole
  name: string
}

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}
