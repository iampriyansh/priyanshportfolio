import { BriefcaseBusiness, CalendarDays } from "lucide-react"
import { experience } from "@/data/experience"
import { Tags } from "./Tags"
import { SectionHeading } from "./SectionHeading"

export function Experience() {
  return (
    <section id="experience" className="section shell" aria-labelledby="experience-title">
      <SectionHeading id="experience-title" label="Experience" title="Professional experience">
        Software and frontend internships across web, mobile, APIs, and client products.
      </SectionHeading>
      <ol className="career-timeline">
        {experience.map((entry) => (
          <li key={entry.org} className="career-entry">
            <span className="career-node" aria-hidden="true"><BriefcaseBusiness size={16} /></span>
            <article className="panel career-card" data-reveal data-pointer>
              <div className="career-heading">
                <div><p className="career-company">{entry.org}</p><h3>{entry.role}</h3></div>
                <p className="date-chip"><CalendarDays size={16} /> {entry.period}</p>
              </div>
              <p>{entry.description}</p>
              <ul className="work-list">{entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
              <Tags items={entry.stack} />
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}
