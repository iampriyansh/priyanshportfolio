"use client"

import { useState } from "react"
import { Blocks, Braces, Cloud, Code2, Database, Monitor, Server, Smartphone, Terminal, Wrench } from "lucide-react"
import { skillGroups, skillLogos } from "@/data/skills"
import { SectionHeading } from "./SectionHeading"

const icons = [Monitor, Smartphone, Server, Braces, Database, Wrench, Blocks, Cloud, Terminal]
const filterLabels = ["Frontend", "Mobile", "Backend", "Languages", "Databases", "Tools", "Engineering", "Cloud & DevOps", "OS & Monitoring"]
const highContrast = new Set(["nextjs", "express", "threejs", "github", "amazonwebservices"])

export function Skills() {
  const [filter, setFilter] = useState<number | null>(null)

  return (
    <section id="skills" className="section shell" aria-labelledby="skills-title">
      <SectionHeading id="skills-title" label="Skills" title="The engineering stack">
        Explore the languages, frameworks, databases, and tools I use across web and mobile.
      </SectionHeading>
      <div className="filter-bar" role="group" aria-label="Filter skills">
        <button type="button" aria-pressed={filter === null} onClick={() => setFilter(null)}>All skills</button>
        {filterLabels.map((label, index) => (
          <button type="button" key={label} aria-pressed={filter === index} onClick={() => setFilter(index)}>{label}</button>
        ))}
      </div>
      <div className="skill-grid" key={filter ?? "all"}>
        {skillGroups.map(({ name, skills }, index) => {
          if (filter !== null && filter !== index) return null
          const Icon = icons[index]
          return (
            <article className="panel skill-card" key={name} data-pointer>
              <h3><Icon className="accent-icon" size={21} /> {name}</h3>
              <ul className="skill-list">
                {skills.map((skill) => {
                  const logo = skillLogos[skill]
                  return (
                    <li key={skill}>
                      {logo ? (
                        // Small local brand marks are already vector assets.
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={`/tech/${logo}.svg`} className={highContrast.has(logo) ? "logo-light" : undefined} width={18} height={18} loading="lazy" alt="" />
                      ) : <Code2 size={17} aria-hidden="true" />}
                      {skill}
                    </li>
                  )
                })}
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}
