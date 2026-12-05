import { Award, Box, FileCheck2, Flag, Trophy } from "lucide-react"
import { achievements, intellectualProperty } from "@/data/achievements"
import { SectionHeading } from "./SectionHeading"

const icons = [Flag, Trophy, FileCheck2, Award, Box]

export function Achievements() {
  return (
    <section id="achievements" className="section shell" aria-labelledby="achievements-title">
      <SectionHeading id="achievements-title" label="Achievements" title="Milestones" />
      <div className="achievement-grid">
        {achievements.map((item, index) => {
          const Icon = icons[index]
          return (
            <article className="panel achievement-card" key={item.title} data-reveal data-pointer>
              <Icon size={23} className="accent-icon" />
              <p className="achievement-value">
                <span className="sr-only">{item.value}{item.suffix}</span>
                <span aria-hidden="true"><span data-count={item.value}>{item.value}</span>{item.suffix}</span>
              </p>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          )
        })}
      </div>
      <p className="mt-4">{intellectualProperty}</p>
    </section>
  )
}
