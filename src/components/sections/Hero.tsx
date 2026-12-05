import Link from "next/link"
import { Github, Instagram, Linkedin, MapPin } from "lucide-react"
import { site } from "@/data/site"
import { CityScene } from "./CityScene"

const socialIcons = { github: Github, linkedin: Linkedin, instagram: Instagram }

export function Hero() {
  return (
    <CityScene>
      <h1 className="city-name" id="hero-name">{site.fullName}</h1>
      <p className="city-role">{site.primaryRole}</p>
      <p className="city-summary">{site.tagline}</p>
      <div className="city-actions">
        <Link className="button primary-button" href="#work">View Projects</Link>
        <Link className="button" href="#contact">Contact Me</Link>
      </div>
      <div className="city-footer">
        <span><MapPin size={15} /> {site.location}</span>
        <div className="city-socials">
          {(Object.keys(socialIcons) as (keyof typeof socialIcons)[]).map((key) => {
            const Icon = socialIcons[key]
            const social = site.socials[key]
            return <a href={social.href} aria-label={social.label} key={key} target="_blank" rel="noreferrer"><Icon size={17} /></a>
          })}
        </div>
      </div>
    </CityScene>
  )
}
