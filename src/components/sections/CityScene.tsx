"use client"

import { useEffect, useRef, useState } from "react"
import { Building2, Layers3, Pause, Play, Route } from "lucide-react"
import type { ReactNode } from "react"
import type { CityView, mountCity } from "@/components/three/city"

const views = [
  { id: "skyline", label: "Skyline", icon: Building2 },
  { id: "avenue", label: "Avenue", icon: Route },
  { id: "blueprint", label: "Blueprint", icon: Layers3 },
] as const

export function CityScene({ children }: { children: ReactNode }) {
  const [view, setView] = useState<CityView>("avenue")
  const [paused, setPaused] = useState(false)
  const [ready, setReady] = useState(false)
  const [animationRequested, setAnimationRequested] = useState(false)
  const [canRequestAnimation, setCanRequestAnimation] = useState(false)
  const host = useRef<HTMLDivElement>(null)
  const city = useRef<ReturnType<typeof mountCity>>(undefined)
  const settings = useRef({ view, paused })

  useEffect(() => {
    settings.current = { view, paused }
    city.current?.pause(paused)
    city.current?.view(view)
  }, [view, paused])

  useEffect(() => {
    const element = host.current
    if (!element) return
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)")
    const mobile = window.matchMedia("(max-width: 767px), (pointer: coarse)")
    const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection
    let generation = 0
    let visible = false
    function setup() {
      const current = ++generation
      const allowAnimation = motion.matches && !connection?.saveData
      setCanRequestAnimation(allowAnimation && mobile.matches)
      if (!allowAnimation || (mobile.matches && !animationRequested)) {
        city.current?.dispose()
        city.current = undefined
        setReady(false)
        return
      }
      if (!visible || city.current) return
      void import("@/components/three/city").then(({ mountCity }) => {
        if (current !== generation || !element) return
        city.current = mountCity(element, settings.current.view, setReady)
        city.current?.pause(settings.current.paused)
        if (!city.current && mobile.matches) setAnimationRequested(false)
      }).catch(() => {
        if (current !== generation) return
        setReady(false)
        if (mobile.matches) setAnimationRequested(false)
      })
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      setup()
    })
    observer.observe(element)
    motion.addEventListener("change", setup)
    mobile.addEventListener("change", setup)
    connection?.addEventListener("change", setup)
    return () => {
      generation++
      observer.disconnect()
      motion.removeEventListener("change", setup)
      mobile.removeEventListener("change", setup)
      connection?.removeEventListener("change", setup)
      city.current?.dispose()
      city.current = undefined
    }
  }, [animationRequested])

  const loadingAnimation = canRequestAnimation && animationRequested && !ready
  const playbackLabel = ready
    ? (paused ? "Play city animation" : "Pause city animation")
    : (loadingAnimation ? "Loading 3D city" : "Enable 3D city animation")

  return (
    <section id="top" className="city-hero" aria-labelledby="hero-name" data-city-ready={ready} data-pointer>
      <div className={`city-drawing city-${view}`} aria-hidden="true" />
      <div ref={host} className="city-canvas" aria-hidden="true" />
      <div className="city-center">
        <div role="group" aria-label="City illustration view" className="scene-switch">
          {views.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}>
              <Icon size={15} aria-hidden="true" />{label}
            </button>
          ))}
        </div>
        {children}
      </div>
      {(ready || canRequestAnimation) && <button type="button" className="city-playback" onClick={() => {
        if (ready) setPaused((value) => !value)
        else if (!loadingAnimation) setAnimationRequested(true)
      }} aria-label={playbackLabel} aria-disabled={loadingAnimation || undefined} title={playbackLabel}>
        {ready && !paused ? <Pause size={15} /> : <Play size={15} />}
      </button>}
    </section>
  )
}
