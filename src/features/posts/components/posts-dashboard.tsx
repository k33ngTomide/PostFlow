"use client"

import { useEffect, useState } from "react"
import { Database, FileStack, Rows3 } from "lucide-react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Toast, type ToastMessage } from "@/components/toast"
import { CreatePostModal } from "@/features/posts/components/create-post-modal"
import { EmptyState } from "@/features/posts/components/empty-state"
import { ErrorState } from "@/features/posts/components/error-state"
import { LoadingSkeleton } from "@/features/posts/components/loading-skeleton"
import { NoResultsState } from "@/features/posts/components/no-results-state"
import { Pagination } from "@/features/posts/components/pagination"
import { PostDetailsModal } from "@/features/posts/components/post-details-modal"
import { PostsTable } from "@/features/posts/components/posts-table"
import { SearchInput } from "@/features/posts/components/search-input"
import { StatsCard } from "@/features/posts/components/stats-card"
import { useCreatePost, usePosts } from "@/features/posts/hooks/usePosts"
import type { CreatePostInput, Post } from "@/features/posts/types/post"
import { filterByTitle } from "@/features/posts/utils/filter-by-title"
import { getPageItems, getTotalPages, POSTS_PER_PAGE } from "@/features/posts/utils/pagination"
import { getErrorMessage } from "@/lib/get-error-message"

export function PostsDashboard() {
  const postsQuery = usePosts()
  const createPostMutation = useCreatePost()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState("")
  const [createOpen, setCreateOpen] = useState(false)
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)
  const [toast, setToast] = useState<ToastMessage | null>(null)

  useEffect(() => {
    if (!toast) return
    const timeout = window.setTimeout(() => setToast(null), 4000)
    return () => window.clearTimeout(timeout)
  }, [toast])

  const posts = postsQuery.data ?? []
  const filteredPosts = filterByTitle(posts, search)
  const totalPages = getTotalPages(filteredPosts.length)
  const hasData = postsQuery.data !== undefined

  function openCreateModal() {
    setCreateOpen(true)
  }

  function handleSearchChange(value: string) {
    setSearch(value)
    setPage(1)
  }

  async function handleCreate(input: CreatePostInput) {
    await createPostMutation.mutateAsync(input)
    // Return to the first unfiltered page so the new post is visible at the top.
    handleSearchChange("")
    setCreateOpen(false)
    setToast({ id: Date.now(), text: "Post created successfully." })
  }

  function renderPosts() {
    if (postsQuery.isPending) return <LoadingSkeleton />
    if (postsQuery.isError) {
      return (
        <ErrorState
          message={getErrorMessage(postsQuery.error, "Something went wrong.")}
          onRetry={() => void postsQuery.refetch()}
        />
      )
    }
    if (posts.length === 0) return <EmptyState onCreate={openCreateModal} />
    if (filteredPosts.length === 0) return <NoResultsState onClear={() => handleSearchChange("")} />

    return (
      <>
        <PostsTable posts={getPageItems(filteredPosts, page)} onViewPost={setSelectedPost} />
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      </>
    )
  }

  return (
    // Creating is disabled until the list has loaded, so there is a cache to add to.
    <DashboardShell onCreatePost={openCreateModal} createDisabled={!hasData}>
      <h1 className="text-2xl font-bold tracking-tight sm:text-[28px]">Posts Management</h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Manage, view and create posts from your dashboard.</p>

      <section aria-label="Post summary" className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatsCard label="Total Posts" value={hasData ? filteredPosts.length : "–"} icon={<Database size={19} />} detail={search.trim() ? "Matching posts" : "Available posts"} />
        <StatsCard label="Current Page" value={hasData ? page : "–"} icon={<FileStack size={19} />} detail={hasData ? `of ${totalPages}` : "Waiting for data"} />
        <StatsCard label="Posts Per Page" value={POSTS_PER_PAGE} icon={<Rows3 size={19} />} detail="Fixed page size" />
      </section>

      <section id="posts" aria-labelledby="posts-heading" className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 border-b border-slate-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <h2 id="posts-heading" className="text-base font-bold">All Posts</h2>
          <SearchInput value={search} onChange={handleSearchChange} />
        </div>
        {renderPosts()}
      </section>

      {createOpen ? (
        <CreatePostModal
          isPending={createPostMutation.isPending}
          onClose={() => setCreateOpen(false)}
          onCreate={handleCreate}
        />
      ) : null}
      {selectedPost ? (
        <PostDetailsModal post={selectedPost} onClose={() => setSelectedPost(null)} />
      ) : null}
      <Toast message={toast} onClose={() => setToast(null)} />
    </DashboardShell>
  )
}
