import { NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"

interface RouteParams {
  params: Promise<{ id: string }>
}

// GET single post by ID
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params

    const posts = await sql`
      SELECT 
        p.*,
        json_build_object('id', u.id, 'name', u.name, 'slug', u.slug, 'avatar_url', u.avatar_url, 'bio', u.bio) as author,
        COALESCE(json_agg(json_build_object('id', c.id, 'name', c.name, 'slug', c.slug)) FILTER (WHERE c.id IS NOT NULL), '[]') as categories
      FROM posts p
      LEFT JOIN users u ON p.author_id = u.id
      LEFT JOIN post_categories pc ON p.id = pc.post_id
      LEFT JOIN categories c ON pc.category_id = c.id
      WHERE p.id = ${id}
      GROUP BY p.id, u.id
    `

    if (posts.length === 0) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 })
    }

    return NextResponse.json(posts[0])
  } catch (error) {
    console.error("Error fetching post:", error)
    return NextResponse.json({ error: "Failed to fetch post" }, { status: 500 })
  }
}

// UPDATE post
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params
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

    // Check if post exists
    const existing = await sql`SELECT * FROM posts WHERE id = ${id}`
    if (existing.length === 0) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 })
    }

    // Check if new slug conflicts with another post
    if (slug !== existing[0].slug) {
      const slugCheck = await sql`SELECT id FROM posts WHERE slug = ${slug} AND id != ${id}`
      if (slugCheck.length > 0) {
        return NextResponse.json(
          { error: "A post with this slug already exists" },
          { status: 400 }
        )
      }
    }

    // Handle published_at
    const wasPublished = existing[0].status === "PUBLISHED"
    const nowPublished = status === "PUBLISHED"
    let published_at = existing[0].published_at

    if (!wasPublished && nowPublished) {
      published_at = new Date().toISOString()
    }

    // Update the post
    const result = await sql`
      UPDATE posts SET
        title = ${title},
        slug = ${slug},
        excerpt = ${excerpt || null},
        content = ${JSON.stringify(content)},
        featured_image = ${featured_image || null},
        featured_image_alt = ${featured_image_alt || null},
        author_id = ${author_id},
        status = ${status},
        seo_title = ${seo_title || null},
        seo_description = ${seo_description || null},
        is_sponsored = ${is_sponsored || false},
        reading_time_minutes = ${reading_time_minutes || 5},
        published_at = ${published_at},
        updated_at = NOW()
      WHERE id = ${id}
      RETURNING *
    `

    // Update category relationship
    if (category_id) {
      // Remove existing categories and add the new one
      await sql`DELETE FROM post_categories WHERE post_id = ${id}`
      await sql`
        INSERT INTO post_categories (post_id, category_id)
        VALUES (${id}, ${category_id})
        ON CONFLICT DO NOTHING
      `
    }

    return NextResponse.json(result[0])
  } catch (error) {
    console.error("Error updating post:", error)
    return NextResponse.json({ error: "Failed to update post" }, { status: 500 })
  }
}

// DELETE post
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params

    const result = await sql`
      DELETE FROM posts WHERE id = ${id}
      RETURNING id
    `

    if (result.length === 0) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting post:", error)
    return NextResponse.json({ error: "Failed to delete post" }, { status: 500 })
  }
}
