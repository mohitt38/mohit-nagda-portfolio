import { useEffect, useRef } from "react"
import { motionAllowed } from "../hooks/useMotion"

/** Shows the final number at once, then counts up to it the first time it is seen. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || !motionAllowed()) return
    const goal = Number(value.replaceAll(",", ""))
    const digits = value.split(".")[1]?.length ?? 0
    let frame = 0

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        element.style.minWidth = `${element.offsetWidth}px`
        const start = performance.now()
        const tick = (now: number) => {
          const part = Math.min(1, Math.max(0, now - start) / 1400)
          const shown = goal * (1 - (1 - part) ** 4)
          element.textContent =
            part === 1 ? value : shown.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })
          if (part < 1) frame = requestAnimationFrame(tick)
          else element.style.minWidth = ""
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 1 },
    )
    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      element.textContent = value
      element.style.minWidth = ""
    }
  }, [value])

  return (
    <span ref={ref} className="inline-block tabular-nums">
      {value}
    </span>
  )
}
