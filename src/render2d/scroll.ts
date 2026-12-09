import type { BuildingId } from '../data/buildings'
import { PLOTS } from '../render/buildings'
import { RENDER } from '../render/config'

/** Horizontal scroll with the same span, nudge, and drag as the 3D camera. */
export class StreetScroll {
  cam: number
  cssW = 1
  cssH = 1
  private velocity = 0
  private dragging = false
  private moved = false
  private lastX = 0
  private downX = 0
  private downY = 0

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly onTap: (x: number, y: number) => void,
  ) {
    const guild = PLOTS.find((plot) => plot.id === 'guild')
    const tavern = PLOTS.find((plot) => plot.id === 'tavern')
    this.cam = guild && tavern ? (guild.x + tavern.x + tavern.w) * 0.5 : RENDER.camera.fallbackX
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

  /** World units per CSS pixel, matching the 3D view width. */
  worldPerPixel(): number {
    return this.span() / Math.max(1, this.cssW)
  }

  span(): number {
    const spec = RENDER.camera
    const aspect = this.cssW / Math.max(1, this.cssH)
    if (aspect > spec.aspectWide) return spec.spanWide
    if (aspect > spec.aspectMid) return spec.spanMid
    return spec.spanPhone
  }

  private clamp(): void {
    const min = PLOTS[0].x + RENDER.camera.minPad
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
    this.onTap(event.clientX - rect.left, event.clientY - rect.top)
  }

  private wheel = (event: WheelEvent): void => {
    event.preventDefault()
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
    this.velocity += delta * this.worldPerPixel() * RENDER.camera.wheelScale
  }
}
