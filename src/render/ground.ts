import { hd } from './kesh/art'
import { put, type Stamp } from './blocks'
import { CANAL, PLOTS, STREET_END } from './buildings'
import { U } from './blocks'
import { hash } from './hash'
import { RENDER } from './config'
import type { FlameSpot } from './flames'
import { streetBounds } from './edges'
import { besideCanal, overCanal } from './canal'
import { pitRect } from './layout'

/** Slab, curb, gutter, and cobbles. Block units, same as the procedural buildings. */
export function groundStamps(wet: boolean, snowy: boolean): Stamp[] {
  const stamps: Stamp[] = []
  const cols = Math.ceil(STREET_END / U) + 8
  const tone = RENDER.ground
  // The slab, curb and gutter stop at the canal's banks (canal.ts).
  // Everything stops at the town walls, on both sides alike.
  const bounds = streetBounds()
  for (const [a, b] of besideCanal(bounds.left, bounds.right)) {
    // The slab has a hole where the cellar stair goes down.
    const pit = pitRect()
    const rectangle = (x0: number, x1: number, z0: number, z1: number): void => {
      if (x1 > x0 && z1 > z0) put(stamps, x0 / U, -0.9, z0 / U, (x1 - x0) / U, 0.9, (z1 - z0) / U, tone.slab, { roughness: tone.slabRough, metalness: 0 })
    }
    const slab = (x0: number, x1: number, z0: number, z1: number) => {
      const r = RENDER.kesh.basin
      const mid = (CANAL.x0 + CANAL.x1) / 2
      if (!hd || x1 <= mid-r.half || x0 >= mid+r.half || z1 <= r.near || z0 >= r.far) {
        return rectangle(x0,x1,z0,z1)
      }
      rectangle(x0,x1,z0,r.near)
      rectangle(x0,mid-r.half,r.near,r.far)
      rectangle(mid+r.half,x1,r.near,r.far)
      rectangle(x0,x1,r.far,z1)
    }
    const inPit = pit.x1 > a && pit.x0 < b
    if (inPit) {
      slab(a, pit.x0, -80 * U, 520 * U)
      slab(pit.x1, b, -80 * U, 520 * U)
      slab(Math.max(a, pit.x0), Math.min(b, pit.x1), -80 * U, pit.z0)
      slab(Math.max(a, pit.x0), Math.min(b, pit.x1), pit.z1, 520 * U)
    } else slab(a, b, -80 * U, 520 * U)
    put(stamps, a / U, 0, 108, (b - a) / U, 2.6, 2.2, tone.curb, { roughness: tone.curbRough })
    put(stamps, a / U, 0.04, 104, (b - a) / U, 0.4, 2.4, tone.gutter, { roughness: tone.gutterRough })
  }
  if (hd) return stamps
  // Irregular setts: running bond, each stone a little different in size, height, and tone.
  const c = tone.cobble
  let row = 0
  const pit = pitRect()
  const yard = RENDER.yard
  for (let z = tone.backZ / U; z < 108; z += c.rowStep, row++) {
    const shift = (row % 2) * c.colStep * 0.5 + hash(row, 7) * 0.6
    // Whole columns back from -8 (groundHeight's grid) to cover the gate square past the guild.
    const back = c.colStep * Math.ceil(Math.max(0, -8 - bounds.left / U + 4) / c.colStep)
    for (let x = -8 - back + shift; x < cols; x += c.colStep) {
      const worldX = x * U
      if (overCanal(worldX) || overCanal(worldX + c.colStep * U)) continue
      const { a, b, e, h, dip, t } = settProps(row, x, worldX, z * U)
      // The setts run right up to the town walls at each end.
      if (worldX < bounds.left || worldX + c.colStep * U > bounds.right) continue
      const w = c.colStep - c.gap - a * c.sizeJitter
      const d = c.rowStep - c.gap - b * c.sizeJitter * 0.6
      const pickTone = a > 0.66 ? tone.cobbleA : a > 0.33 ? tone.cobbleB : tone.cobbleC
      const worldZ = z * U
      // Nothing over the stair trench.
      if (worldX + c.colStep * U > pit.x0 - 0.1 && worldX < pit.x1 + 0.1 && worldZ + c.rowStep * U > pit.z0 - 0.1 && worldZ < pit.z1 + 0.1) continue
      // The gate square: cobbles (not yard flags) right across, in rings round the fountain, none under its basin.
      const sq = RENDER.edges.square
      const inSquare = worldX + c.colStep * U < PLOTS[0].x - 0.1
      const fr = Math.hypot(worldX - (bounds.left + sq.fx), worldZ - sq.fz)
      if (inSquare && fr < 1.3) continue
      const ring = inSquare && ((fr > sq.ring[0] && fr < sq.ring[1]) || (fr > sq.ring[2] && fr < sq.ring[3]))
      const flagged = !inSquare && worldZ < yard.kerbZ - 0.2
      const extra = { roughness: wet ? tone.wetRough : tone.cobbleRough, metalness: wet ? tone.wetMetal : tone.cobbleMetal }
      if (e < c.missing) {
        // A lost sett: earth in the hole.
        put(stamps, x, 0, z, c.colStep - c.gap, 0.15, c.rowStep - c.gap, c.earth, extra)
        continue
      }
      const base = snowy ? tone.snow : wet ? (a > 0.5 ? tone.wet : tone.wetB) : flagged ? yard.flags[Math.floor(a * 3) % 3] : pickTone
      const color = snowy ? base : jitterTone(base, (e - 0.5) * 2 * c.toneJitter - (ring ? 1 - sq.ringTone : 0))
      put(stamps, x + (b - 0.5) * c.posJitter, -dip, z + (a - 0.5) * c.posJitter * 0.5, w, h, d, color, {
        ...extra,
        yaw: (t - 0.5) * 2 * c.yaw,
        tiltX: (e - 0.5) * 2 * c.tilt,
        tiltZ: (a - b) * c.tilt,
      })
    }
  }
  return stamps
}

/** Per-sett randoms and the slow dips where the street has settled, so it is never quite flat. Shared by the stamps and `groundHeight`. */
function settProps(row: number, x: number, worldX: number, worldZ: number): { a: number; b: number; e: number; h: number; dip: number; t: number } {
  const c = RENDER.ground.cobble
  const a = hash(Math.round(x * 3), row)
  const b = hash(row, Math.round(x * 5))
  const e = hash(Math.round(x * 7), row + 31)
  const h = c.height + (a - 0.5) * c.heightJitter
  const dip = c.sag * Math.max(0, Math.sin(worldX * 0.9 + Math.sin(worldZ * 0.7) * 1.3) * Math.sin(worldZ * 1.1 + worldX * 0.2))
  const t = hash(row + 11, Math.round(x * 3) + 5)
  return { a, b, e, h, dip, t }
}

/**
 * Height of the walking surface (world units) at a point on the street or in the yards: the top of the sett under it,
 * so heroes' soles sit on the stones instead of sinking into the high ones. Ignores the small yaw and tilt of each stone.
 */
export function groundHeight(worldX: number, worldZ: number): number {
  if (hd) {
    const c = RENDER.canal
    const u = (worldX - (CANAL.x0 + CANAL.x1) / 2) / (c.width / 2 + .3)
    if (Math.abs(u) <= 1 && worldZ >= c.bridgeZ0 && worldZ <= c.bridgeZ1) return c.deckY + .04 + c.hump * (1 - u*u)
    return RENDER.kesh.pavingY
  }
  const c = RENDER.ground.cobble
  const zStart = RENDER.ground.backZ / U
  const row = Math.floor((worldZ / U - zStart) / c.rowStep)
  const shift = (((row % 2) + 2) % 2) * c.colStep * 0.5 + hash(row, 7) * 0.6
  const xStart = -8 + shift
  const k = Math.floor((worldX / U - xStart) / c.colStep)
  const x = xStart + k * c.colStep
  const z = zStart + row * c.rowStep
  const { e, h, dip } = settProps(row, x, x * U, z * U)
  if (e < c.missing) return 0.15 * U
  return (h - dip) * U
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
export function streetLamps(night: boolean): { stamps: Stamp[]; lamps: StreetLamp[]; flames: FlameSpot[] } {
  const spec = RENDER.streetLamp
  const stamps: Stamp[] = []
  const lamps: StreetLamp[] = []
  const flames: FlameSpot[] = []
  const spots = [PLOTS[0].x - spec.edgePad, ...PLOTS.map((plot) => plot.x + plot.w + spec.gapPad)]
  for (const x of spots) {
    const bx = x / U
    const bz = spec.z / U
    put(stamps, bx - 0.4, 0, bz - 0.4, 0.8, spec.height, 0.8, spec.iron)
    put(stamps, bx - 0.9, 0, bz - 0.9, 1.8, 1, 1.8, spec.iron)
    put(stamps, bx - 0.8, spec.height, bz - 0.8, 1.6, 0.4, 1.6, spec.iron)
    // An open cage round a candle: the flame inside is animated (flames.ts).
    for (const [cx, cz] of [[-0.6, -0.6], [0.4, -0.6], [-0.6, 0.4], [0.4, 0.4]]) put(stamps, bx + cx, spec.height + 0.4, bz + cz, 0.2, 1.4, 0.2, spec.iron)
    put(stamps, bx - 0.25, spec.height + 0.4, bz - 0.25, 0.5, 0.35, 0.5, spec.glass, night ? { emissive: spec.glow, intensity: spec.glowStrength * 0.4 } : {})
    put(stamps, bx - 0.9, spec.height + 1.8, bz - 0.9, 1.8, 0.5, 1.8, spec.iron)
    flames.push({ x, y: (spec.height + 0.75) * U, z: spec.z, size: RENDER.flames.lampSize })
    lamps.push({ x, y: (spec.height + 1.1) * U, z: spec.z, color: spec.light, intensity: spec.intensity, distance: spec.distance })
  }
  return { stamps, lamps, flames }
}

/** A tone made lighter (k > 0) or darker (k < 0) by up to |k|. */
function jitterTone(hex: number, k: number): number {
  const ch = (shift: number): number => {
    const v = (hex >> shift) & 255
    return Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k * 0.5 : v * (1 + k))))
  }
  return (ch(16) << 16) | (ch(8) << 8) | ch(0)
}
