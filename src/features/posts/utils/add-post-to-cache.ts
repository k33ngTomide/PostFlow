import type { Post } from "@/features/posts/types/post"

/**
 * Returns a new list with the created post at the top.
 *
 * JSONPlaceholder answers every POST with id 101, so a second new post would
 * clash with the first. When the id is taken, the next free id is used.
 */
export function addPostToCache(posts: Post[], createdPost: Post): Post[] {
  const idTaken = posts.some((post) => post.id === createdPost.id)
  const id = idTaken
    ? Math.max(...posts.map((post) => post.id)) + 1
    : createdPost.id

  return [{ ...createdPost, id, isLocal: true }, ...posts]
}
