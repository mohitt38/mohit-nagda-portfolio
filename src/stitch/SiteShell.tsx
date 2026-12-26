import { SocialGlyph } from "./StitchParts"

/** The quiet moving background behind every page. */
export function PageField() {
  return (
    <div aria-hidden="true" className="page-field">
      <div className="page-field-grid" />
      <div className="page-orb page-orb-a" />
      <div className="page-orb page-orb-b" />
      <div className="page-beam page-beam-1" />
      <div className="page-beam page-beam-2" />
      <div className="page-beam page-beam-3" />
      <div className="page-dot page-dot-1" />
      <div className="page-dot page-dot-2" />
      <div className="page-dot page-dot-3" />
      <div className="page-dot page-dot-4" />
      <div className="page-dot page-dot-5" />
      <div className="page-dot page-dot-6" />
    </div>
  )
}

export function SiteFooter() {
  return (
    <footer className="w-full bg-surface-container-lowest mt-margin"><div className="max-w-[1280px] mx-auto px-gutter-mobile lg:px-gutter py-space-xl flex flex-col xl:flex-row items-start xl:items-center justify-between gap-space-lg"><div className="flex flex-col gap-space-xs"><div className="flex items-center gap-space-sm"><img alt="Mohit Nagda logo" className="h-6 w-6" height={24} loading="lazy" src="/favicon.svg" width={24}/><span className="font-headline-sm text-headline-sm text-on-surface uppercase">Mohit Nagda</span></div><p className="font-mono-meta text-mono-meta text-on-surface-variant">Aspiring AI Engineer and Full-Stack Engineer</p></div><div className="flex flex-wrap items-center gap-x-space-md gap-y-space-sm lg:gap-x-space-lg font-mono-metric text-mono-metric"><a className="flex items-center gap-space-xs text-on-surface-variant hover:text-primary transition-colors" href="https://github.com/mohitt38" rel="noopener noreferrer" target="_blank"><span aria-hidden="true" className="material-symbols-outlined text-[16px]" data-icon="code" /><span className="">GitHub</span></a><a className="flex items-center gap-space-xs text-on-surface-variant hover:text-primary transition-colors" href="https://www.linkedin.com/in/mohitnagda/" rel="noopener noreferrer" target="_blank"><SocialGlyph name="linkedin" /><span>LinkedIn</span></a><a className="flex items-center gap-space-xs text-on-surface-variant hover:text-primary transition-colors" href="https://www.instagram.com/_.mohiittt__/" rel="noopener noreferrer" target="_blank"><SocialGlyph name="instagram" /><span>Instagram</span></a><a className="flex items-center gap-space-xs text-on-surface-variant hover:text-primary transition-colors" href="https://x.com/mohitt_19" rel="noopener noreferrer" target="_blank"><SocialGlyph name="x" /><span>X</span></a><a className="flex items-center gap-space-xs text-on-surface-variant hover:text-primary transition-colors" href="mailto:nagdamohit19@gmail.com"><span aria-hidden="true" className="material-symbols-outlined text-[16px]" data-icon="mail" /><span>nagdamohit19@gmail.com</span></a><a className="flex items-center gap-space-xs text-on-surface-variant hover:text-primary transition-colors" href="https://wa.me/919601258617" rel="noopener noreferrer" target="_blank"><span aria-hidden="true" className="material-symbols-outlined text-[16px]" data-icon="chat" /><span className="">+91 96012 58617</span></a></div></div><div className="max-w-[1280px] mx-auto px-gutter-mobile lg:px-gutter py-space-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-sm"><div className="flex flex-col gap-1 font-mono-meta text-mono-meta text-outline"><span>© 2026 Mohit Nagda. All rights reserved.</span><span>My ideas and decisions, with coding help from Claude Code and Codex.</span></div><span className="font-mono-meta text-mono-meta text-outline">Udaipur, India</span></div></footer>
  )
}
