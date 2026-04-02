import { getPublishedPosts } from "@/lib/queries"

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://tcb.vercel.app"
  const posts = await getPublishedPosts(50)

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>The Corporate Blog</title>
    <link>${baseUrl}</link>
    <description>Expert insights on technology, design, engineering, and business strategy from industry leaders.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml"/>
    ${posts
      .map(
        (post) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${baseUrl}/post/${post.slug}</link>
      <guid isPermaLink="true">${baseUrl}/post/${post.slug}</guid>
      <description><![CDATA[${post.excerpt || ""}]]></description>
      <pubDate>${post.published_at ? new Date(post.published_at).toUTCString() : ""}</pubDate>
      <author>${post.author?.name || "TCB Team"}</author>
      ${post.categories?.map((cat) => `<category>${cat.name}</category>`).join("\n      ") || ""}
    </item>`
      )
      .join("")}
  </channel>
</rss>`

  return new Response(rss, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "s-maxage=3600, stale-while-revalidate",
    },
  })
}
