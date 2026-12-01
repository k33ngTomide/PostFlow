"use client"

import { CheckCircle2, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export interface ToastMessage {
  id: number
  text: string
}

export function Toast({ message, onClose }: { message: ToastMessage | null; onClose: () => void }) {
  return (
    // The live region stays mounted so screen readers announce new messages.
    <div role="status" className="fixed bottom-4 right-4 z-50 max-w-[calc(100vw-2rem)]">
      {message ? (
        <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-white px-4 py-3 shadow-lg dark:border-emerald-500/20 dark:bg-slate-900">
          <CheckCircle2 size={19} className="text-emerald-600" aria-hidden="true" />
          <p className="text-sm font-semibold">{message.text}</p>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Dismiss notification">
            <X size={16} aria-hidden="true" />
          </Button>
        </div>
      ) : null}
    </div>
  )
}
