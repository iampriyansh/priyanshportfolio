import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { JsonLd } from "@/components/JsonLd"
import { site } from "@/data/site"
import { Github } from "lucide-react"
import { ProjectVisual } from "@/components/projects/ProjectVisual"
import { Nav } from "@/components/sections/Nav"
import { MotionEffects } from "@/components/animations/MotionEffects"
import { Tags } from "@/components/sections/Tags"
import { projectCase } from "@/data/project-cases"
import { projects } from "@/data/projects"
import { socialMetadata } from "@/lib/metadata"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(({ id }) => ({ slug: id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find(({ id }) => id === slug)
  if (!project) return {}
  const url = `/projects/${slug}`
  return {
    title: project.searchTitle,
    description: project.description,
    alternates: { canonical: url },
    ...socialMetadata(`${project.searchTitle} — ${site.fullName}`, project.description, url),
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = projects.find(({ id }) => id === slug)
  if (!project) notFound()
  const detail = projectCase(project)
  const portfolioUrl = new URL("/", site.url)
  const workHref = "/#work"
  const workLabel = "All projects"
  const url = new URL("/projects/" + project.id, site.url).href
  const caseStudy = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": url + "#case-study",
    url,
    name: project.title + " Case Study",
    description: project.description,
    author: { "@type": "Person", "@id": new URL("#person", portfolioUrl).href, name: site.fullName, url: portfolioUrl.href },
    isPartOf: { "@id": new URL("#website", portfolioUrl).href },
  }
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: workLabel, item: new URL(workHref, portfolioUrl).href },
      { "@type": "ListItem", position: 2, name: project.title, item: url },
    ],
  }

  return (
    <>
      <JsonLd data={caseStudy} />
      <JsonLd data={breadcrumbs} />
      <Nav home={false} />
      <MotionEffects />
      <main id="main-content" className="document-shell shell case-study">
        <nav className="case-breadcrumb" aria-label="Breadcrumb">
          <Link className="back-link" href={workHref}>{workLabel}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{project.title}</span>
        </nav>
        <article className="case-enter" style={{ "--project-accent": project.accent } as React.CSSProperties}>
          <header className="case-header">
            <p className="eyebrow">{project.category}{project.year && ` · ${project.year}`}</p>
            <h1>{project.title}</h1>
            <p>Project case study by <Link href="/#about" className="back-link">{site.fullName}</Link></p>
            <p className="case-description">{project.description}</p>
            <a className="button" href={project.cta.href} target="_blank" rel="noreferrer"><Github size={18} /> GitHub profile</a>
            {"liveLinks" in project && <div className="live-links" aria-label="Live project websites">{project.liveLinks.map(({ label, href }) => <a key={href} href={href} target="_blank" rel="noreferrer">{label}</a>)}</div>}
          </header>
          <div className="panel case-visual"><ProjectVisual project={project} /></div>
          <div className="case-details">
            <section className="panel" aria-labelledby="case-features"><h2 id="case-features">Key features</h2><ul className="work-list">{detail.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></section>
            <section className="panel" aria-labelledby="case-stack"><h2 id="case-stack">Technology stack</h2><Tags items={project.stack} /></section>
          </div>
          {detail.contributions && (
            <section className="panel career-card mt-4" aria-labelledby="case-contributions">
              <h2 id="case-contributions">My contributions</h2>
              <ul className="work-list">{detail.contributions.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          )}
        </article>
      </main>
    </>
  )
}
