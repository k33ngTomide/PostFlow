"use client"

import { useEffect, useState, type ReactNode } from "react"
import { BarChart3, Menu, Moon, Plus, Search, Sun, X, LayoutGrid, UserRound } from "lucide-react"

interface DashboardShellProps {
  children: ReactNode
  onCreatePost: () => void
  search: string
  onSearchChange: (value: string) => void
}

export function DashboardShell({ children, onCreatePost, search, onSearchChange }: DashboardShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const saved = window.localStorage.getItem("postflow-theme")
    const isDark = saved === "dark"
    setDark(isDark)
    document.documentElement.classList.toggle("dark", isDark)
  }, [])

  function toggleTheme() {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle("dark", next)
    window.localStorage.setItem("postflow-theme", next ? "dark" : "light")
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-slate-50">
      {mobileOpen ? (
        <button
          type="button"
          aria-label="Close navigation"
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      ) : null}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white px-4 py-5 transition-transform dark:border-slate-800 dark:bg-slate-900 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Primary navigation"
      >
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-600/20">
              <LayoutGrid size={18} aria-hidden="true" />
            </div>
            <span className="text-lg font-bold tracking-tight">PostFlow</span>
          </div>
          <button
            type="button"
            className="rounded-lg p-2 text-slate-500 lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="mt-8 space-y-1" aria-label="Dashboard">
          <a href="#overview" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white">
            <BarChart3 size={18} /> Overview
          </a>
          <a href="#posts" aria-current="page" className="flex items-center gap-3 rounded-lg bg-blue-50 px-3 py-2.5 text-sm font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
            <LayoutGrid size={18} /> Posts
          </a>
        </nav>

        <div className="mt-auto flex items-center gap-3 border-t border-slate-200 px-2 pt-4 dark:border-slate-800">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <UserRound size={18} />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">Alex Morgan</p>
            <p className="truncate text-xs text-slate-500">Administrator</p>
          </div>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:px-6 lg:px-8 dark:border-slate-800 dark:bg-slate-900/95">
          <div className="mx-auto flex max-w-[1440px] items-center gap-3">
            <button
              type="button"
              className="rounded-lg border border-slate-200 p-2 text-slate-600 lg:hidden dark:border-slate-700 dark:text-slate-300"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={20} />
            </button>
            <div className="hidden sm:block">
              <p className="text-xs font-medium text-slate-500">Dashboard / Posts</p>
              <h1 className="text-lg font-bold">Posts Management</h1>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <label className="relative hidden md:block">
                <span className="sr-only">Search posts by title</span>
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  value={search}
                  onChange={(event) => onSearchChange(event.target.value)}
                  placeholder="Search posts..."
                  className="h-10 w-52 rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-3 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:focus:ring-blue-500/20"
                />
              </label>
              <button
                type="button"
                onClick={toggleTheme}
                className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                aria-label={dark ? "Use light mode" : "Use dark mode"}
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button
                type="button"
                onClick={onCreatePost}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-3 focus:ring-blue-200"
              >
                <Plus size={17} /> <span className="hidden sm:inline">Create Post</span>
              </button>
            </div>
          </div>
        </header>
        <main id="overview" className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  )
}
