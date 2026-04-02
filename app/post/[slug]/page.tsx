import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PostCard } from "@/components/post-card"
import { getPostBySlug, getPublishedPosts, getPostsByCategory } from "@/lib/queries"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Clock, Calendar, ArrowLeft, Share2, BookmarkPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Metadata } from "next"

export const revalidate = 60

interface PostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return { title: "Post Not Found" }
  }

  return {
    title: post.seo_title || post.title,
    description: post.seo_description || post.excerpt,
    openGraph: {
      title: post.seo_title || post.title,
      description: post.seo_description || post.excerpt || "",
      type: "article",
      publishedTime: post.published_at || undefined,
      authors: post.author?.name ? [post.author.name] : undefined,
      images: post.featured_image ? [{ url: post.featured_image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.seo_title || post.title,
      description: post.seo_description || post.excerpt || "",
      images: post.featured_image ? [post.featured_image] : undefined,
    },
  }
}

// Render post content from JSONB
function renderContent(content: unknown) {
  if (!content || !Array.isArray(content)) return null

  return content.map((block, index) => {
    switch (block.type) {
      case "heading":
        const HeadingTag = `h${block.level}` as keyof JSX.IntrinsicElements
        const headingClasses = {
          1: "text-3xl font-bold mt-8 mb-4",
          2: "text-2xl font-bold mt-8 mb-4",
          3: "text-xl font-semibold mt-6 mb-3",
        }
        return (
          <HeadingTag 
            key={index} 
            className={headingClasses[block.level as keyof typeof headingClasses] || "text-lg font-medium mt-4 mb-2"}
          >
            {block.text}
          </HeadingTag>
        )
      case "paragraph":
        return (
          <p key={index} className="mb-4 leading-relaxed text-muted-foreground">
            {block.text}
          </p>
        )
      case "list":
        return (
          <ul key={index} className="mb-4 ml-6 list-disc space-y-2 text-muted-foreground">
            {block.items?.map((item: string, i: number) => (
              <li key={i} className="leading-relaxed">{item}</li>
            ))}
          </ul>
        )
      case "blockquote":
        return (
          <blockquote key={index} className="my-6 border-l-4 border-primary pl-4 italic text-muted-foreground">
            {block.text}
          </blockquote>
        )
      case "code":
        return (
          <pre key={index} className="my-4 overflow-x-auto rounded-lg bg-muted p-4 text-sm">
            <code>{block.text}</code>
          </pre>
        )
      default:
        return null
    }
  })
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post || post.status !== "PUBLISHED") {
    notFound()
  }

  const publishedDate = post.published_at
    ? new Date(post.published_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null

  // Get related posts from the same category
  const categorySlug = post.categories?.[0]?.slug
  let relatedPosts = categorySlug ? await getPostsByCategory(categorySlug, 4) : []
  relatedPosts = relatedPosts.filter((p) => p.id !== post.id).slice(0, 3)

  // If not enough related posts, get recent posts
  if (relatedPosts.length < 3) {
    const recentPosts = await getPublishedPosts(4)
    const filtered = recentPosts.filter(
      (p) => p.id !== post.id && !relatedPosts.some((r) => r.id === p.id)
    )
    relatedPosts = [...relatedPosts, ...filtered].slice(0, 3)
  }

  // JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.featured_image,
    author: {
      "@type": "Person",
      name: post.author?.name,
    },
    publisher: {
      "@type": "Organization",
      name: "The Corporate Blog",
      logo: {
        "@type": "ImageObject",
        url: "/logo.png",
      },
    },
    datePublished: post.published_at,
    dateModified: post.updated_at,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          {/* Back link */}
          <div className="mx-auto max-w-4xl px-4 pt-6 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>

          <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
            {/* Header */}
            <header className="mb-8">
              {/* Categories */}
              <div className="mb-4 flex flex-wrap gap-2">
                {post.categories?.map((category) => (
                  <Link key={category.id} href={`/category/${category.slug}`}>
                    <Badge variant="secondary">{category.name}</Badge>
                  </Link>
                ))}
                {post.is_sponsored && (
                  <Badge variant="outline">Sponsored</Badge>
                )}
              </div>

              {/* Title */}
              <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                {post.title}
              </h1>

              {/* Excerpt */}
              {post.excerpt && (
                <p className="mt-4 text-xl text-muted-foreground">{post.excerpt}</p>
              )}

              {/* Meta */}
              <div className="mt-6 flex flex-wrap items-center gap-4 border-b border-border pb-6">
                {/* Author */}
                <Link
                  href={`/author/${post.author?.slug}`}
                  className="flex items-center gap-3 transition-opacity hover:opacity-80"
                >
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={post.author?.avatar_url || ""} alt={post.author?.name || ""} />
                    <AvatarFallback>
                      {post.author?.name
                        ?.split(" ")
                        .map((n) => n[0])
                        .join("") || "?"}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium text-foreground">{post.author?.name}</p>
                    <p className="text-xs text-muted-foreground">{post.author?.bio?.slice(0, 50)}</p>
                  </div>
                </Link>

                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  {publishedDate && (
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4" />
                      <span>{publishedDate}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    <span>{post.reading_time_minutes} min read</span>
                  </div>
                </div>

                <div className="ml-auto flex gap-2">
                  <Button variant="outline" size="sm">
                    <Share2 className="mr-1 h-4 w-4" />
                    Share
                  </Button>
                  <Button variant="outline" size="sm">
                    <BookmarkPlus className="mr-1 h-4 w-4" />
                    Save
                  </Button>
                </div>
              </div>
            </header>

            {/* Featured Image */}
            {post.featured_image && (
              <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-xl">
                <Image
                  src={post.featured_image}
                  alt={post.featured_image_alt || post.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 896px"
                />
              </div>
            )}

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              {renderContent(post.content)}
            </div>

            {/* Tags/Categories at end */}
            <footer className="mt-12 border-t border-border pt-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm text-muted-foreground">Categories:</span>
                {post.categories?.map((category) => (
                  <Link key={category.id} href={`/category/${category.slug}`}>
                    <Badge variant="secondary">{category.name}</Badge>
                  </Link>
                ))}
              </div>
            </footer>
          </article>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <section className="border-t border-border bg-muted/30">
              <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <h2 className="text-2xl font-bold text-foreground">Related Articles</h2>
                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {relatedPosts.map((relatedPost) => (
                    <PostCard key={relatedPost.id} post={relatedPost} />
                  ))}
                </div>
              </div>
            </section>
          )}
        </main>

        <Footer />
      </div>
    </>
  )
}
