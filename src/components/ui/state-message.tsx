import type { ReactNode } from "react"

interface StateMessageProps {
  icon: ReactNode
  title: string
  description: string
  action: ReactNode
  tone?: "neutral" | "error"
}

const toneClasses = {
  neutral: "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400",
  error: "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400",
}

/** Centred message used by the error, empty and no-results states. */
export function StateMessage({ icon, title, description, action, tone = "neutral" }: StateMessageProps) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className="flex min-h-72 flex-col items-center justify-center px-6 py-8 text-center"
    >
      <div className={`grid h-12 w-12 place-items-center rounded-full ${toneClasses[tone]}`}>{icon}</div>
      <h3 className="mt-4 text-base font-semibold">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">{description}</p>
      <div className="mt-5">{action}</div>
    </div>
  )
}
