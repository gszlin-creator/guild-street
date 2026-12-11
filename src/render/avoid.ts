import type { Object3D } from 'three'
import { RENDER } from './config'
import { groundHeight } from './ground'

/**
 * Walkers on the street give each other room. Heroes and villagers follow fixed routes, so left alone two of them
 * walk straight through each other (and through anyone standing in the lane). After the routes have placed every
 * figure, each free walker is nudged sideways, mostly in z, away from anyone closer than `radius`. The nudge is
 * smoothed, so it reads as a sidestep, and fades to nothing when the way is clear. Standing figures (workers at a
 * station, anyone on the stair or quay) are never moved, but walkers still go round them.
 */
export interface Walker {
  id: string
  root: Object3D
  /** False for a figure that must stay on its mark: at a workstation, on the stair, on the quay, hidden. */
  free: boolean
  /** True while the soles are on the setts (street or yard): the figure then stands on the stone under it. */
  ground: boolean
}

export class Avoidance {
  private readonly offset = new Map<string, { x: number; z: number }>()
  private readonly height = new Map<string, number>()

  /** Call after every figure has been placed this frame. Adds each walker's sidestep to its root position. */
  step(walkers: readonly Walker[], dt: number): void {
    const spec = RENDER.avoid
    // Bases first: where the routes put everyone, before any sidestep is added.
    const base = new Map<string, { x: number; z: number }>()
    for (const w of walkers) base.set(w.id, { x: w.root.position.x, z: w.root.position.z })
    const live = walkers.filter((w) => w.root.visible)
    const keep = 1 - Math.exp((-spec.rate * dt) / 1000)
    for (const w of walkers) {
      const off = this.offset.get(w.id) ?? { x: 0, z: 0 }
      let tx = 0
      let tz = 0
      if (w.free && w.root.visible) {
        const me = base.get(w.id)
        if (!me) continue
        for (const o of live) {
          if (o === w) continue
          const at = base.get(o.id)
          if (!at) continue
          // Bases, not shifted positions: a sidestep that cleared the overlap must not cancel itself.
          const dx = me.x - at.x
          const dz = me.z - at.z
          const gap = Math.hypot(dx, dz * spec.zWeight)
          if (gap >= spec.radius) continue
          const share = o.free ? 0.5 : 1
          const push = ((spec.radius - gap) / spec.radius) * share
          if (Math.abs(dz) < spec.tie) {
            // Dead ahead: both step the opposite way, decided by a stable order.
            const side = w.id < o.id ? 1 : -1
            tz += side * push * spec.maxZ * 1.6
          } else tz += Math.sign(dz) * push * spec.maxZ * 1.6
          tx += Math.sign(dx || 1) * push * spec.maxX
        }
        tx = clamp(tx, -spec.maxX, spec.maxX)
        tz = clamp(tz, -spec.maxZ, spec.maxZ)
      }
      off.x += (tx - off.x) * keep
      off.z += (tz - off.z) * keep
      if (Math.abs(off.x) < 1e-4 && Math.abs(off.z) < 1e-4 && tx === 0 && tz === 0) this.offset.delete(w.id)
      else this.offset.set(w.id, off)
      w.root.position.x += off.x
      w.root.position.z += off.z
      if (w.ground) {
        // Stand on the stone under the feet, eased so a step from one sett to the next is not a pop.
        const want = groundHeight(w.root.position.x, w.root.position.z) + spec.footLift
        const had = this.height.get(w.id)
        const y = had === undefined ? want : had + (want - had) * (1 - Math.exp((-spec.heightRate * dt) / 1000))
        this.height.set(w.id, y)
        w.root.position.y = y
      } else this.height.delete(w.id)
    }
    if (this.offset.size > walkers.length * 2) {
      const ids = new Set(walkers.map((w) => w.id))
      for (const id of this.offset.keys()) if (!ids.has(id)) this.offset.delete(id)
      for (const id of this.height.keys()) if (!ids.has(id)) this.height.delete(id)
    }
  }
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v))
}
