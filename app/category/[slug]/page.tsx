import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PostCard } from "@/components/post-card"
import { getCategoryBySlug, getPostsByCategory, getCategories } from "@/lib/queries"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import type { Metadata } from "next"

export const revalidate = 60

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) {
    return { title: "Category Not Found" }
  }

  return {
    title: category.seo_title || `${category.name} Articles`,
    description: category.seo_description || category.description || `Browse all ${category.name} articles on The Corporate Blog.`,
    openGraph: {
      title: category.seo_title || `${category.name} Articles`,
      description: category.seo_description || category.description || "",
    },
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const [category, posts, categories] = await Promise.all([
    getCategoryBySlug(slug),
    getPostsByCategory(slug, 20),
    getCategories(),
  ])

  if (!category) {
    notFound()
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Category Header */}
        <section className="border-b border-border bg-gradient-to-b from-muted/50 to-background">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="text-center">
              <Badge variant="secondary" className="mb-4 px-4 py-1">
                Category
              </Badge>
              <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                {category.name}
              </h1>
              {category.description && (
                <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                  {category.description}
                </p>
              )}
            </div>

            {/* Other categories */}
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {categories
                .filter((c) => c.slug !== slug)
                .map((cat) => (
                  <Link key={cat.id} href={`/category/${cat.slug}`}>
                    <Badge
                      variant="outline"
                      className="px-4 py-1.5 text-sm transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      {cat.name}
                    </Badge>
                  </Link>
                ))}
            </div>
          </div>
        </section>

        {/* Posts Grid */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          {posts.length > 0 ? (
            <>
              <p className="mb-6 text-sm text-muted-foreground">
                {posts.length} article{posts.length !== 1 ? "s" : ""} found
              </p>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            </>
          ) : (
            <div className="py-12 text-center">
              <p className="text-lg text-muted-foreground">
                No articles found in this category yet.
              </p>
              <Link
                href="/"
                className="mt-4 inline-block text-sm font-medium text-primary hover:underline"
              >
                Browse all articles
              </Link>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  )
}
