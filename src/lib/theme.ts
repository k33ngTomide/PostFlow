"use client"

import { useSyncExternalStore } from "react"
import { THEME_STORAGE_KEY } from "@/lib/theme-script"

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

const getSnapshot = () => document.documentElement.classList.contains("dark")
const getServerSnapshot = () => false

function setDarkTheme(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark)
  try {
    localStorage.setItem(THEME_STORAGE_KEY, dark ? "dark" : "light")
  } catch {
    // Storage can be blocked; the theme still applies for this visit.
  }
  listeners.forEach((listener) => listener())
}

/** The `dark` class on <html> is the single source of truth for the theme. */
export function useTheme() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  return { isDark, toggleTheme: () => setDarkTheme(!isDark) }
}
