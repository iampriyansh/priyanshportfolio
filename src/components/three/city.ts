import {
  BoxGeometry, BufferGeometry, Color, Float32BufferAttribute, Fog, InstancedMesh,
  LineBasicMaterial, LineSegments, Matrix4, MeshBasicMaterial, PerspectiveCamera,
  Scene, Vector3, WebGLRenderer,
} from "three"

export type CityView = "avenue" | "skyline" | "blueprint"

const shots = {
  avenue: { eye: [0, 5.4, 31], target: [0, 6.8, -50] },
  skyline: { eye: [63, 32, 64], target: [0, 9, -43] },
  blueprint: { eye: [9, 84, 9], target: [0, 0, -43] },
} as const

type Block = { x: number; z: number; width: number; depth: number; base: number; height: number }

function cityBlocks() {
  let seed = 41721
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const blocks: Block[] = []
  for (let row = 0; row < 10; row++) {
    for (const side of [-1, 1]) {
      for (let lane = 0; lane < 2; lane++) {
        const x = side * (13 + lane * 12 + random() * 2)
        const z = 14 - row * 13 + random() * 1.6
        const width = 5 + random() * 4
        const depth = 6 + random() * 4
        const height = 7 + random() * 16 + lane * 4
        blocks.push({ x, z, width, depth, base: 0, height })
        if (random() > .46) {
          blocks.push({ x, z, width: width * .72, depth: depth * .72, base: height, height: 2 + random() * 5 })
        }
      }
    }
  }
  return blocks
}

function lineGeometry(positions: number[]) {
  const geometry = new BufferGeometry()
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3))
  return geometry
}

function architecture(scene: Scene) {
  const blocks = cityBlocks()
  const surface = new MeshBasicMaterial({ polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })
  const shells = new InstancedMesh(new BoxGeometry(1, 1, 1), surface, blocks.length)
  const borders: number[] = [], floors: number[] = [], crowns: number[] = [], road: number[] = []
  const matrix = new Matrix4()
  function ring(lines: number[], left: number, right: number, near: number, far: number, y: number) {
    lines.push(left,y,near, right,y,near, right,y,near, right,y,far,
      right,y,far, left,y,far, left,y,far, left,y,near)
  }
  blocks.forEach(({ x, z, width, depth, base, height }, index) => {
    matrix.makeScale(width, height, depth).setPosition(x, base + height / 2, z)
    shells.setMatrixAt(index, matrix)
    const left = x - width / 2, right = x + width / 2, near = z + depth / 2, far = z - depth / 2
    const top = base + height
    ring(borders, left, right, near, far, base)
    ring(index % 4 === 0 ? crowns : borders, left, right, near, far, top)
    for (const edgeX of [left, right]) {
      for (const edgeZ of [near, far]) borders.push(edgeX,base,edgeZ, edgeX,top,edgeZ)
    }
    if (index % 3 === 1) {
      for (const t of [.25, .5, .75]) {
        const fin = left + t * width
        floors.push(fin,base,near, fin,top,near, fin,base,far, fin,top,far)
      }
    }
    for (let y = base + 1.65; y < top - .45; y += 1.65) ring(floors, left, right, near, far, y)
    if (base > 0 && index % 3 === 0) crowns.push(x,top,z, x,top + 2.8,z)
  })
  for (let x = -102; x <= 102; x += 6) road.push(x,0,-150, x,0,70)
  for (let z = -150; z <= 70; z += 6) road.push(-102,0,z, 102,0,z)
  for (const x of [-6.6, 6.6]) borders.push(x,.06,-135, x,.06,50)

  function edges(points: number[], opacity: number) {
    const material = new LineBasicMaterial({ transparent: true, opacity, depthWrite: false })
    const mesh = new LineSegments(lineGeometry(points), material)
    scene.add(mesh)
    return mesh
  }
  scene.add(shells)
  const frame = edges(borders, .85), facade = edges(floors, .39)
  const roof = edges(crowns, .94), grid = edges(road, .32)
  const traffic = edges(new Array(14 * 6).fill(0), .9)
  traffic.frustumCulled = false

  return {
    theme(dark: boolean) {
      surface.color.set(dark ? "#191321" : "#f4edf4")
      frame.material.color.set(dark ? "#d68bed" : "#865695")
      facade.material.color.set(dark ? "#9f6eb8" : "#9d7ba7")
      roof.material.color.set(dark ? "#f2baff" : "#ae528a")
      grid.material.color.set(dark ? "#896f9e" : "#998a9e")
      traffic.material.color.set(dark ? "#8fe9d8" : "#397b78")
    },
    traffic(time: number) {
      const position = traffic.geometry.getAttribute("position")
      for (let i = 0; i < position.count / 2; i++) {
        const sign = i % 2 === 0 ? 1 : -1
        const z = -130 + ((i * 23 + time * (2.4 + i % 3) * sign) % 170 + 170) % 170
        const x = sign * (2.5 + (i % 3) * .65)
        position.setXYZ(i * 2, x, .075, z)
        position.setXYZ(i * 2 + 1, x, .075, z + sign * 1.8)
      }
      position.needsUpdate = true
    },
    dispose() {
      shells.dispose()
      shells.geometry.dispose()
      surface.dispose()
      for (const line of [frame, facade, roof, grid, traffic]) {
        line.geometry.dispose()
        line.material.dispose()
      }
    },
  }
}

export function mountCity(host: HTMLDivElement, view: CityView, onReady: (ready: boolean) => void) {
  const canvas = document.createElement("canvas")
  const context = canvas.getContext("webgl2", { alpha: false, antialias: true, powerPreference: "low-power" })
  if (!context) return
  const renderer = new WebGLRenderer({ canvas, context })
  host.appendChild(canvas)
  const scene = new Scene()
  const fog = new Fog(0, 38, 173)
  scene.fog = fog
  const paper = new Color()
  scene.background = paper
  const model = architecture(scene)
  const camera = new PerspectiveCamera(51, 1, .4, 300)
  const eye = new Vector3(...shots[view].eye), target = new Vector3(...shots[view].target)
  const desired = eye.clone(), look = target.clone(), offset = new Vector3(), pointer = new Vector3()
  let px = 0, py = 0, visible = false, lost = false, paused = false, ready = false
  let frame = 0, previous = 0, time = 0
  const hero = host.parentElement!
  let compact = false
  const theme = () => {
    const dark = document.documentElement.dataset.theme === "dark"
    const background = dark ? "#090a0d" : "#faf9f6"
    paper.set(background)
    fog.color.set(background)
    model.theme(dark)
    wake()
  }
  function draw(now: number) {
    frame = 0
    if (!visible || document.hidden || lost) return
    const elapsed = now - previous
    if (!previous || elapsed >= (compact ? 40 : 32)) {
      const dt = previous ? Math.min(elapsed / 1000, .09) : 1 / 30
      previous = now
      const blend = 1 - Math.exp(-dt * 4)
      eye.lerp(desired, blend)
      target.lerp(look, blend)
      offset.lerp(pointer.set(px * 1.05, py * .48, 0), blend)
      camera.position.copy(eye).add(offset)
      camera.lookAt(target)
      if (!paused) time += dt
      model.traffic(time)
      renderer.render(scene, camera)
      if (!ready) { ready = true; onReady(true) }
    }
    if (!paused) frame = requestAnimationFrame(draw)
  }
  function wake() {
    if (!visible || document.hidden || lost || frame) return
    previous = 0
    frame = requestAnimationFrame(draw)
  }
  function sleep() { cancelAnimationFrame(frame); frame = 0 }
  function resize() {
    const { clientWidth: w, clientHeight: h } = host
    if (!w || !h) return
    compact = w < 720
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compact ? 1 : 1.5))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.fov = compact ? 70 : 51
    camera.updateProjectionMatrix()
    wake()
  }
  function move(event: PointerEvent) {
    if (paused || event.pointerType !== "mouse") return
    const box = host.getBoundingClientRect()
    px = (event.clientX - box.left) / box.width * 2 - 1
    py = 1 - (event.clientY - box.top) / box.height * 2
  }
  function center() { px = 0; py = 0 }
  function visibility() { if (document.hidden) sleep(); else wake() }
  function contextLost(event: Event) { event.preventDefault(); lost = true; ready = false; sleep(); onReady(false) }
  function restored() { lost = false; resize(); wake() }
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) wake(); else sleep()
  })
  const resizer = new ResizeObserver(resize)
  const appearance = new MutationObserver(theme)
  appearance.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] })
  intersection.observe(host)
  resizer.observe(host)
  hero.addEventListener("pointermove", move, { passive: true })
  hero.addEventListener("pointerleave", center)
  document.addEventListener("visibilitychange", visibility)
  canvas.addEventListener("webglcontextlost", contextLost)
  canvas.addEventListener("webglcontextrestored", restored)
  theme()
  resize()
  return {
    view(next: CityView) {
      desired.fromArray(shots[next].eye)
      look.fromArray(shots[next].target)
      if (paused) { eye.copy(desired); target.copy(look); previous = 0 }
      wake()
    },
    pause(value: boolean) {
      paused = value
      if (value) { center(); offset.set(0, 0, 0); eye.copy(desired); target.copy(look); previous = 0 }
      wake()
    },
    dispose() {
      sleep()
      intersection.disconnect()
      resizer.disconnect()
      appearance.disconnect()
      hero.removeEventListener("pointermove", move)
      hero.removeEventListener("pointerleave", center)
      document.removeEventListener("visibilitychange", visibility)
      canvas.removeEventListener("webglcontextlost", contextLost)
      canvas.removeEventListener("webglcontextrestored", restored)
      model.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    },
  }
}
