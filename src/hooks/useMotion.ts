import { useEffect, useState, useSyncExternalStore, type RefObject } from "react"

const lessMotion = "(prefers-reduced-motion: reduce)"

export function motionAllowed() {
  return !window.matchMedia(lessMotion).matches
}

function watchMotion(notify: () => void) {
  const query = window.matchMedia(lessMotion)
  query.addEventListener("change", notify)
  return () => query.removeEventListener("change", notify)
}

/** False for visitors who asked their device for less motion. */
export function useMotionAllowed() {
  return useSyncExternalStore(watchMotion, motionAllowed)
}

/** Lets every [data-reveal] element arrive gently the first time it is seen (styles in index.css). */
export function useReveals() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute("data-seen", "")
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    )
    for (const element of document.querySelectorAll("[data-reveal]")) observer.observe(element)
    return () => observer.disconnect()
  }, [])
}

export type BoxSize = { width: number; height: number }

export function useBoxSize(ref: RefObject<HTMLElement | null>) {
  const [size, setSize] = useState<BoxSize | null>(null)

  useEffect(() => {
    const box = ref.current
    if (!box) return
    const observer = new ResizeObserver(() => {
      const width = Math.round(box.clientWidth)
      const height = Math.round(box.clientHeight)
      setSize((old) => (old?.width === width && old.height === height ? old : { width, height }))
    })
    observer.observe(box)
    return () => observer.disconnect()
  }, [ref])

  return size
}

/** Turns true once the element is close to the screen, and stays true. */
export function useNear(ref: RefObject<HTMLElement | null>, margin = "600px") {
  const [near, setNear] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element || near) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true)
      },
      { rootMargin: `${margin} 0px` },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, margin, near])

  return near
}
