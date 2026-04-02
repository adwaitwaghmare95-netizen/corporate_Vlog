import { MetadataRoute } from "next"
import { getPublishedPosts, getCategories, getAllUsers } from "@/lib/queries"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://tcb.vercel.app"

  const [posts, categories, users] = await Promise.all([
    getPublishedPosts(100),
    getCategories(),
    getAllUsers(),
  ])

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ]

  // Post pages
  const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/post/${post.slug}`,
    lastModified: new Date(post.updated_at),
    changeFrequency: "weekly",
    priority: 0.9,
  }))

  // Category pages
  const categoryPages: MetadataRoute.Sitemap = categories.map((category) => ({
    url: `${baseUrl}/category/${category.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }))

  // Author pages
  const authorPages: MetadataRoute.Sitemap = users.map((user) => ({
    url: `${baseUrl}/author/${user.slug}`,
    lastModified: new Date(user.updated_at),
    changeFrequency: "weekly",
    priority: 0.7,
  }))

  return [...staticPages, ...postPages, ...categoryPages, ...authorPages]
}
