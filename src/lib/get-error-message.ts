import { isAxiosError } from "axios"

interface ApiErrorResponse {
  message?: string
}

/** Turns an unknown request error into a message that is safe to show a user. */
export function getErrorMessage(error: unknown, fallback: string): string {
  if (!isAxiosError<ApiErrorResponse>(error)) return fallback

  if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
    return `${fallback} The request timed out.`
  }
  if (!error.response) {
    return `${fallback} Check your internet connection.`
  }
  return (
    error.response.data?.message ??
    `${fallback} The server responded with status ${error.response.status}.`
  )
}
