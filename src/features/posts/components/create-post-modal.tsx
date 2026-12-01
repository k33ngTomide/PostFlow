"use client"

import { Form, Formik } from "formik"
import { AlertCircle, LoaderCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Modal } from "@/components/ui/modal"
import { TextField } from "@/components/ui/text-field"
import type { CreatePostInput } from "@/features/posts/types/post"
import { createPostInitialValues, createPostSchema } from "@/features/posts/validation/createPostSchema"
import { getErrorMessage } from "@/lib/get-error-message"

interface CreatePostModalProps {
  isPending: boolean
  onClose: () => void
  onCreate: (input: CreatePostInput) => Promise<void>
}

export function CreatePostModal({ isPending, onClose, onCreate }: CreatePostModalProps) {
  return (
    <Modal
      title="Create a new post"
      description="All fields are required."
      onClose={onClose}
      dismissible={!isPending}
    >
      <Formik
        initialValues={createPostInitialValues}
        validationSchema={createPostSchema}
        onSubmit={async (values, helpers) => {
          helpers.setStatus(undefined)
          try {
            // cast() applies the schema transforms: trimmed text, numeric user ID.
            await onCreate(createPostSchema.cast(values))
          } catch (error: unknown) {
            helpers.setStatus(getErrorMessage(error, "The post could not be created."))
          }
        }}
      >
        {({ isSubmitting, status }) => (
          <Form className="space-y-5 px-5 py-5 sm:px-6" noValidate>
            {typeof status === "string" ? (
              <div role="alert" className="flex gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
                <AlertCircle size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
                {status}
              </div>
            ) : null}

            <TextField name="title" label="Title" placeholder="Enter a clear post title" autoFocus />
            <TextField name="body" label="Body" placeholder="Write the post content" multiline />
            <TextField name="userId" label="User ID (1 to 10)" type="number" min={1} max={10} />

            <div className="flex justify-end gap-2 border-t border-slate-100 pt-5 dark:border-slate-800">
              <Button variant="secondary" onClick={onClose} disabled={isSubmitting}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting} className="min-w-28">
                {isSubmitting ? (
                  <>
                    <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> Creating...
                  </>
                ) : (
                  "Create post"
                )}
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </Modal>
  )
}
