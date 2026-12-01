"use client"

import { Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Post } from "@/features/posts/types/post"

interface PostsTableProps {
  posts: Post[]
  onViewPost: (post: Post) => void
}

const headingClasses =
  "px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"

export function PostsTable({ posts, onViewPost }: PostsTableProps) {
  return (
    <>
      <p className="px-5 pt-3 text-xs text-slate-500 md:hidden dark:text-slate-400">
        Scroll sideways to see every column.
      </p>
      {/* Focusable so keyboard users can scroll the table horizontally. */}
      <div role="region" aria-label="Posts table" tabIndex={0} className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <caption className="sr-only">Posts with their ID, user ID, title and a preview of the body</caption>
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-800/50">
              <th scope="col" className={`w-20 ${headingClasses}`}>ID</th>
              <th scope="col" className={`w-28 ${headingClasses}`}>User ID</th>
              <th scope="col" className={`w-[30%] ${headingClasses}`}>Title</th>
              <th scope="col" className={headingClasses}>Body</th>
              <th scope="col" className="w-20 px-5 py-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {posts.map((post) => (
              <tr key={post.id} className="transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                <td className="px-5 py-4 text-sm font-medium text-slate-500 dark:text-slate-400">{post.id}</td>
                <td className="px-5 py-4">
                  <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {post.userId}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <p className="line-clamp-2 break-words text-sm font-semibold">{post.title}</p>
                </td>
                <td className="max-w-md px-5 py-4">
                  <p className="line-clamp-2 break-words text-sm leading-6 text-slate-500 dark:text-slate-400">{post.body}</p>
                </td>
                <td className="px-5 py-4 text-right">
                  <Button variant="ghost" size="icon" onClick={() => onViewPost(post)} aria-label={`View post ${post.id}`}>
                    <Eye size={17} aria-hidden="true" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
