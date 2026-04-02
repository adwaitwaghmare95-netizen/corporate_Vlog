import { NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"

// GET all posts (with optional filters)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const category = searchParams.get("category")
    const limit = parseInt(searchParams.get("limit") || "10")
    const offset = parseInt(searchParams.get("offset") || "0")

    let posts

    if (status && category) {
      posts = await sql`
        SELECT 
          p.*,
          json_build_object('id', u.id, 'name', u.name, 'slug', u.slug) as author,
          COALESCE(json_agg(json_build_object('id', c.id, 'name', c.name, 'slug', c.slug)) FILTER (WHERE c.id IS NOT NULL), '[]') as categories
        FROM posts p
        LEFT JOIN users u ON p.author_id = u.id
        LEFT JOIN post_categories pc ON p.id = pc.post_id
        LEFT JOIN categories c ON pc.category_id = c.id
        WHERE p.status = ${status}
          AND EXISTS (
            SELECT 1 FROM post_categories pc2
            JOIN categories c2 ON pc2.category_id = c2.id
            WHERE pc2.post_id = p.id AND c2.slug = ${category}
          )
        GROUP BY p.id, u.id
        ORDER BY p.published_at DESC
        LIMIT ${limit} OFFSET ${offset}
      `
    } else if (status) {
      posts = await sql`
        SELECT 
          p.*,
          json_build_object('id', u.id, 'name', u.name, 'slug', u.slug) as author,
          COALESCE(json_agg(json_build_object('id', c.id, 'name', c.name, 'slug', c.slug)) FILTER (WHERE c.id IS NOT NULL), '[]') as categories
        FROM posts p
        LEFT JOIN users u ON p.author_id = u.id
        LEFT JOIN post_categories pc ON p.id = pc.post_id
        LEFT JOIN categories c ON pc.category_id = c.id
        WHERE p.status = ${status}
        GROUP BY p.id, u.id
        ORDER BY p.published_at DESC
        LIMIT ${limit} OFFSET ${offset}
      `
    } else {
      posts = await sql`
        SELECT 
          p.*,
          json_build_object('id', u.id, 'name', u.name, 'slug', u.slug) as author,
          COALESCE(json_agg(json_build_object('id', c.id, 'name', c.name, 'slug', c.slug)) FILTER (WHERE c.id IS NOT NULL), '[]') as categories
        FROM posts p
        LEFT JOIN users u ON p.author_id = u.id
        LEFT JOIN post_categories pc ON p.id = pc.post_id
        LEFT JOIN categories c ON pc.category_id = c.id
        GROUP BY p.id, u.id
        ORDER BY p.updated_at DESC
        LIMIT ${limit} OFFSET ${offset}
      `
    }

    return NextResponse.json(posts)
  } catch (error) {
    console.error("Error fetching posts:", error)
    return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 })
  }
}

// CREATE new post
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      title,
      slug,
      excerpt,
      content,
      featured_image,
      featured_image_alt,
      author_id,
      category_id,
      status,
      seo_title,
      seo_description,
      is_sponsored,
      reading_time_minutes,
    } = body

    // Validate required fields
    if (!title || !slug || !author_id) {
      return NextResponse.json(
        { error: "Title, slug, and author are required" },
        { status: 400 }
      )
    }

    // Check if slug already exists
    const existing = await sql`SELECT id FROM posts WHERE slug = ${slug}`
    if (existing.length > 0) {
      return NextResponse.json(
        { error: "A post with this slug already exists" },
        { status: 400 }
      )
    }

    // Create the post
    const published_at = status === "PUBLISHED" ? new Date().toISOString() : null

    const result = await sql`
      INSERT INTO posts (
        title, slug, excerpt, content, featured_image, featured_image_alt,
        author_id, status, seo_title, seo_description, is_sponsored,
        reading_time_minutes, published_at
      ) VALUES (
        ${title}, ${slug}, ${excerpt || null}, ${JSON.stringify(content) || "[]"},
        ${featured_image || null}, ${featured_image_alt || null},
        ${author_id}, ${status || "DRAFT"}, ${seo_title || null},
        ${seo_description || null}, ${is_sponsored || false},
        ${reading_time_minutes || 5}, ${published_at}
      )
      RETURNING *
    `

    const post = result[0]

    // Add category relationship if provided
    if (category_id) {
      await sql`
        INSERT INTO post_categories (post_id, category_id)
        VALUES (${post.id}, ${category_id})
        ON CONFLICT DO NOTHING
      `
    }

    return NextResponse.json(post, { status: 201 })
  } catch (error) {
    console.error("Error creating post:", error)
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 })
  }
}
