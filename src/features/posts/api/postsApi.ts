import axios from "axios"
import type { CreatePostInput, Post } from "@/features/posts/types/post"

export const apiClient = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    "https://jsonplaceholder.typicode.com",
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
})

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
