import "react"

declare module "react" {
  // Lets style={{ "--wait": "90ms" }} pass custom properties to index.css.
  interface CSSProperties {
    [name: `--${string}`]: string | number | undefined
  }
}
