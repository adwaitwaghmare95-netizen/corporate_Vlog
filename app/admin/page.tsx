import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getAllPosts, getAllUsers, getCategories } from "@/lib/queries"
import { FileText, Users, FolderOpen, Eye, TrendingUp, Clock } from "lucide-react"
import Link from "next/link"

export default async function AdminDashboardPage() {
  const [posts, users, categories] = await Promise.all([
    getAllPosts(),
    getAllUsers(),
    getCategories(),
  ])

  const publishedPosts = posts.filter((p) => p.status === "PUBLISHED")
  const draftPosts = posts.filter((p) => p.status === "DRAFT")
  const recentPosts = posts.slice(0, 5)

  const stats = [
    {
      title: "Total Posts",
      value: posts.length,
      description: `${publishedPosts.length} published, ${draftPosts.length} drafts`,
      icon: FileText,
      href: "/admin/posts",
    },
    {
      title: "Categories",
      value: categories.length,
      description: "Active categories",
      icon: FolderOpen,
      href: "/admin/categories",
    },
    {
      title: "Team Members",
      value: users.length,
      description: "Writers and editors",
      icon: Users,
      href: "/admin/users",
    },
    {
      title: "Page Views",
      value: "2.4K",
      description: "Last 30 days",
      icon: Eye,
      href: "/admin",
    },
  ]

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-1 text-muted-foreground">
          Welcome back! Here&apos;s an overview of your blog.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link key={stat.title} href={stat.href}>
            <Card className="transition-shadow hover:shadow-md">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Recent Posts */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Posts</CardTitle>
                <CardDescription>Latest content updates</CardDescription>
              </div>
              <Link
                href="/admin/posts"
                className="text-sm text-primary hover:underline"
              >
                View all
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPosts.map((post) => (
                <div
                  key={post.id}
                  className="flex items-start justify-between gap-4"
                >
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/admin/posts/${post.id}`}
                      className="font-medium hover:text-primary"
                    >
                      <p className="truncate">{post.title}</p>
                    </Link>
                    <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{post.author?.name}</span>
                      <span>•</span>
                      <span>
                        {new Date(post.updated_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <Badge
                    variant={
                      post.status === "PUBLISHED" ? "default" : "secondary"
                    }
                  >
                    {post.status.toLowerCase()}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-2">
              <Link href="/admin/posts/new">
                <div className="flex items-center gap-3 rounded-lg border border-border p-4 transition-colors hover:bg-accent">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">New Post</p>
                    <p className="text-xs text-muted-foreground">
                      Create a new article
                    </p>
                  </div>
                </div>
              </Link>

              <Link href="/admin/categories">
                <div className="flex items-center gap-3 rounded-lg border border-border p-4 transition-colors hover:bg-accent">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <FolderOpen className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Categories</p>
                    <p className="text-xs text-muted-foreground">
                      Manage categories
                    </p>
                  </div>
                </div>
              </Link>

              <Link href="/admin/users">
                <div className="flex items-center gap-3 rounded-lg border border-border p-4 transition-colors hover:bg-accent">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Team</p>
                    <p className="text-xs text-muted-foreground">
                      Manage users
                    </p>
                  </div>
                </div>
              </Link>

              <Link href="/" target="_blank">
                <div className="flex items-center gap-3 rounded-lg border border-border p-4 transition-colors hover:bg-accent">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <TrendingUp className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">View Blog</p>
                    <p className="text-xs text-muted-foreground">
                      Open public site
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Draft Posts */}
        {draftPosts.length > 0 && (
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <div>
                  <CardTitle>Drafts</CardTitle>
                  <CardDescription>
                    Posts waiting to be published
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {draftPosts.slice(0, 6).map((post) => (
                  <Link
                    key={post.id}
                    href={`/admin/posts/${post.id}`}
                    className="block rounded-lg border border-border p-4 transition-colors hover:bg-accent"
                  >
                    <p className="font-medium">{post.title}</p>
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                      {post.excerpt || "No excerpt yet..."}
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      Last edited{" "}
                      {new Date(post.updated_at).toLocaleDateString()}
                    </p>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
