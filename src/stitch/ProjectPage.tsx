import type { ReactNode } from "react"
import { useReveals } from "../hooks/useMotion"
import { PageField, SiteFooter } from "./SiteShell"
import { StitchHeader } from "./StitchParts"

const frame = "relative mx-auto w-full max-w-[1280px] px-gutter-mobile lg:px-gutter"

/** Frame of a page about one project. */
export function ProjectPage({ children }: { children: ReactNode }) {
  useReveals()

  return (
    <>
      <PageField />
      <StitchHeader />
      <main className="relative z-10 min-h-screen w-full overflow-x-clip pt-16 text-on-surface">{children}</main>
      <SiteFooter />
    </>
  )
}

type ProjectIntroProps = {
  no: string
  kind: string
  title: string
  line: string
  text: ReactNode
  actions: ReactNode
  note: string
  tech: readonly string[]
  facts: readonly { name: string; value: string }[]
  /** Set when the picture is much taller than the text, so the heading starts at the top. */
  tall?: boolean
  children: ReactNode
}

export function ProjectIntro({ no, kind, title, line, text, actions, note, tech, facts, tall = false, children }: ProjectIntroProps) {
  return (
    <section className={`${frame} flex flex-col gap-space-xl pt-space-lg pb-space-xl`}>
      <nav aria-label="Breadcrumb">
        <a className="inline-flex items-center gap-space-xs py-space-xs font-mono-metric text-mono-metric text-primary transition-colors hover:text-on-surface" href="/#projects">
          <span aria-hidden="true" className="material-symbols-outlined text-[16px]" data-icon="arrow_back" />
          All projects
        </a>
      </nav>
      <div className={`grid gap-space-xl lg:grid-cols-2 ${tall ? "items-start" : "items-center"}`}>
        <div className="flex flex-col gap-space-md">
          <p className="flex flex-wrap items-center gap-space-sm font-mono-meta text-mono-meta">
            <span className="font-semibold text-primary">PROJECT // {no}</span>
            <span aria-hidden="true" className="text-outline">
              •
            </span>
            <span className="text-on-surface-variant uppercase">{kind}</span>
          </p>
          <h1 className="font-headline-lg text-[36px] leading-[44px] font-medium tracking-[-0.02em] text-balance sm:text-[48px] sm:leading-[56px]">{title}</h1>
          <p className="font-headline-sm text-headline-sm text-primary">{line}</p>
          <p className="max-w-2xl font-body-lg text-body-lg text-pretty text-on-surface-variant">{text}</p>
          <div className="flex flex-wrap items-center gap-space-md pt-space-xs">{actions}</div>
          <ul className="flex flex-wrap gap-space-xs font-mono-meta text-[11px] text-on-surface-variant">
            {tech.map((item) => (
              <li key={item} className="rounded bg-surface-container px-2 py-1">
                {item}
              </li>
            ))}
          </ul>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {note}{" "}
            <span className="whitespace-nowrap">
              Updated <time dateTime="2026-12">December 2026</time>.
            </span>
          </p>
        </div>
        {children}
      </div>
      <dl className="grid grid-cols-2 gap-space-sm rounded-xl bg-surface-container-low p-space-sm shadow-lg lg:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.name} className="flex flex-col gap-1 rounded bg-surface-container p-space-md">
            <dt className="font-mono-meta text-[10px] text-outline uppercase">{fact.name}</dt>
            <dd className="font-headline-sm text-[18px] leading-[26px] font-medium text-on-surface">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

/** One part of the page: a small label, a heading, one sentence and the content. */
export function ProjectPart({ label, title, line, children }: { label: string; title: string; line?: string; children: ReactNode }) {
  return (
    <section className={`${frame} flex flex-col gap-space-xl py-space-xl`}>
      <div className="flex max-w-4xl flex-col gap-space-sm" data-reveal="">
        <p className="font-mono-meta text-mono-meta text-outline uppercase">{`// ${label}`}</p>
        <h2 className="font-headline-lg text-[28px] leading-[36px] font-medium tracking-[-0.02em] text-balance sm:text-[36px] sm:leading-[44px]">{title}</h2>
        {line ? <p className="max-w-2xl font-body-lg text-body-lg text-pretty text-on-surface-variant">{line}</p> : null}
      </div>
      {children}
    </section>
  )
}

export type Point = { icon: string; title: string; text: string; tech?: string }

export function PointGrid({ items }: { items: readonly Point[] }) {
  return (
    <ul className="grid gap-space-md sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.title} className="flex flex-col gap-space-sm rounded-xl bg-surface-container-low p-space-lg shadow-sm" data-reveal="">
          <span aria-hidden="true" className="material-symbols-outlined text-primary" data-icon={item.icon} />
          <h3 className="font-headline-sm text-headline-sm">{item.title}</h3>
          {item.tech ? <p className="font-mono-meta text-mono-meta text-primary">{item.tech}</p> : null}
          <p className="font-body-md text-body-md text-on-surface-variant">{item.text}</p>
        </li>
      ))}
    </ul>
  )
}

export function StateList({ title, icon, items }: { title: string; icon: string; items: readonly string[] }) {
  return (
    <div className="flex flex-col gap-space-md rounded-xl bg-surface-container-low p-space-lg shadow-sm" data-reveal="">
      <h3 className="font-headline-sm text-headline-sm">{title}</h3>
      <ul className="flex flex-col gap-space-sm font-body-md text-body-md text-on-surface-variant">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-space-sm">
            <span aria-hidden="true" className="material-symbols-outlined mt-[3px] shrink-0 text-[18px] text-primary" data-icon={icon} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ActionLink({ href, icon, children, main = false }: { href: string; icon: string; children: ReactNode; main?: boolean }) {
  const outside = href.startsWith("http")
  return (
    <a
      className={`inline-flex w-full items-center justify-center gap-space-sm rounded px-space-lg py-space-sm font-mono-metric text-mono-metric transition-colors sm:w-auto ${
        main ? "bg-primary font-medium text-on-primary shadow-md hover:bg-primary-fixed-dim" : "bg-surface-container text-on-surface hover:bg-surface-container-high"
      }`}
      href={href}
      rel={outside ? "noopener noreferrer" : undefined}
      target={outside ? "_blank" : undefined}
    >
      {children}
      <span aria-hidden="true" className="material-symbols-outlined text-[16px]" data-icon={icon} />
    </a>
  )
}

/** Last block: ask for contact and lead on to the other project. */
export function ProjectEnd({ title, text, action, next }: { title: string; text: string; action: string; next: { href: string; name: string } }) {
  return (
    <section className={`${frame} pt-space-xl`}>
      <div className="flex flex-col gap-space-lg rounded-xl bg-surface-container-low p-space-lg shadow-lg lg:flex-row lg:items-center lg:justify-between" data-reveal="">
        <div className="flex max-w-2xl flex-col gap-space-sm">
          <h2 className="font-headline-lg text-[28px] leading-[36px] font-medium tracking-[-0.02em]">{title}</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">{text}</p>
        </div>
        <div className="flex flex-wrap gap-space-md">
          <ActionLink href="/#contact" icon="send" main>
            {action}
          </ActionLink>
          <ActionLink href={next.href} icon="arrow_forward">
            Next: {next.name}
          </ActionLink>
        </div>
      </div>
    </section>
  )
}
