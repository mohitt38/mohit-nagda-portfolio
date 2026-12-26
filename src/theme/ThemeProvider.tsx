import { createContext, useCallback, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react"

export type Theme = "dark" | "light"

type ThemeContextValue = {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

// Holds only a theme the visitor picked. The old "theme" key was saved on every visit, so it is not read.
const STORAGE_KEY = "theme-choice"
const ThemeContext = createContext<ThemeContextValue | null>(null)

// The script in the page head puts the theme on <html> before anything is drawn. That class is the only source.
const listeners = new Set<() => void>()

function subscribe(notify: () => void) {
  listeners.add(notify)
  return () => {
    listeners.delete(notify)
  }
}

function currentTheme(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light"
}

function applyTheme(theme: Theme) {
  const root = document.documentElement
  root.classList.toggle("light", theme === "light")
  root.classList.toggle("dark", theme === "dark")
  root.style.colorScheme = theme
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute("content", theme === "light" ? "#F7F8FA" : "#18202b")
  const scheme = document.querySelector('meta[name="color-scheme"]')
  if (scheme) scheme.setAttribute("content", theme)
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    /* ignore */
  }
  for (const notify of listeners) notify()
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore<Theme>(subscribe, currentTheme, () => "light")
  const toggleTheme = useCallback(() => applyTheme(theme === "dark" ? "light" : "dark"), [theme])
  const value = useMemo(() => ({ theme, setTheme: applyTheme, toggleTheme }), [theme, toggleTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error("useTheme must be used within ThemeProvider")
  return context
}
