"use client"

import { CheckCircle2, X } from "lucide-react"

export interface ToastMessage {
  id: number
  text: string
}

export function Toast({ message, onClose }: { message: ToastMessage | null; onClose: () => void }) {
  if (!message) return null
  return (
    <div role="status" aria-live="polite" className="fixed bottom-4 right-4 z-[80] flex max-w-[calc(100vw-2rem)] items-center gap-3 rounded-xl border border-emerald-200 bg-white px-4 py-3 shadow-lg dark:border-emerald-500/20 dark:bg-slate-900">
      <CheckCircle2 size={19} className="text-emerald-600" />
      <p className="text-sm font-semibold">{message.text}</p>
      <button type="button" onClick={onClose} className="ml-2 grid h-7 w-7 place-items-center rounded-md text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Dismiss notification">
        <X size={16} />
      </button>
    </div>
  )
}
