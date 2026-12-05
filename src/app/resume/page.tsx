import type { Metadata } from "next"
import { ExternalLink } from "lucide-react"
import { Nav } from "@/components/sections/Nav"
import { MotionEffects } from "@/components/animations/MotionEffects"
import { projectCase } from "@/data/project-cases"
import { intellectualProperty } from "@/data/achievements"
import { resume } from "@/data/resume"
import { socialMetadata } from "@/lib/metadata"
import { PrintButton } from "./print-button"

const description = "Priyansh Chaurasiya’s software developer resume covers his internships at TechnoParticles and Bodega Delivery, web and mobile projects, skills, and education in Noida."

export const metadata: Metadata = {
  title: "Resume",
  description,
  alternates: { canonical: "/resume" },
  ...socialMetadata("Resume — " + resume.profile.fullName, description, resume.href),
}

export default function ResumePage() {
  const { profile, experience, skills, projects, achievements } = resume
  return (
    <>
      <Nav home={false} />
      <MotionEffects />
      <main id="main-content" className="document-shell shell">
        <div className="document-toolbar">
          <h1>Digital resume</h1>
          <div className="document-actions">
            <a className="button" href={resume.driveUrl} target="_blank" rel="noreferrer"><ExternalLink size={17} /> Open in Google Drive</a>
            <PrintButton />
          </div>
        </div>
        <article className="resume-paper" aria-label={profile.fullName + " resume"}>
          <header className="resume-header">
            <h2>{profile.fullName}</h2>
            <p className="resume-role">{profile.primaryRole}</p>
            <address>
              <span>{profile.location} · {profile.availability}</span>
              <a href={profile.phoneHref}>{profile.phone}</a>
              <a href={profile.url}>Portfolio</a>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              {Object.values(profile.socials).map(({ href, label, handle }) => <a key={label} href={href} target="_blank" rel="noreferrer">{label}: {handle}</a>)}
            </address>
          </header>
          <section><h3>Professional summary</h3><p>{profile.summary}</p><p>{profile.approach}</p></section>
          <section>
            <h3>Education</h3>
            <h4>{profile.education.degree} in {profile.education.field}</h4>
            <p>{profile.education.university}, {profile.education.location} · Expected {profile.education.expectedGraduation}</p>
          </section>
          <section>
            <h3>Work experience</h3>
            {experience.map((entry) => (
              <div className="resume-entry" key={entry.org}>
                <h4>{entry.role} · {entry.org}</h4>
                <p className="resume-date">{entry.period}</p>
                <p>{entry.description}</p>
                <ul>{entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                <p><strong>Technologies</strong> · {entry.stack.join(", ")}</p>
              </div>
            ))}
          </section>
          <section>
            <h3>Technical skills</h3>
            <ul className="resume-flat-list">{skills.map(({ name, skills }) => <li key={name}><strong>{name}</strong> · {skills.join(", ")}</li>)}</ul>
          </section>
          <section>
            <h3>Projects</h3>
            {projects.map((project) => (
              <div className="resume-entry" key={project.id}>
                <h4><a href={`/projects/${project.id}`}>{project.title}</a>{project.year && ` · ${project.year}`}</h4>
                <p className="resume-date">{project.category}</p>
                <p>{project.description}</p>
                {projectCase(project).contributions && (
                  <ul>{projectCase(project).contributions?.map((item) => <li key={item}>{item}</li>)}</ul>
                )}
                <p><strong>Technologies</strong> · {project.stack.join(", ")}</p>
              </div>
            ))}
          </section>
          <section>
            <h3>Achievements</h3>
            <ul>{achievements.map((entry) => <li key={entry.title}><strong>{entry.value}{entry.suffix} {entry.title}</strong> · {entry.detail}</li>)}</ul>
            <p>{intellectualProperty}</p>
          </section>
        </article>
      </main>
    </>
  )
}
