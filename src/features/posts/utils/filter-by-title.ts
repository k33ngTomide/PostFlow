import type { Post } from "@/features/posts/types/post"

/** Case-insensitive title search. A blank query returns every post. */
export function filterByTitle(posts: Post[], query: string): Post[] {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return posts

  return posts.filter((post) => post.title.toLowerCase().includes(normalized))
}
