"use client"

import { X } from "lucide-react"
import { useId, useLayoutEffect, useRef, type ReactNode } from "react"
import { Button } from "@/components/ui/button"

interface ModalProps {
  title: string
  description?: string
  children: ReactNode
  onClose: () => void
  /** Set to false to block closing, for example while a request is running. */
  dismissible?: boolean
}

/**
 * Accessible dialog built on the native <dialog> element. `showModal()` makes
 * the rest of the page inert and keeps keyboard focus out of it.
 *
 * Render it only while it should be open. Add `data-autofocus` to the element
 * that should receive focus; otherwise the browser picks the first control.
 */
export function Modal({
  title,
  description,
  children,
  onClose,
  dismissible = true,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const descriptionId = useId()

  // A layout effect so the dialog is closed before React removes it from the page.
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const previousFocus = document.activeElement

    dialog.showModal()
    dialog.querySelector<HTMLElement>("[data-autofocus]")?.focus()

    return () => {
      dialog.close()
      if (previousFocus instanceof HTMLElement) previousFocus.focus()
    }
  }, [])

  function requestClose() {
    if (dismissible) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return
        event.preventDefault()
        requestClose()
      }}
      onCancel={(event) => {
        event.preventDefault()
        requestClose()
      }}
      onClose={(event) => {
        // The browser can force a dialog closed; keep React state in step.
        if (!event.currentTarget.open) onClose()
      }}
      onMouseDown={(event) => {
        // Only a click on the backdrop targets the dialog element itself.
        if (event.target === event.currentTarget) requestClose()
      }}
      className="mx-auto mt-auto mb-0 max-h-[92vh] w-full max-w-full overflow-y-auto rounded-t-2xl bg-white p-0 text-slate-950 shadow-2xl backdrop:bg-slate-950/50 backdrop:backdrop-blur-sm sm:m-auto sm:max-w-lg sm:rounded-2xl dark:bg-slate-900 dark:text-slate-50"
    >
      <div>
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6 dark:border-slate-800">
          <div className="min-w-0">
            <h2 id={titleId} className="text-lg font-bold leading-7">
              {title}
            </h2>
            {description ? (
              <p id={descriptionId} className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                {description}
              </p>
            ) : null}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={requestClose}
            disabled={!dismissible}
            aria-label="Close dialog"
          >
            <X size={20} aria-hidden="true" />
          </Button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
