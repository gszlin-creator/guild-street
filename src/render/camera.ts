import { PerspectiveCamera, Raycaster, Vector2, Vector3, Plane } from 'three'
import type { BuildingId } from '../data/buildings'
import { PLOTS } from './buildings'
import { RENDER } from './config'

/** Side-on scroll. Owns the camera pose and the pointer / wheel input. */
export class StreetCamera {
  cam: number
  private velocity = 0
  private dragging = false
  private moved = false
  private lastX = 0
  private downX = 0
  private downY = 0
  cssW = 1
  cssH = 1
  private readonly raycaster = new Raycaster()
  private readonly pointer = new Vector2()
  private readonly ground = new Plane(new Vector3(0, 1, 0), 0)
  private readonly hit = new Vector3()

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly camera: PerspectiveCamera,
    private readonly onSelect: (id: BuildingId) => void,
  ) {
    const guild = PLOTS.find((plot) => plot.id === 'guild')
    const tavern = PLOTS.find((plot) => plot.id === 'tavern')
    this.cam = guild && tavern ? (guild.x + tavern.x + tavern.w) * 0.5 : RENDER.camera.fallbackX
    // Dev: ?cam=18 starts the camera at that x (screenshots, bug reports).
    const start = Number(new URLSearchParams(location.search).get('cam'))
    if (Number.isFinite(start) && new URLSearchParams(location.search).has('cam')) this.cam = start
    canvas.style.touchAction = 'none'
    canvas.addEventListener('pointerdown', this.down)
    canvas.addEventListener('pointermove', this.move)
    canvas.addEventListener('wheel', this.wheel, { passive: false })
    window.addEventListener('pointerup', this.up)
    window.addEventListener('pointercancel', this.up)
  }

  destroy(): void {
    this.canvas.removeEventListener('pointerdown', this.down)
    this.canvas.removeEventListener('pointermove', this.move)
    this.canvas.removeEventListener('wheel', this.wheel)
    window.removeEventListener('pointerup', this.up)
    window.removeEventListener('pointercancel', this.up)
  }

  tick(): void {
    if (this.dragging) return
    this.cam += this.velocity
    this.velocity *= RENDER.camera.damping
    if (Math.abs(this.velocity) < RENDER.camera.stopSpeed) this.velocity = 0
    this.clamp()
  }

  nudge(dir: number): void {
    this.velocity += dir * RENDER.camera.nudge
  }

  focus(id: BuildingId): void {
    const plot = PLOTS.find((spot) => spot.id === id)
    if (!plot) return
    this.cam = plot.x + plot.w * 0.5
    this.velocity = 0
    this.clamp()
  }

  aim(): void {
    const spec = RENDER.camera
    const aspect = Math.max(spec.minAspect, this.camera.aspect || 1)
    const hFov = (spec.hFovDeg * Math.PI) / 180
    const vFov = 2 * Math.atan(Math.tan(hFov / 2) / aspect)
    this.camera.fov = (vFov * 180) / Math.PI
    const span = aspect > spec.aspectWide ? spec.spanWide : aspect > spec.aspectMid ? spec.spanMid : spec.spanPhone
    const dist = (span / 2) / Math.tan(hFov / 2)
    const pitch = (spec.pitchDeg * Math.PI) / 180
    this.camera.position.set(this.cam, spec.lookY + Math.sin(pitch) * dist, spec.lookZ + Math.cos(pitch) * dist)
    this.camera.lookAt(this.cam, spec.lookY, spec.lookZ)
    this.camera.updateProjectionMatrix()
  }

  private clamp(): void {
    // The square before the left gate (RENDER.edges.leftPad) is part of the street: the camera can reach the gate.
    const min = PLOTS[0].x - RENDER.edges.leftPad + RENDER.camera.gateView
    const max = PLOTS[PLOTS.length - 1].x + RENDER.camera.maxPad
    if (this.cam < min) {
      this.cam = min
      this.velocity = 0
    }
    if (this.cam > max) {
      this.cam = max
      this.velocity = 0
    }
  }

  private down = (event: PointerEvent): void => {
    this.dragging = true
    this.moved = false
    this.velocity = 0
    this.lastX = event.clientX
    this.downX = event.clientX
    this.downY = event.clientY
    this.canvas.setPointerCapture?.(event.pointerId)
  }

  private move = (event: PointerEvent): void => {
    if (!this.dragging) return
    const dx = event.clientX - this.lastX
    if (Math.abs(event.clientX - this.downX) > RENDER.camera.dragSlop || Math.abs(event.clientY - this.downY) > RENDER.camera.dragSlop) {
      this.moved = true
    }
    const world = this.worldPerPixel() * dx
    this.cam -= world
    this.velocity = -world
    this.lastX = event.clientX
    this.clamp()
  }

  private up = (event: PointerEvent): void => {
    if (!this.dragging) return
    this.dragging = false
    if (this.moved) return
    const rect = this.canvas.getBoundingClientRect()
    this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
    this.raycaster.setFromCamera(this.pointer, this.camera)
    if (!this.raycaster.ray.intersectPlane(this.ground, this.hit)) return
    const pad = RENDER.camera.hitPad
    const plot = PLOTS.find((spot) => this.hit.x >= spot.x - pad && this.hit.x <= spot.x + spot.w + pad)
    if (plot) this.onSelect(plot.id)
  }

  private wheel = (event: WheelEvent): void => {
    event.preventDefault()
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
    this.velocity += delta * this.worldPerPixel() * RENDER.camera.wheelScale
  }

  private worldPerPixel(): number {
    const dist = RENDER.camera.pixelDist
    const fov = (this.camera.fov * Math.PI) / 180
    const height = 2 * Math.tan(fov / 2) * dist
    const width = height * Math.max(0.4, this.camera.aspect)
    return width / Math.max(1, this.cssW)
  }
}
