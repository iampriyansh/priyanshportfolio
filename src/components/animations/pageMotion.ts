import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function animatePage(main: HTMLElement) {
  const cards = "[data-reveal], .project-card, .skill-card, .case-details > section, .case-enter > section, .resume-paper section"
  const active = new Set<gsap.core.Timeline>()
  const counters = new Set<HTMLElement>()

  const entrances = new IntersectionObserver((entries) => {
    let order = 0
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entrances.unobserve(entry.target)
      const element = entry.target as HTMLElement
      const isDocument = Boolean(element.closest(".resume-paper"))
      const card = element.matches(".project-card, .skill-card, .focus-card, .achievement-card")
      const heading = element.matches(".section-heading")
      const timeline = gsap.timeline({ delay: (order++ % 3) * .055, onComplete: () => { active.delete(timeline) } })
      active.add(timeline)
      timeline.from(heading ? Array.from(element.children) : element, {
        y: isDocument ? 6 : card ? 22 : 15, opacity: isDocument ? .9 : .72,
        rotationX: card ? 4 : 0, transformPerspective: card ? 900 : 0,
        duration: isDocument ? .32 : .62, stagger: .08, ease: "power3.out",
        clearProps: "transform,opacity",
      })
      const counter = element.querySelector<HTMLElement>("[data-count]")
      if (counter && Number(counter.dataset.count) > 1) {
        const value = Number(counter.dataset.count)
        const progress = { value: 0 }
        counters.add(counter)
        timeline.to(progress, {
          value, duration: .8, ease: "power2.out",
          onUpdate: () => { counter.textContent = String(Math.round(progress.value)) },
        }, 0)
      }
    }
  }, { rootMargin: "0px 0px -3% 0px" })
  main.querySelectorAll(cards).forEach((el) => entrances.observe(el))

  const context = gsap.context(() => {
    const intro = main.querySelectorAll(".scene-switch, .city-actions, .case-header > :not(h1, .case-description), .document-toolbar, .resume-header")
    if (intro.length && window.scrollY < window.innerHeight / 2) {
      gsap.from(intro, { y: 12, opacity: .78, duration: .52, stagger: .055, ease: "power3.out", clearProps: "transform,opacity" })
    }
    const career = main.querySelector(".career-timeline")
    if (career) {
      gsap.fromTo(career, { "--career-progress": 0 }, {
        "--career-progress": 1, ease: "none",
        scrollTrigger: { trigger: career, start: "top 72%", end: "bottom 68%", scrub: .28 },
      })
    }
    const diagram = main.querySelector(".case-visual .art-diagram")
    if (diagram) {
      gsap.fromTo(diagram, { rotationY: -14, yPercent: -5 }, {
        rotationY: 14, yPercent: 6, ease: "none", transformPerspective: 800,
        scrollTrigger: { trigger: ".case-visual", start: "top bottom", end: "bottom top", scrub: .4 },
      })
    }
  }, main)

  // React replaces the grid when its filter changes.
  const changes = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.removedNodes) {
        if (node instanceof Element) node.querySelectorAll(cards).forEach((el) => entrances.unobserve(el))
      }
      for (const node of record.addedNodes) {
        if (node instanceof Element) node.querySelectorAll(cards).forEach((el) => entrances.observe(el))
      }
    }
    ScrollTrigger.refresh()
  })
  main.querySelectorAll("#skills, #work").forEach((section) => changes.observe(section, { childList: true }))
  return () => {
    changes.disconnect()
    entrances.disconnect()
    active.forEach((animation) => animation.revert())
    counters.forEach((el) => { el.textContent = el.dataset.count ?? "" })
    context.revert()
  }
}
