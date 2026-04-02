import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PostCard } from "@/components/post-card"
import { getAuthorBySlug, getPostsByAuthor } from "@/lib/queries"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import type { Metadata } from "next"

export const revalidate = 60

interface AuthorPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: AuthorPageProps): Promise<Metadata> {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)

  if (!author) {
    return { title: "Author Not Found" }
  }

  return {
    title: `${author.name} - Author`,
    description: author.bio || `Articles by ${author.name} on The Corporate Blog.`,
    openGraph: {
      title: `${author.name} - Author`,
      description: author.bio || `Articles by ${author.name}`,
      type: "profile",
    },
  }
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params
  const [author, posts] = await Promise.all([
    getAuthorBySlug(slug),
    getPostsByAuthor(slug, 20),
  ])

  if (!author) {
    notFound()
  }

  const roleLabel = {
    ADMIN: "Administrator",
    EDITOR: "Editor",
    WRITER: "Writer",
  }[author.role] || "Author"

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Author Header */}
        <section className="border-b border-border bg-gradient-to-b from-muted/50 to-background">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <Avatar className="h-24 w-24">
                <AvatarImage src={author.avatar_url || ""} alt={author.name} />
                <AvatarFallback className="text-2xl">
                  {author.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>

              <Badge variant="secondary" className="mt-4">
                {roleLabel}
              </Badge>

              <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {author.name}
              </h1>

              {author.bio && (
                <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                  {author.bio}
                </p>
              )}

              <p className="mt-4 text-sm text-muted-foreground">
                {posts.length} article{posts.length !== 1 ? "s" : ""} published
              </p>
            </div>
          </div>
        </section>

        {/* Author's Posts */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-2xl font-bold text-foreground">
            Articles by {author.name}
          </h2>

          {posts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="py-12 text-center">
              <p className="text-lg text-muted-foreground">
                No published articles yet.
              </p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  )
}
