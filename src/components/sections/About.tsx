import { Blocks, Braces, Code2, Gauge, Layers3, MapPin, Smartphone } from "lucide-react"
import { focusAreas, site } from "@/data/site"
import { SectionHeading } from "./SectionHeading"

const icons = [Code2, Smartphone, Layers3, Braces, Blocks, Gauge]

export function About() {
  return (
    <section id="about" className="section shell" aria-labelledby="about-title">
      <SectionHeading id="about-title" label="About" title="How I build" />
      <div className="about-layout">
        <article className="panel about-summary" data-reveal data-pointer>
          <p className="about-lead">{site.summary}</p>
          <p>{site.approach}</p>
          <p>{site.interests}</p>
          <div>
            <h3>Education</h3>
            <p>{site.education.degree} in {site.education.field}</p>
            <p>{site.education.university}, {site.education.location} · Expected {site.education.expectedGraduation}</p>
          </div>
          <div className="about-location"><MapPin size={17} /> {site.location}<span>{site.availability}</span></div>
        </article>
        <div className="focus-grid">
          {focusAreas.map(({ title, description }, index) => {
            const Icon = icons[index]
            return (
              <article className="panel focus-card" key={title} data-reveal data-pointer>
                <Icon size={22} className="accent-icon" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
