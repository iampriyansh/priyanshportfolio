import Link from "next/link"
import { FileText, Github, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import { resume } from "@/data/resume"
import { site } from "@/data/site"
import { CopyEmail } from "./CopyEmail"

const socialIcons = { github: Github, linkedin: Linkedin, instagram: Instagram }

export function Contact() {
  return (
    <section id="contact" className="section shell contact-section" aria-labelledby="contact-title">
      <div className="contact-panel panel" data-reveal data-pointer>
        <div>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">Let’s work together.</h2>
          <p>Have a product idea, mobile app, or software project in mind? Let&apos;s build something reliable, useful, and built to scale.</p>
          <p className="contact-location"><MapPin size={17} /> {site.location} · {site.availability}</p>
        </div>
        <div className="contact-actions">
          <a className="email-address" href={`mailto:${site.email}`}>{site.email}</a>
          <a className="contact-location" href={site.phoneHref}><Phone size={17} /> {site.phone}</a>
          <div className="contact-buttons">
            <a className="button primary-button magnetic" data-pointer href={`mailto:${site.email}`}><Mail size={17} /> Email me</a>
            <CopyEmail />
          </div>
          <div className="contact-links">
            {(Object.keys(socialIcons) as (keyof typeof socialIcons)[]).map((key) => {
              const Icon = socialIcons[key]
              const { label, href, handle } = site.socials[key]
              return <a key={key} href={href} target="_blank" rel="noreferrer" title={handle}><Icon size={17} />{label}</a>
            })}
            <a href={resume.driveUrl} target="_blank" rel="noreferrer"><FileText size={17} /> Resume</a>
          </div>
        </div>
      </div>
      <footer className="site-footer">
        <span>{site.fullName} © 2026</span>
        <div className="site-footer-links">
          <Link href={resume.href}>Printable resume</Link>
          <Link href="#top">Back to top</Link>
        </div>
      </footer>
    </section>
  )
}
