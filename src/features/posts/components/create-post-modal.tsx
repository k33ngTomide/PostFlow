"use client"

import { Formik, Form, Field } from "formik"
import { isAxiosError } from "axios"
import { AlertCircle, LoaderCircle, X } from "lucide-react"
import { useEffect, useRef } from "react"
import type { CreatePostInput, Post } from "@/features/posts/types/post"
import { createPostInitialValues, createPostSchema } from "@/features/posts/validation/createPostSchema"

interface CreatePostModalProps {
  open: boolean
  onClose: () => void
  onCreate: (input: CreatePostInput) => Promise<Post>
}

function getErrorMessage(error: unknown): string {
  if (isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message ?? "The post could not be created. Please try again."
  }
  if (error instanceof Error) return error.message
  return "The post could not be created. Please try again."
}

export function CreatePostModal({ open, onClose, onCreate }: CreatePostModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const firstInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null
    firstInputRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose()
      if (event.key !== "Tab" || !dialogRef.current) return
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      previous?.focus()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-4" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="create-post-title" className="max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:max-w-lg sm:rounded-2xl dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6 dark:border-slate-800">
          <div>
            <h2 id="create-post-title" className="text-lg font-bold">Create a new post</h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">Add a post to the dashboard.</p>
          </div>
          <button type="button" onClick={onClose} className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Close create post modal">
            <X size={20} />
          </button>
        </div>

        <Formik
          initialValues={createPostInitialValues}
          validationSchema={createPostSchema}
          onSubmit={async (values, helpers) => {
            helpers.setStatus(undefined)
            try {
              await onCreate({
                title: values.title,
                body: values.body,
                userId: Number(values.userId),
              })
              helpers.resetForm()
            } catch (error: unknown) {
              helpers.setStatus(getErrorMessage(error))
            } finally {
              helpers.setSubmitting(false)
            }
          }}
        >
          {({ errors, touched, isSubmitting, status }) => (
            <Form className="space-y-5 px-5 py-5 sm:px-6" noValidate>
              {status ? (
                <div role="alert" className="flex gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
                  <AlertCircle size={17} className="mt-0.5 shrink-0" />
                  {status}
                </div>
              ) : null}

              <div>
                <label htmlFor="title" className="mb-1.5 block text-sm font-semibold">Title</label>
                <Field innerRef={firstInputRef} id="title" name="title" placeholder="Enter a clear post title" aria-invalid={touched.title && Boolean(errors.title)} aria-describedby={touched.title && errors.title ? "title-error" : undefined} className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-3 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:focus:ring-blue-500/20" />
                {touched.title && errors.title ? <p id="title-error" className="mt-1.5 text-xs text-red-600">{errors.title}</p> : null}
              </div>

              <div>
                <label htmlFor="body" className="mb-1.5 block text-sm font-semibold">Body</label>
                <Field as="textarea" id="body" name="body" rows={5} placeholder="Write the complete post content" aria-invalid={touched.body && Boolean(errors.body)} aria-describedby={touched.body && errors.body ? "body-error" : undefined} className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-sm leading-6 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-3 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:focus:ring-blue-500/20" />
                {touched.body && errors.body ? <p id="body-error" className="mt-1.5 text-xs text-red-600">{errors.body}</p> : null}
              </div>

              <div>
                <label htmlFor="userId" className="mb-1.5 block text-sm font-semibold">User ID</label>
                <Field id="userId" name="userId" type="number" min={1} max={10} step={1} aria-invalid={touched.userId && Boolean(errors.userId)} aria-describedby={touched.userId && errors.userId ? "userId-error" : undefined} className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none transition focus:border-blue-500 focus:ring-3 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:focus:ring-blue-500/20" />
                {touched.userId && errors.userId ? <p id="userId-error" className="mt-1.5 text-xs text-red-600">{errors.userId}</p> : null}
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-5 dark:border-slate-800">
                <button type="button" onClick={onClose} disabled={isSubmitting} className="h-10 rounded-lg border border-slate-200 px-4 text-sm font-semibold hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:hover:bg-slate-800">Cancel</button>
                <button type="submit" disabled={isSubmitting} className="inline-flex h-10 min-w-28 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60">
                  {isSubmitting ? <><LoaderCircle size={16} className="animate-spin" /> Creating...</> : "Create Post"}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  )
}
