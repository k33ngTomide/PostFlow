import { AlertCircle, RefreshCw } from "lucide-react"

export function ErrorState({ onRetry }: Readonly<{ onRetry: () => void }>) {
  return (
    <div className="flex min-h-72 flex-col items-center justify-center px-6 text-center">
      <div className="grid h-12 w-12 place-items-center rounded-full bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400">
        <AlertCircle size={22} />
      </div>
      <h3 className="mt-4 text-base font-semibold">Posts could not be loaded</h3>
      <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">Check your connection and try again.</p>
      <button type="button" onClick={onRetry} className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-4 text-sm font-semibold hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">
        <RefreshCw size={16} /> Retry
      </button>
    </div>
  )
}
