"use client"

import {
  skipToken,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"
import { createPost, getPost, getPosts } from "@/features/posts/api/postsApi"
import type { Post } from "@/features/posts/types/post"
import { addPostToCache } from "@/features/posts/utils/add-post-to-cache"

export const postsQueryKey = ["posts"] as const

export function usePosts() {
  return useQuery({
    queryKey: postsQueryKey,
    queryFn: getPosts,
    // A refetch would drop locally created posts, because the API never saves them.
    staleTime: Infinity,
    refetchOnReconnect: false,
  })
}

/** Fetches one post. Pass `null` to skip the request. */
export function usePost(id: number | null) {
  return useQuery({
    queryKey: [...postsQueryKey, id],
    queryFn: id === null ? skipToken : () => getPost(id),
  })
}

export function useCreatePost() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createPost,
    onSuccess: (createdPost) => {
      queryClient.setQueryData<Post[]>(postsQueryKey, (posts) =>
        addPostToCache(posts ?? [], createdPost),
      )
    },
  })
}
