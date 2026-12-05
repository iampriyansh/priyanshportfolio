import { Activity, Blocks, Braces, CircleDot, Layers3, Network, Orbit, Radar, ShieldCheck, Workflow } from "lucide-react"
import type { Project } from "@/data/projects"

const symbols = {
  neural: Workflow, radar: Radar, shield: ShieldCheck, graph: Network, pulse: Activity,
  network: Blocks, orbit: Orbit, terminal: Braces, layers: Layers3, grid: CircleDot,
}

export function ProjectVisual({ project }: { project: Project }) {
  const Symbol = symbols[project.visual]
  return (
    <div className={`project-art motif-${project.visual}`} aria-hidden="true">
      <div className="art-grid" />
      <div className="art-diagram">
        <span className="art-ring art-ring-outer" />
        <span className="art-ring art-ring-inner" />
        <span className="art-trace trace-one" /><span className="art-trace trace-two" />
        <span className="art-node art-node-a" /><span className="art-node art-node-b" /><span className="art-node art-node-c" />
        <span className="art-assembly">
          <span className="art-plate art-plate-base" />
          <span className="art-plate art-plate-middle" />
          <span className="art-plate art-core"><Symbol strokeWidth={1.45} /></span>
        </span>
      </div>
    </div>
  )
}
