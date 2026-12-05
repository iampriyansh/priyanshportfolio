import type { ReactNode } from "react"

export function SectionHeading({ id, label, title, children }: { id: string; label: string; title: string; children?: ReactNode }) {
  return (
    <header className="section-heading" data-reveal>
      <div><p className="eyebrow">{label}</p><h2 id={id}>{title}</h2></div>
      {children && <p className="section-intro">{children}</p>}
    </header>
  )
}
