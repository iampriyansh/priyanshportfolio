import { MotionEffects } from "@/components/animations/MotionEffects"
import { Nav } from "@/components/sections/Nav"
import { Hero } from "@/components/sections/Hero"
import { About } from "@/components/sections/About"
import { Experience } from "@/components/sections/Experience"
import { Skills } from "@/components/sections/Skills"
import { Projects } from "@/components/sections/Projects"
import { Achievements } from "@/components/sections/Achievements"
import { CodingSection } from "@/components/sections/CodingSection"
import { Contact } from "@/components/sections/Contact"

export function Home() {
  return (
    <>
      <Nav />
      <MotionEffects />
      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Achievements />
        <CodingSection />
        <Contact />
      </main>
    </>
  )
}
