"use client"

import { LoaderCircle, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Modal } from "@/components/ui/modal"
import { usePost } from "@/features/posts/hooks/usePosts"
import type { Post } from "@/features/posts/types/post"
import { getErrorMessage } from "@/lib/get-error-message"

interface PostDetailsModalProps {
  post: Post
  onClose: () => void
}

export function PostDetailsModal({ post, onClose }: PostDetailsModalProps) {
  // Local posts exist only in the cache, so there is nothing to fetch for them.
  const details = usePost(post.isLocal ? null : post.id)
  const displayedPost = details.data ?? post

  return (
    <Modal title={displayedPost.title} description={`Post #${displayedPost.id}`} onClose={onClose}>
      <div className="space-y-4 px-5 py-5 sm:px-6">
        <p className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-600 dark:text-slate-300">
          {displayedPost.body}
        </p>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          User {displayedPost.userId}
        </p>

        {details.isFetching ? (
          <p role="status" className="flex items-center gap-2 text-sm text-slate-500">
            <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> Loading the latest version...
          </p>
        ) : details.isError ? (
          <div role="alert" className="flex flex-wrap items-center gap-3 text-sm text-red-600 dark:text-red-400">
            <p>{getErrorMessage(details.error, "The latest version could not be loaded.")}</p>
            <Button variant="secondary" onClick={() => void details.refetch()}>
              <RefreshCw size={16} aria-hidden="true" /> Retry
            </Button>
          </div>
        ) : null}
      </div>
    </Modal>
  )
}
