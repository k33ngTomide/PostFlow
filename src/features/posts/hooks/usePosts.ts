"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { createPost, getPost, getPosts } from "@/features/posts/api/postsApi"
import type { CreatePostInput, Post } from "@/features/posts/types/post"

export const postsQueryKey = ["posts"] as const

export function usePosts() {
  return useQuery({
    queryKey: postsQueryKey,
    queryFn: getPosts,
  })
}

export function usePost(id: number | null) {
  return useQuery({
    queryKey: ["posts", id],
    queryFn: () => getPost(id as number),
    enabled: id !== null,
  })
}

export function useCreatePost() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreatePostInput) => createPost(input),
    onSuccess: (createdPost) => {
      queryClient.setQueryData<Post[]>(postsQueryKey, (existingPosts) =>
        [createdPost, ...(existingPosts ?? [])],
      )
    },
  })
}
