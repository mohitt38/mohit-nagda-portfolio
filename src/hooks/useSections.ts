import { useSyncExternalStore } from "react"

let current = ""
const listeners = new Set<() => void>()

function subscribe(notify: () => void) {
  listeners.add(notify)
  return () => {
    listeners.delete(notify)
  }
}

/** Id of the section the reader is in, or "" above the first one. */
export function useCurrentSection() {
  return useSyncExternalStore(subscribe, () => current, () => "")
}

/**
 * Follows the dot on the side line, which stays 45% down the screen.
 * A section counts as reached when its marker is above that point.
 */
export function watchSections(story: HTMLElement) {
  const reached = new Set<Element>()
  const markers = [...story.querySelectorAll("[data-section-marker]")]

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) reached.add(entry.target)
        else reached.delete(entry.target)
        entry.target.closest("[data-section]")?.toggleAttribute("data-reached", entry.isIntersecting)
      }
      const last = markers.filter((marker) => reached.has(marker)).at(-1)
      const next = last?.closest("[data-section]")?.id ?? ""
      if (next === current) return
      current = next
      for (const notify of listeners) notify()
    },
    { rootMargin: "1000000px 0px -55% 0px" },
  )

  for (const marker of markers) observer.observe(marker)
  return () => observer.disconnect()
}
