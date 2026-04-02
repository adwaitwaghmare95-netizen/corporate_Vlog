import Image from "next/image"
import Link from "next/link"
import { Clock, User } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import type { PostWithDetails } from "@/lib/types"

interface PostCardProps {
  post: PostWithDetails
  featured?: boolean
}

export function PostCard({ post, featured = false }: PostCardProps) {
  const publishedDate = post.published_at 
    ? new Date(post.published_at).toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })
    : null

  if (featured) {
    return (
      <Card className="group overflow-hidden border-0 bg-transparent shadow-none">
        <Link href={`/post/${post.slug}`} className="block">
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl">
            {post.featured_image ? (
              <Image
                src={post.featured_image}
                alt={post.featured_image_alt || post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
                priority
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-muted">
                <span className="text-4xl font-bold text-muted-foreground">TCB</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              {post.categories?.[0] && (
                <Badge className="mb-3 bg-primary text-primary-foreground">
                  {post.categories[0].name}
                </Badge>
              )}
              <h2 className="text-balance text-2xl font-bold text-white md:text-3xl lg:text-4xl">
                {post.title}
              </h2>
              <p className="mt-2 line-clamp-2 text-white/80">
                {post.excerpt}
              </p>
              <div className="mt-4 flex items-center gap-4 text-sm text-white/70">
                <div className="flex items-center gap-1.5">
                  <User className="h-4 w-4" />
                  <span>{post.author?.name}</span>
                </div>
                {publishedDate && (
                  <span>{publishedDate}</span>
                )}
                <div className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  <span>{post.reading_time_minutes} min read</span>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </Card>
    )
  }

  return (
    <Card className="group overflow-hidden border border-border transition-shadow hover:shadow-lg">
      <Link href={`/post/${post.slug}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden">
          {post.featured_image ? (
            <Image
              src={post.featured_image}
              alt={post.featured_image_alt || post.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-muted">
              <span className="text-2xl font-bold text-muted-foreground">TCB</span>
            </div>
          )}
        </div>
        <CardContent className="p-5">
          {post.categories?.[0] && (
            <Badge variant="secondary" className="mb-2">
              {post.categories[0].name}
            </Badge>
          )}
          <h3 className="text-balance text-lg font-semibold leading-snug text-foreground group-hover:text-primary">
            {post.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
            {post.excerpt}
          </p>
          <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <User className="h-3.5 w-3.5" />
              <span>{post.author?.name}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              <span>{post.reading_time_minutes} min</span>
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  )
}
