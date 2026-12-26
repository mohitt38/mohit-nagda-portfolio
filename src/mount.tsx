import { StrictMode, type ReactNode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"
import "./index.css"
import { ThemeProvider } from "./theme/ThemeProvider"

/** Starts a page. The built pages already hold their HTML (scripts/prerender.mjs), the dev server starts empty. */
export function mount(page: ReactNode) {
  const root = document.getElementById("root")!
  const app = (
    <StrictMode>
      <ThemeProvider>{page}</ThemeProvider>
    </StrictMode>
  )
  if (root.hasChildNodes()) hydrateRoot(root, app)
  else createRoot(root).render(app)
}
