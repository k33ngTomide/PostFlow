export const POSTS_PER_PAGE = 10
const MAX_PAGE_BUTTONS = 5

export function getTotalPages(itemCount: number): number {
  return Math.max(1, Math.ceil(itemCount / POSTS_PER_PAGE))
}

export function getPageItems<T>(items: T[], page: number): T[] {
  const start = (page - 1) * POSTS_PER_PAGE
  return items.slice(start, start + POSTS_PER_PAGE)
}

/** Up to five page numbers, keeping the current page near the middle. */
export function getVisiblePages(page: number, totalPages: number): number[] {
  const lastStart = Math.max(1, totalPages - MAX_PAGE_BUTTONS + 1)
  const start = Math.max(1, Math.min(page - 2, lastStart))
  const length = Math.min(MAX_PAGE_BUTTONS, totalPages)

  return Array.from({ length }, (_, index) => start + index)
}
