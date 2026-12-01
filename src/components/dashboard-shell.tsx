"use client"

import { BarChart3, LayoutGrid, Menu, Plus, UserRound, X } from "lucide-react"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"

interface DashboardShellProps {
  children: ReactNode
  onCreatePost: () => void
  createDisabled: boolean
}

/** Matches Tailwind's `lg` breakpoint, where the sidebar is always visible. */
const DESKTOP_QUERY = "(min-width: 64rem)"

const navLinkClasses =
  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium"

export function DashboardShell({ children, onCreatePost, createDisabled }: DashboardShellProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const menuButton = menuButtonRef.current
    const desktop = window.matchMedia(DESKTOP_QUERY)
    closeButtonRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false)
    }
    // Close the menu if the window grows to desktop size while it is open.
    function handleResize(event: MediaQueryListEvent) {
      if (event.matches) setMenuOpen(false)
    }

    document.addEventListener("keydown", handleKeyDown)
    desktop.addEventListener("change", handleResize)
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      desktop.removeEventListener("change", handleResize)
      // Wait for `inert` to be removed before returning focus to the page.
      requestAnimationFrame(() => menuButton?.focus())
    }
  }, [menuOpen])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-slate-50">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white">
        Skip to content
      </a>
      {menuOpen ? (
        <div aria-hidden="true" className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden" onClick={() => setMenuOpen(false)} />
      ) : null}
      {/* `invisible` keeps the closed mobile menu out of the tab order. */}
      <aside
        id="sidebar"
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white px-4 py-5 duration-200 lg:visible lg:translate-x-0 dark:border-slate-800 dark:bg-slate-900 ${
          menuOpen
            ? "visible translate-x-0 transition-[translate]"
            : "invisible -translate-x-full transition-[translate,visibility]"
        }`}
      >
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-600/20">
              <LayoutGrid size={18} aria-hidden="true" />
            </div>
            <span className="text-lg font-bold tracking-tight">PostFlow</span>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="rounded-lg p-2 text-slate-500 lg:hidden"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav className="mt-8 space-y-1" aria-label="Dashboard">
          <a href="#main" onClick={() => setMenuOpen(false)} className={`${navLinkClasses} text-slate-600 hover:bg-slate-50 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white`}>
            <BarChart3 size={18} aria-hidden="true" /> Overview
          </a>
          <a href="#posts" onClick={() => setMenuOpen(false)} className={`${navLinkClasses} bg-blue-50 font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400`}>
            <LayoutGrid size={18} aria-hidden="true" /> Posts
          </a>
        </nav>

        <div className="mt-auto flex items-center gap-3 border-t border-slate-200 px-2 pt-4 dark:border-slate-800">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <UserRound size={18} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">Alex Morgan</p>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">Demo user</p>
          </div>
        </div>
      </aside>

      {/* The page behind the open mobile menu cannot be focused or clicked. */}
      <div className="lg:pl-64" inert={menuOpen}>
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:px-6 lg:px-8 dark:border-slate-800 dark:bg-slate-900/95">
          <div className="mx-auto flex max-w-[1440px] items-center gap-3">
            <button
              ref={menuButtonRef}
              type="button"
              className="rounded-lg border border-slate-200 p-2 text-slate-600 lg:hidden dark:border-slate-700 dark:text-slate-300"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="sidebar"
            >
              <Menu size={20} aria-hidden="true" />
            </button>
            <div className="hidden sm:block">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Dashboard / Posts</p>
              <p className="text-lg font-bold">Posts Management</p>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <ThemeToggle />
              <Button onClick={onCreatePost} disabled={createDisabled} aria-label="Create post">
                <Plus size={17} aria-hidden="true" /> <span className="hidden sm:inline">Create post</span>
              </Button>
            </div>
          </div>
        </header>
        <main id="main" tabIndex={-1} className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  )
}
