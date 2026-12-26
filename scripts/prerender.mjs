// Puts the text of every page into its HTML file after the build, so it can be read without JavaScript.
import { readFileSync, rmSync, writeFileSync } from "node:fs"
import { pathToFileURL } from "node:url"

const temp = "node_modules/.prerender"
const { pages } = await import(pathToFileURL(`${temp}/prerender.js`).href)
const empty = '<div id="root"></div>'

for (const [file, rendered] of Object.entries(pages)) {
  // React asks for every picture early. The browser finds them in the HTML anyway, so the first picture is not slowed down.
  const html = rendered.replace(/^(<link rel="preload"[^>]*>)+/, "")
  const path = `dist/${file}`
  const page = readFileSync(path, "utf8")
  if (!page.includes(empty)) throw new Error(`${path} has no empty root`)
  writeFileSync(path, page.replace(empty, () => `<div id="root">${html}</div>`))
  console.log(`${path}: ${html.replace(/<[^>]+>/g, " ").split(/\s+/).length} words`)
}
rmSync(temp, { recursive: true, force: true })
