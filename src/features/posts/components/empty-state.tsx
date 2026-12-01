import { FileText, Plus } from "lucide-react"

export function EmptyState({ onCreate }: Readonly<{ onCreate: () => void }>) {
  return (
    <div className="flex min-h-72 flex-col items-center justify-center px-6 text-center">
      <div className="grid h-12 w-12 place-items-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800">
        <FileText size={22} />
      </div>
      <h3 className="mt-4 text-base font-semibold">No posts available</h3>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Create the first post to get started.</p>
      <button type="button" onClick={onCreate} className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white">
        <Plus size={16} /> Create Post
      </button>
    </div>
  )
}
