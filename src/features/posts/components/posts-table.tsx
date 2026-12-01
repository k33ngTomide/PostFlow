"use client"

import { Eye } from "lucide-react"
import type { Post } from "@/features/posts/types/post"

interface PostsTableProps {
  posts: Post[]
  onViewPost: (post: Post) => void
}

export function PostsTable({ posts, onViewPost }: PostsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] border-collapse text-left">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-800/50">
            <th scope="col" className="w-20 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">ID</th>
            <th scope="col" className="w-28 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">User ID</th>
            <th scope="col" className="w-[30%] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Title</th>
            <th scope="col" className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Body</th>
            <th scope="col" className="w-20 px-5 py-3"><span className="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {posts.map((post) => (
            <tr key={post.id} className="transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
              <td className="px-5 py-4 text-sm font-medium text-slate-500">#{post.id}</td>
              <td className="px-5 py-4">
                <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  User {post.userId}
                </span>
              </td>
              <td className="px-5 py-4">
                <button type="button" onClick={() => onViewPost(post)} className="line-clamp-2 text-left text-sm font-semibold text-slate-900 hover:text-blue-600 dark:text-slate-100 dark:hover:text-blue-400">
                  {post.title}
                </button>
              </td>
              <td className="max-w-md px-5 py-4">
                <p className="line-clamp-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{post.body}</p>
              </td>
              <td className="px-5 py-4 text-right">
                <button type="button" onClick={() => onViewPost(post)} aria-label={`View post ${post.id}`} className="inline-grid h-9 w-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-blue-600 dark:hover:bg-slate-800 dark:hover:text-blue-400">
                  <Eye size={17} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
