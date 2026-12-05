// Orthographic and perspective projections share one deterministic city block.
type Point = [number, number, number]
type View = "avenue" | "skyline" | "blueprint"
const views: View[] = ["avenue", "skyline", "blueprint"]

export const dynamicParams = false
export function generateStaticParams() {
  return views.map((view) => ({ view }))
}

function draw(view: View) {
  const paths: string[] = []
  function project([x, y, z]: Point) {
    if (view === "blueprint") {
      return [720 + 17 * x + 5 * (z - 48), 550 - 8 * y + 3 * x - 5 * (z - 48)]
    }
    const scale = 740 / (z + (view === "skyline" ? 30 : 5))
    const eye = view === "skyline" ? 17 : 5
    return [720 + x * scale, (view === "skyline" ? 418 : 510) + (eye - y) * scale]
  }

  function line(a: Point, b: Point) {
    const coords = (p: Point) => project(p).map((v) => v.toFixed(1)).join(" ")
    return "M" + coords(a) + "L" + coords(b)
  }

  function stroke(path: string, width: number, opacity: number) {
    paths.push(`<path d="${path}" fill="none" stroke="black" stroke-width="${width}" opacity="${opacity}"/>`)
  }

  let streets = ""
  for (let x = -120; x <= 120; x += 5) streets += line([x, 0, 1], [x, 0, 160])
  for (let z = 2; z <= 160; z += 4) streets += line([-120, 0, z], [120, 0, z])
  stroke(streets, 0.85, 0.35)

  for (let row = 9; row >= 0; row--) {
    for (const side of [-1, 1]) {
      for (let block = 0; block < 2; block++) {
        const seed = row * 13 + block * 17 + (side + 1) * 11
        const near = 9 + row * 10 + block * 3 + (side === 1 ? 2 : 0)
        const far = near + 4 + seed % 3
        const inner = side * (12 + block * 10 + seed % 4)
        const outer = inner + side * (4 + seed % 5)
        const height = 10 + ((seed * 31 + 7) % 21)
        const corners = [[inner, near], [outer, near], [outer, far], [inner, far]]
        let frame = ""
        for (const [x, z] of corners) frame += line([x, 0, z], [x, height, z])
        for (const y of [0, height]) {
          corners.forEach(([x, z], i) => {
            const [nx, nz] = corners[(i + 1) % 4]
            frame += line([x, y, z], [nx, y, nz])
          })
        }
        let floors = ""
        for (let y = 2; y < height; y += 2) {
          floors += line([outer, y, near], [inner, y, near]) + line([inner, y, near], [inner, y, far])
        }
        const depth = 1 - row / 12
        stroke(floors, .5 + depth * .5, .15 + depth * .45)
        stroke(frame, .65 + depth * .95, .3 + depth * .67)
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 820" preserveAspectRatio="none">${paths.join("")}</svg>`
}

export async function GET(_request: Request, { params }: { params: Promise<{ view: string }> }) {
  const { view } = await params
  const selected = views.find((item) => item === view)
  if (!selected) return new Response(null, { status: 404 })
  return new Response(draw(selected), { headers: { "Content-Type": "image/svg+xml" } })
}
