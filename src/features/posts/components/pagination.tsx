"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getVisiblePages } from "@/features/posts/utils/pagination"

interface PaginationProps {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-5 py-4 dark:border-slate-800" aria-label="Posts pagination">
      <p aria-live="polite" className="text-sm text-slate-500 dark:text-slate-400">
        Page <span className="font-semibold text-slate-900 dark:text-slate-100">{page}</span> of{" "}
        <span className="font-semibold text-slate-900 dark:text-slate-100">{totalPages}</span>
      </p>
      <div className="flex items-center gap-1">
        <Button variant="secondary" onClick={() => onPageChange(page - 1)} disabled={page === 1} aria-label="Previous page" className="h-9! px-2.5!">
          <ChevronLeft size={16} aria-hidden="true" /> <span className="hidden sm:inline">Previous</span>
        </Button>
        {getVisiblePages(page, totalPages).map((pageNumber) => (
          <Button
            key={pageNumber}
            variant={pageNumber === page ? "primary" : "ghost"}
            onClick={() => onPageChange(pageNumber)}
            aria-current={pageNumber === page ? "page" : undefined}
            aria-label={`Page ${pageNumber}`}
            className="h-9! min-w-9 px-2!"
          >
            {pageNumber}
          </Button>
        ))}
        <Button variant="secondary" onClick={() => onPageChange(page + 1)} disabled={page === totalPages} aria-label="Next page" className="h-9! px-2.5!">
          <span className="hidden sm:inline">Next</span> <ChevronRight size={16} aria-hidden="true" />
        </Button>
      </div>
    </nav>
  )
}
