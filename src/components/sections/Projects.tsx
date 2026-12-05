"use client"

import Link from "next/link"
import { useState } from "react"
import { Github } from "lucide-react"
import { ProjectVisual } from "@/components/projects/ProjectVisual"
import { projectCase, projectFilters } from "@/data/project-cases"
import { projects, type Project } from "@/data/projects"
import { SectionHeading } from "./SectionHeading"
import { Tags } from "./Tags"

export function Projects() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("All")
  const visible = projects.filter((project) => filter === "All" || projectCase(project).filters.includes(filter))

  return (
    <section id="work" className="section shell" aria-labelledby="projects-title">
      <SectionHeading id="projects-title" label="Projects" title="Selected work">
        A collection of web and mobile applications, from automation and platforms to tools for everyday needs.
      </SectionHeading>
      <div className="project-toolbar">
        <div className="filter-bar" role="group" aria-label="Filter projects">
          {projectFilters.map((option) => <button key={option} type="button" aria-pressed={option === filter} onClick={() => setFilter(option)}>{option}</button>)}
        </div>
        <span className="result-count" role="status">{visible.length} projects</span>
      </div>
      <div className="project-grid" key={filter}>
        {visible.map((project: Project, index) => (
          <article
            key={project.id}
            data-pointer
            className={`panel project-card${filter === "All" && index < 2 ? " featured-card" : ""}`}
            style={{ "--project-accent": project.accent } as React.CSSProperties}
          >
            <ProjectVisual project={project} />
            <div className="project-body">
              <p className="project-meta"><span>{project.category}</span>{project.year && <time>{project.year}</time>}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <Tags items={project.stack} />
              <div className="project-actions">
                <Link className="button" href={`/projects/${project.id}`} prefetch={false} aria-label={`View project: ${project.title}`}>View Project</Link>
                <a className="icon-link" href={project.cta.href} target="_blank" rel="noreferrer" aria-label={`GitHub profile for ${project.title}`}><Github size={19} /></a>
              </div>
              {project.liveLinks && <div className="live-links" aria-label="Live project websites">{project.liveLinks.map(({ label, href }) => <a key={href} href={href} target="_blank" rel="noreferrer">{label}</a>)}</div>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
