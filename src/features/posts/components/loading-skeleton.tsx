export function LoadingSkeleton() {
  return (
    <div className="animate-pulse" role="status" aria-label="Loading posts">
      <div className="border-b border-slate-200 px-5 py-3 dark:border-slate-800">
        <div className="h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />
      </div>
      {[0, 1, 2, 3, 4, 5].map((row) => (
        <div key={row} className="grid grid-cols-[80px_110px_1fr] gap-5 border-b border-slate-100 px-5 py-5 dark:border-slate-800">
          <div className="h-4 rounded bg-slate-200 dark:bg-slate-700" />
          <div className="h-4 rounded bg-slate-200 dark:bg-slate-700" />
          <div className="h-4 rounded bg-slate-200 dark:bg-slate-700" />
        </div>
      ))}
    </div>
  )
}
