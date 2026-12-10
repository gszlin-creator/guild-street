import type { SeasonId } from '../data/weather'
import { put, type Stamp } from './blocks'
import { PLOTS, STREET_END } from './buildings'
import { U } from './blocks'
import { hash } from './hash'
import { RENDER } from './config'
import { streetBounds } from './edges'
import { channelRows } from './water'

/** Slab, curb, gutter, and cobbles. Block units, same as the procedural buildings. */
export function groundStamps(wet: boolean, snowy: boolean, season: SeasonId): Stamp[] {
  const stamps: Stamp[] = []
  const gate = PLOTS.find((plot) => plot.id === 'gate')
  const cols = Math.ceil(STREET_END / U) + 8
  const tone = RENDER.ground
  put(stamps, -120, -0.9, -80, cols + 280, 0.9, 520, tone.slab, { roughness: tone.slabRough, metalness: 0 })
  put(stamps, -20, 0, 108, cols + 40, 2.6, 2.2, tone.curb, { roughness: tone.curbRough })
  put(stamps, -20, 0.04, 104, cols + 40, 0.4, 2.4, tone.gutter, { roughness: tone.gutterRough })
  // Irregular setts: running bond, each stone a little different in size, height, and tone.
  const c = tone.cobble
  const bounds = streetBounds()
  const ragged = RENDER.edges.ragged
  const [wz0, wz1] = channelRows()
  let row = 0
  for (let z = 12; z < 108; z += c.rowStep, row++) {
    // Leave a gap for the runnel (water.ts).
    if (z + c.rowStep > wz0 - 1.2 && z < wz1 + 1.2) continue
    const shift = (row % 2) * c.colStep * 0.5 + hash(row, 7) * 0.6
    for (let x = -8 + shift; x < cols; x += c.colStep) {
      const worldX = x * U
      if (gate && worldX > gate.x + 0.3 && worldX < gate.x + gate.w - 0.2 && z > 18 && z < 40) {
        put(stamps, x, 0, z, c.colStep, 0.5, c.rowStep, hash(x, z) > 0.5 ? RENDER.edges.dirt : RENDER.edges.dirtDark, { roughness: 1 })
        continue
      }
      const a = hash(Math.round(x * 3), row)
      const b = hash(row, Math.round(x * 5))
      // Ragged ends: the last stones thin out instead of stopping on a straight line.
      if (worldX < bounds.left + b * ragged || worldX > bounds.right - b * ragged) continue
      const w = c.colStep - c.gap - a * c.sizeJitter
      const d = c.rowStep - c.gap - b * c.sizeJitter * 0.6
      const h = c.height + (a - 0.5) * c.heightJitter
      const pickTone = a > 0.66 ? tone.cobbleA : a > 0.33 ? tone.cobbleB : tone.cobbleC
      const color = snowy ? tone.snow : wet ? (a > 0.5 ? tone.wet : tone.wetB) : pickTone
      put(stamps, x + (b - 0.5) * c.posJitter, 0, z + (a - 0.5) * c.posJitter * 0.5, w, h, d, color, {
        roughness: wet ? tone.wetRough : tone.cobbleRough,
        metalness: wet ? tone.wetMetal : tone.cobbleMetal,
      })
    }
  }
  const tuft = season === 'autumn' ? tone.tuftAutumn : season === 'spring' ? tone.tuftSpring : season === 'summer' ? tone.tuftSummer : tone.tuftWinter
  for (let i = 0; i < 6; i++) {
    const x = Math.floor(hash(i, 3) * cols)
    put(stamps, x, 1, 12, 1, 1, 1, tuft, { roughness: 1 })
  }
  return stamps
}

export interface StreetLamp {
  x: number
  y: number
  z: number
  color: number
  intensity: number
  distance: number
}

/** Iron lamp posts in the gaps between plots. They are what lights the street at night. */
export function streetLamps(night: boolean): { stamps: Stamp[]; lamps: StreetLamp[] } {
  const spec = RENDER.streetLamp
  const stamps: Stamp[] = []
  const lamps: StreetLamp[] = []
  const spots = [PLOTS[0].x - spec.edgePad, ...PLOTS.map((plot) => plot.x + plot.w + spec.gapPad)]
  for (const x of spots) {
    const bx = x / U
    const bz = spec.z / U
    put(stamps, bx - 0.4, 0, bz - 0.4, 0.8, spec.height, 0.8, spec.iron)
    put(stamps, bx - 0.9, 0, bz - 0.9, 1.8, 1, 1.8, spec.iron)
    put(stamps, bx - 0.8, spec.height, bz - 0.8, 1.6, 0.4, 1.6, spec.iron)
    put(stamps, bx - 0.6, spec.height + 0.4, bz - 0.6, 1.2, 1.4, 1.2, spec.glass, night ? { emissive: spec.glow, intensity: spec.glowStrength } : {})
    put(stamps, bx - 0.9, spec.height + 1.8, bz - 0.9, 1.8, 0.5, 1.8, spec.iron)
    lamps.push({ x, y: (spec.height + 1.1) * U, z: spec.z, color: spec.light, intensity: spec.intensity, distance: spec.distance })
  }
  return { stamps, lamps }
}
