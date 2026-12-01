"use client"

import { LoaderCircle, X } from "lucide-react"
import { useEffect, useRef } from "react"
import type { Post } from "@/features/posts/types/post"
import { usePost } from "@/features/posts/hooks/usePosts"

interface PostDetailsModalProps {
  post: Post | null
  onClose: () => void
}

export function PostDetailsModal({ post, onClose }: PostDetailsModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const details = usePost(post && !post.isLocal ? post.id : null)

  useEffect(() => {
    if (post) closeRef.current?.focus()
  }, [post])

  useEffect(() => {
    if (!post) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose()
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [post, onClose])

  if (!post) return null
  const displayedPost = details.data ?? post

  return (
    <div className="fixed inset-0 z-[65] flex items-end justify-center bg-slate-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-4" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <article role="dialog" aria-modal="true" aria-labelledby="post-details-title" className="max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:max-w-xl sm:rounded-2xl dark:bg-slate-900">
        <div className="flex items-start justify-between border-b border-slate-200 px-5 py-4 sm:px-6 dark:border-slate-800">
          <div className="pr-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">Post #{displayedPost.id}</p>
            <h2 id="post-details-title" className="mt-1 text-lg font-bold leading-7">{displayedPost.title}</h2>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Close post details">
            <X size={20} />
          </button>
        </div>
        <div className="px-5 py-5 sm:px-6">
          {details.isLoading ? (
            <div className="flex items-center gap-2 text-sm text-slate-500"><LoaderCircle size={16} className="animate-spin" /> Loading complete post...</div>
          ) : (
            <>
              <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600 dark:text-slate-300">{displayedPost.body}</p>
              <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-slate-400">User {displayedPost.userId}</p>
            </>
          )}
        </div>
      </article>
    </div>
  )
}
