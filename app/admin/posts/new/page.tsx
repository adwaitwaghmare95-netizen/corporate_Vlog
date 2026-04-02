import { getCategories, getAllUsers } from "@/lib/queries"
import { PostEditor } from "@/components/admin/post-editor"

export default async function NewPostPage() {
  const [categories, users] = await Promise.all([
    getCategories(),
    getAllUsers(),
  ])

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">New Post</h1>
        <p className="mt-1 text-muted-foreground">
          Create a new blog post
        </p>
      </div>

      <PostEditor categories={categories} users={users} />
    </div>
  )
}
