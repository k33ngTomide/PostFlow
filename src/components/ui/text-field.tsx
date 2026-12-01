"use client"

import { useField } from "formik"
import { useId, type HTMLInputTypeAttribute } from "react"

interface TextFieldProps {
  name: string
  label: string
  type?: HTMLInputTypeAttribute
  multiline?: boolean
  placeholder?: string
  min?: number
  max?: number
  autoFocus?: boolean
}

const controlClasses =
  "w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-3 focus:ring-blue-500/30 aria-invalid:border-red-500 dark:border-slate-700 dark:bg-slate-800"

/** A labelled Formik input or textarea with its validation message. */
export function TextField({ name, label, multiline = false, autoFocus = false, type = "text", ...props }: TextFieldProps) {
  const [field, meta] = useField({ name, type })
  const id = useId()
  const errorId = `${id}-error`
  const error = meta.touched ? meta.error : undefined

  const controlProps = {
    ...field,
    ...props,
    id,
    "aria-required": true,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
    "data-autofocus": autoFocus ? true : undefined,
  }

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      {multiline ? (
        <textarea {...controlProps} rows={5} className={`${controlClasses} resize-y py-2.5 leading-6`} />
      ) : (
        <input {...controlProps} type={type} className={`${controlClasses} h-11`} />
      )}
      {error ? (
        <p id={errorId} className="mt-1.5 text-xs text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  )
}
