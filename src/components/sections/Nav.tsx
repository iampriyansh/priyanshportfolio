"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { FileText, Menu, Moon, Sun, X } from "lucide-react"
import { navigation } from "@/data/site"
import { resume } from "@/data/resume"

export function Nav({ home = true }: { home?: boolean }) {
  const [active, setActive] = useState<string>("top")
  const menu = useRef<HTMLDetailsElement>(null)
  const progress = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const sections = home ? navigation.map(({ id }) => document.getElementById(id)).reverse() : []
    let frame = 0

    function update() {
      frame = 0
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const position = window.scrollY
      progress.current?.style.setProperty("--progress", String(maxScroll > 0 ? position / maxScroll : 0))
      const line = Math.max(112, window.innerHeight * 0.23)
      const current = sections.find((section) => section && section.getBoundingClientRect().top <= line)
      if (home) setActive(position > 0 && position >= maxScroll - 2 ? "contact" : current?.id ?? "top")
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false
        menu.current.querySelector("summary")?.focus()
      }
    }

    function onResize() {
      if (window.innerWidth >= 960 && menu.current) menu.current.open = false
      schedule()
    }

    schedule()
    document.addEventListener("keydown", closeOnEscape)
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", onResize)
    const resizeObserver = new ResizeObserver(schedule)
    resizeObserver.observe(document.body)
    return () => {
      window.cancelAnimationFrame(frame)
      document.removeEventListener("keydown", closeOnEscape)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", onResize)
      resizeObserver.disconnect()
    }
  }, [home])

  function toggleTheme() {
    const root = document.documentElement
    const theme = root.dataset.theme === "dark" ? "light" : "dark"
    root.dataset.theme = theme
    try {
      localStorage.setItem("portfolio-theme", theme)
    } catch {
      // The theme still applies when persistent storage is unavailable.
    }
  }

  function links() {
    return navigation.map(({ label, id }) => (
      <Link key={id} href={(home ? "" : "/") + "#" + id} aria-current={home && active === id ? "location" : undefined}>
        {label}
      </Link>
    ))
  }

  return (
    <header className="nav-frame">
      <div className="nav-bar">
        <Link href={home ? "#top" : "/"} className="wordmark" aria-label="Priyansh Chaurasiya, home">
          <span className="mark" aria-hidden="true">PC<span>.</span></span>
          <span className="wordmark-name" aria-hidden="true">PRIYANSH<span>.</span></span>
        </Link>
        <nav className="nav-links desktop-nav" aria-label="Primary navigation">{links()}</nav>
        <a className="button nav-resume" href={resume.driveUrl} target="_blank" rel="noreferrer"><FileText size={16} /> Resume</a>
        <button className="button theme-switch" type="button" onClick={toggleTheme}>
          <span className="when-light"><Moon size={17} /><span className="sr-only">Switch to dark mode</span></span>
          <span className="when-dark"><Sun size={17} /><span className="sr-only">Switch to light mode</span></span>
        </button>
        <details ref={menu} className="mobile-menu">
          <summary aria-label="Toggle navigation"><Menu className="menu-open" /><X className="menu-close" /></summary>
          <nav className="nav-links mobile-links" aria-label="Mobile navigation" onClick={(event) => {
            if (event.target instanceof Element && event.target.closest("a") && menu.current) menu.current.open = false
          }}>
            {links()}
          </nav>
        </details>
        <span className="scroll-progress" aria-hidden="true" ref={progress} />
      </div>
    </header>
  )
}
