import { useEffect, useRef, type ReactNode } from "react"
import { sections } from "../data/sections"
import { watchSections } from "../hooks/useSections"

/** The line in the left margin. Its dot stays level with the reader and fills the line behind it. */
export function SectionRail() {
  const rail = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const line = rail.current
    const story = line?.parentElement
    if (!line || !story) return
    const markers = story.querySelectorAll<HTMLElement>("[data-section-marker]")
    const last = markers[markers.length - 1]

    const stage = story.querySelector<HTMLElement>(".req-stage")!

    // The line starts at the request line and ends exactly at the last section's marker, whatever the page height is.
    const fit = () => {
      line.style.top = `${stage.getBoundingClientRect().top - story.getBoundingClientRect().top + 44 - 16}px`
      const end = last.getBoundingClientRect()
      line.style.height = `${end.top + end.height / 2 - line.getBoundingClientRect().top + 16}px`
    }
    const resize = new ResizeObserver(fit)
    resize.observe(story)

    const start = new IntersectionObserver(([entry]) => story.toggleAttribute("data-moving", entry.isIntersecting), {
      rootMargin: "1000000px 0px -55% 0px",
    })
    start.observe(line.querySelector(".rail-start")!)

    const stopWatching = watchSections(story)
    return () => {
      resize.disconnect()
      start.disconnect()
      stopWatching()
    }
  }, [])

  return (
    <div ref={rail} aria-hidden="true" className="rail">
      <div className="rail-start" />
      <div className="rail-track">
        <div className="rail-fill" />
      </div>
      <div className="rail-dot">
        <span />
      </div>
    </div>
  )
}

type SectionHeaderProps = {
  /** Number and name come from data/sections.ts. */
  id: string
  note: string
  title: ReactNode
  titleId?: string
  line: ReactNode
  /** Shown on the right side on wide screens. */
  children?: ReactNode
}

/** Heading of one section: its number on the line, the title and one sentence. */
export function SectionHeader({ id, note, title, titleId, line, children }: SectionHeaderProps) {
  const section = sections.find((item) => item.id === id)

  return (
    <div className="flex flex-col justify-between gap-space-lg lg:flex-row lg:flex-wrap lg:items-end">
      <div className="flex max-w-4xl flex-col gap-space-md">
        <div className="flex flex-wrap items-center gap-x-space-md gap-y-space-sm">
          <div>
            <span aria-hidden="true" className="section-arm" />
            <span aria-hidden="true" className="section-marker" data-section-marker="" />
            <span className="section-chip" data-reveal="side">
              <span className="section-chip-no">{section?.no}</span>
              <span className="section-chip-name">{section?.name}</span>
            </span>
          </div>
          <span className="font-mono-meta text-mono-meta text-outline uppercase" data-reveal="" style={{ "--wait": "120ms" }}>
            {`// ${note}`}
          </span>
        </div>
        <h2 className="font-headline-lg text-[32px] leading-[40px] font-medium tracking-[-0.02em] text-balance text-on-surface sm:text-headline-lg lg:text-[48px] lg:leading-[56px]" data-reveal="" id={titleId}>
          {title}
        </h2>
        <p className="max-w-2xl font-body-lg text-body-lg text-pretty text-on-surface-variant" data-reveal="" style={{ "--wait": "90ms" }}>
          {line}
        </p>
      </div>
      {children}
    </div>
  )
}
