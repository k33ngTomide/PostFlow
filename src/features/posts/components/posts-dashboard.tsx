"use client"

import { useEffect, useMemo, useState } from "react"
import { Database, FileStack, Plus, Search } from "lucide-react"
import { DashboardShell } from "@/components/dashboard-shell"
import { Toast, type ToastMessage } from "@/components/toast"
import { useCreatePost, usePosts } from "@/features/posts/hooks/usePosts"
import type { CreatePostInput, Post } from "@/features/posts/types/post"
import { StatsCard } from "@/features/posts/components/stats-card"
import { PostsTable } from "@/features/posts/components/posts-table"
import { Pagination } from "@/features/posts/components/pagination"
import { LoadingSkeleton } from "@/features/posts/components/loading-skeleton"
import { ErrorState } from "@/features/posts/components/error-state"
import { EmptyState } from "@/features/posts/components/empty-state"
import { CreatePostModal } from "@/features/posts/components/create-post-modal"
import { PostDetailsModal } from "@/features/posts/components/post-details-modal"

const POSTS_PER_PAGE = 10

export function PostsDashboard() {
  const postsQuery = usePosts()
  const createPostMutation = useCreatePost()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")
  const [createOpen, setCreateOpen] = useState(false)
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)
  const [toast, setToast] = useState<ToastMessage | null>(null)

  useEffect(() => {
    const timeout = window.setTimeout(() => setDebouncedSearch(search.trim()), 250)
    return () => window.clearTimeout(timeout)
  }, [search])

  useEffect(() => {
    if (!toast) return
    const timeout = window.setTimeout(() => setToast(null), 4000)
    return () => window.clearTimeout(timeout)
  }, [toast])

  const filteredPosts = useMemo(() => {
    const posts = postsQuery.data ?? []
    const query = debouncedSearch.toLowerCase()
    if (!query) return posts
    return posts.filter((post) => post.title.toLowerCase().includes(query))
  }, [postsQuery.data, debouncedSearch])

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE))
  const visiblePosts = filteredPosts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE)

  async function handleCreate(input: CreatePostInput) {
    await createPostMutation.mutateAsync(input)
    setCreateOpen(false)
    setPage(1)
    setSearch("")
    setDebouncedSearch("")
    setToast({ id: Date.now(), text: "Post created successfully." })
  }

  function handleSearchChange(value: string) {
    setSearch(value)
    setPage(1)
  }

  return (
    <DashboardShell onCreatePost={() => setCreateOpen(true)} search={search} onSearchChange={handleSearchChange}>
      <div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-[28px]">Posts Management</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Manage, view and create posts from your dashboard.</p>
        </div>

        <section aria-label="Post summary" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatsCard label="Total Posts" value={filteredPosts.length} icon={<Database size={19} />} detail={debouncedSearch ? "Matching posts" : "Available posts"} />
          <StatsCard label="Current Page" value={filteredPosts.length === 0 ? 0 : page} icon={<FileStack size={19} />} detail={`of ${Math.max(1, totalPages)} pages`} />
          <StatsCard label="Posts Per Page" value={POSTS_PER_PAGE} icon={<Plus size={19} />} detail="Fixed page size" />
        </section>

        <section id="posts" className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-4 border-b border-slate-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
            <div>
              <h2 className="text-base font-bold">All Posts</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {filteredPosts.length} {filteredPosts.length === 1 ? "post" : "posts"} available
              </p>
            </div>
            <div className="flex items-center gap-2">
              <label className="relative flex-1 md:hidden">
                <span className="sr-only">Search posts by title</span>
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  value={search}
                  onChange={(event) => handleSearchChange(event.target.value)}
                  placeholder="Search posts..."
                  className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-3 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800"
                />
              </label>
              <button type="button" onClick={() => setCreateOpen(true)} disabled={!postsQuery.data} className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-blue-600 px-3.5 text-sm font-semibold text-white hover:bg-blue-700">
                <Plus size={17} /> <span className="hidden sm:inline">Create Post</span>
              </button>
            </div>
          </div>

          {postsQuery.isLoading ? (
            <LoadingSkeleton />
          ) : postsQuery.isError ? (
            <ErrorState onRetry={() => void postsQuery.refetch()} />
          ) : filteredPosts.length === 0 ? (
            debouncedSearch ? (
              <div className="flex min-h-72 flex-col items-center justify-center px-6 text-center">
                <Search size={28} className="text-slate-300" />
                <h3 className="mt-4 text-base font-semibold">No matching posts</h3>
                <p className="mt-1 text-sm text-slate-500">Try a different title search.</p>
                <button type="button" onClick={() => handleSearchChange("")} className="mt-5 h-10 rounded-lg border border-slate-200 px-4 text-sm font-semibold dark:border-slate-700">Clear search</button>
              </div>
            ) : (
              <EmptyState onCreate={() => setCreateOpen(true)} />
            )
          ) : (
            <>
              <PostsTable posts={visiblePosts} onViewPost={setSelectedPost} />
              <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
            </>
          )}
        </section>
      </div>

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
