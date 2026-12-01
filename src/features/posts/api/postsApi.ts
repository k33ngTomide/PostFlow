import { apiClient } from "@/lib/api-client"
import type { CreatePostInput, Post } from "@/features/posts/types/post"

export async function getPosts(): Promise<Post[]> {
  const response = await apiClient.get<Post[]>("/posts")
  return response.data
}

export async function getPost(id: number): Promise<Post> {
  const response = await apiClient.get<Post>(`/posts/${id}`)
  return response.data
}

export async function createPost(input: CreatePostInput): Promise<Post> {
  const response = await apiClient.post<Post>("/posts", input)
  return response.data
}
