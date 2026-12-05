"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"

export function MotionEffects() {
  const cursor = useRef<HTMLSpanElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    const media = window.matchMedia("screen and (prefers-reduced-motion: no-preference)")
    let version = 0
    let stop: (() => void) | undefined
    function setup() {
      const current = ++version
      stop?.()
      stop = undefined
      const main = document.getElementById("main-content")
      if (!media.matches || !main) return
      void import("./pageMotion").then(({ animatePage }) => {
        if (version === current) stop = animatePage(main)
      }).catch(() => { /* The server-rendered page stays available. */ })
    }
    setup()
    media.addEventListener("change", setup)
    return () => {
      version++
      media.removeEventListener("change", setup)
      stop?.()
    }
  }, [pathname])

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 960px)")
    let previous: HTMLElement | null = null
    let frame = 0
    let pointer: PointerEvent | undefined
    const dot = cursor.current

    function reset() {
      if (dot) dot.style.opacity = "0"
      if (previous) {
        for (const p of ["--dx", "--dy", "--px", "--py"]) previous.style.removeProperty(p)
        previous = null
      }
    }

    function draw() {
      frame = 0
      if (!pointer || reduced.matches || !finePointer.matches || pointer.pointerType !== "mouse") return
      const { clientX, clientY, target } = pointer
      if (!(target instanceof Element)) return
      const interactive = target.closest("a, button")
      if (dot) {
        dot.style.opacity = interactive ? "1" : "0"
        dot.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`
      }

      const surface = target.closest<HTMLElement>("[data-pointer]")
      if (surface !== previous) reset()
      if (dot && interactive) dot.style.opacity = "1"
      if (!surface) return
      const box = surface.getBoundingClientRect()
      const x = (clientX - box.left) / box.width
      const y = (clientY - box.top) / box.height
      surface.style.setProperty("--dx", String(x - 0.5))
      surface.style.setProperty("--dy", String(y - 0.5))
      surface.style.setProperty("--px", `${x * 100}%`)
      surface.style.setProperty("--py", `${y * 100}%`)
      previous = surface
    }

    function move(event: PointerEvent) {
      pointer = event
      if (!frame && !reduced.matches && finePointer.matches) frame = window.requestAnimationFrame(draw)
    }

    window.addEventListener("pointermove", move, { passive: true })
    document.documentElement.addEventListener("pointerleave", reset)
    window.addEventListener("blur", reset)
    reduced.addEventListener("change", reset)
    finePointer.addEventListener("change", reset)
    return () => {
      reset()
      window.cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", move)
      document.documentElement.removeEventListener("pointerleave", reset)
      window.removeEventListener("blur", reset)
      reduced.removeEventListener("change", reset)
      finePointer.removeEventListener("change", reset)
    }
  }, [])

  return <span ref={cursor} className="interaction-cursor" aria-hidden="true" />
}
