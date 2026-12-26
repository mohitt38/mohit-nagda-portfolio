export type PageSection = {
  id: string
  no: string
  name: string
}

/** Every section of the page, in order. The side line and the headings read from here. */
export const sections: readonly PageSection[] = [
  { id: "about", no: "01", name: "About" },
  { id: "experience", no: "02", name: "Experience" },
  { id: "projects", no: "03", name: "Projects" },
  { id: "research", no: "04", name: "Research" },
  { id: "system-map", no: "05", name: "How I build" },
  { id: "skills", no: "06", name: "Skills" },
  { id: "education", no: "07", name: "Education" },
  { id: "faq", no: "08", name: "Quick answers" },
  { id: "contact", no: "09", name: "Contact" },
]
