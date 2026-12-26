import { StrictMode, type ReactNode } from "react"
import { renderToString } from "react-dom/server"
import App from "./App"
import { SkyguardPage } from "./stitch/SkyguardPage"
import { UdrGoPage } from "./stitch/UdrGoPage"
import { ThemeProvider } from "./theme/ThemeProvider"

const html = (page: ReactNode) =>
  renderToString(
    <StrictMode>
      <ThemeProvider>{page}</ThemeProvider>
    </StrictMode>,
  )

/** The HTML of every page, used once at build time by scripts/prerender.mjs. */
export const pages: Record<string, string> = {
  "index.html": html(<App />),
  "udr-go.html": html(<UdrGoPage />),
  "skyguard-ai.html": html(<SkyguardPage />),
}
