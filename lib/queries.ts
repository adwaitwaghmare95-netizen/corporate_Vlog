import { sql } from "@/lib/db"
import type { PostWithDetails, Category, User } from "@/lib/types"

// Get all published posts with author and categories
export async function getPublishedPosts(limit = 10, offset = 0): Promise<PostWithDetails[]> {
  const posts = await sql`
    SELECT 
      p.*,
      json_build_object(
        'id', u.id,
        'name', u.name,
        'slug', u.slug,
        'avatar_url', u.avatar_url,
        'bio', u.bio
      ) as author,
      COALESCE(
        json_agg(
          json_build_object('id', c.id, 'name', c.name, 'slug', c.slug)
        ) FILTER (WHERE c.id IS NOT NULL),
        '[]'
      ) as categories
    FROM posts p
    LEFT JOIN users u ON p.author_id = u.id
    LEFT JOIN post_categories pc ON p.id = pc.post_id
    LEFT JOIN categories c ON pc.category_id = c.id
    WHERE p.status = 'PUBLISHED'
    GROUP BY p.id, u.id, u.name, u.slug, u.avatar_url, u.bio
    ORDER BY p.published_at DESC
    LIMIT ${limit}
    OFFSET ${offset}
  `
  return posts as PostWithDetails[]
}

// Get a single post by slug
export async function getPostBySlug(slug: string): Promise<PostWithDetails | null> {
  const posts = await sql`
    SELECT 
      p.*,
      json_build_object(
        'id', u.id,
        'name', u.name,
        'slug', u.slug,
        'avatar_url', u.avatar_url,
        'bio', u.bio
      ) as author,
      COALESCE(
        json_agg(
          json_build_object('id', c.id, 'name', c.name, 'slug', c.slug)
        ) FILTER (WHERE c.id IS NOT NULL),
        '[]'
      ) as categories
    FROM posts p
    LEFT JOIN users u ON p.author_id = u.id
    LEFT JOIN post_categories pc ON p.id = pc.post_id
    LEFT JOIN categories c ON pc.category_id = c.id
    WHERE p.slug = ${slug}
    GROUP BY p.id, u.id, u.name, u.slug, u.avatar_url, u.bio
  `
  return (posts[0] as PostWithDetails) || null
}

// Get posts by category
export async function getPostsByCategory(categorySlug: string, limit = 10): Promise<PostWithDetails[]> {
  const posts = await sql`
    SELECT 
      p.*,
      json_build_object(
        'id', u.id,
        'name', u.name,
        'slug', u.slug,
        'avatar_url', u.avatar_url,
        'bio', u.bio
      ) as author,
      COALESCE(
        json_agg(
          json_build_object('id', c.id, 'name', c.name, 'slug', c.slug)
        ) FILTER (WHERE c.id IS NOT NULL),
        '[]'
      ) as categories
    FROM posts p
    LEFT JOIN users u ON p.author_id = u.id
    LEFT JOIN post_categories pc ON p.id = pc.post_id
    LEFT JOIN categories c ON pc.category_id = c.id
    WHERE p.status = 'PUBLISHED'
      AND EXISTS (
        SELECT 1 FROM post_categories pc2
        JOIN categories c2 ON pc2.category_id = c2.id
        WHERE pc2.post_id = p.id AND c2.slug = ${categorySlug}
      )
    GROUP BY p.id, u.id, u.name, u.slug, u.avatar_url, u.bio
    ORDER BY p.published_at DESC
    LIMIT ${limit}
  `
  return posts as PostWithDetails[]
}

// Get posts by author
export async function getPostsByAuthor(authorSlug: string, limit = 10): Promise<PostWithDetails[]> {
  const posts = await sql`
    SELECT 
      p.*,
      json_build_object(
        'id', u.id,
        'name', u.name,
        'slug', u.slug,
        'avatar_url', u.avatar_url,
        'bio', u.bio
      ) as author,
      COALESCE(
        json_agg(
          json_build_object('id', c.id, 'name', c.name, 'slug', c.slug)
        ) FILTER (WHERE c.id IS NOT NULL),
        '[]'
      ) as categories
    FROM posts p
    LEFT JOIN users u ON p.author_id = u.id
    LEFT JOIN post_categories pc ON p.id = pc.post_id
    LEFT JOIN categories c ON pc.category_id = c.id
    WHERE p.status = 'PUBLISHED' AND u.slug = ${authorSlug}
    GROUP BY p.id, u.id, u.name, u.slug, u.avatar_url, u.bio
    ORDER BY p.published_at DESC
    LIMIT ${limit}
  `
  return posts as PostWithDetails[]
}

// Get all categories
export async function getCategories(): Promise<Category[]> {
  const categories = await sql`
    SELECT * FROM categories ORDER BY name
  `
  return categories as Category[]
}

// Get category by slug
export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const categories = await sql`
    SELECT * FROM categories WHERE slug = ${slug}
  `
  return (categories[0] as Category) || null
}

// Get author by slug
export async function getAuthorBySlug(slug: string): Promise<User | null> {
  const users = await sql`
    SELECT id, email, name, slug, bio, avatar_url, role, created_at 
    FROM users WHERE slug = ${slug}
  `
  return (users[0] as User) || null
}

// Get all posts for admin (including drafts)
export async function getAllPosts(): Promise<PostWithDetails[]> {
  const posts = await sql`
    SELECT 
      p.*,
      json_build_object(
        'id', u.id,
        'name', u.name,
        'slug', u.slug,
        'avatar_url', u.avatar_url,
        'bio', u.bio
      ) as author,
      COALESCE(
        json_agg(
          json_build_object('id', c.id, 'name', c.name, 'slug', c.slug)
        ) FILTER (WHERE c.id IS NOT NULL),
        '[]'
      ) as categories
    FROM posts p
    LEFT JOIN users u ON p.author_id = u.id
    LEFT JOIN post_categories pc ON p.id = pc.post_id
    LEFT JOIN categories c ON pc.category_id = c.id
    GROUP BY p.id, u.id, u.name, u.slug, u.avatar_url, u.bio
    ORDER BY p.updated_at DESC
  `
  return posts as PostWithDetails[]
}

// Get all users for admin
export async function getAllUsers(): Promise<User[]> {
  const users = await sql`
    SELECT id, email, name, slug, bio, avatar_url, role, created_at, updated_at
    FROM users ORDER BY created_at DESC
  `
  return users as User[]
}

// Record post view
export async function recordPostView(postId: string, ipHash: string, userAgentHash: string): Promise<void> {
  await sql`
    INSERT INTO post_views (post_id, ip_hash, user_agent_hash)
    VALUES (${postId}, ${ipHash}, ${userAgentHash})
    ON CONFLICT (post_id, ip_hash, viewed_at) DO NOTHING
  `
}

// Get post view count
export async function getPostViewCount(postId: string): Promise<number> {
  const result = await sql`
    SELECT COUNT(*) as count FROM post_views WHERE post_id = ${postId}
  `
  return Number(result[0]?.count || 0)
}

// Search posts
export async function searchPosts(query: string, limit = 10): Promise<PostWithDetails[]> {
  const posts = await sql`
    SELECT 
      p.*,
      json_build_object(
        'id', u.id,
        'name', u.name,
        'slug', u.slug,
        'avatar_url', u.avatar_url,
        'bio', u.bio
      ) as author,
      COALESCE(
        json_agg(
          json_build_object('id', c.id, 'name', c.name, 'slug', c.slug)
        ) FILTER (WHERE c.id IS NOT NULL),
        '[]'
      ) as categories,
      ts_rank(
        to_tsvector('english', coalesce(p.title, '') || ' ' || coalesce(p.excerpt, '')),
        plainto_tsquery('english', ${query})
      ) as rank
    FROM posts p
    LEFT JOIN users u ON p.author_id = u.id
    LEFT JOIN post_categories pc ON p.id = pc.post_id
    LEFT JOIN categories c ON pc.category_id = c.id
    WHERE p.status = 'PUBLISHED'
      AND to_tsvector('english', coalesce(p.title, '') || ' ' || coalesce(p.excerpt, ''))
      @@ plainto_tsquery('english', ${query})
    GROUP BY p.id, u.id, u.name, u.slug, u.avatar_url, u.bio
    ORDER BY rank DESC, p.published_at DESC
    LIMIT ${limit}
  `
  return posts as PostWithDetails[]
}
