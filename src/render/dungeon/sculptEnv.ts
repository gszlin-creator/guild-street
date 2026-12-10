import type { Mesh } from 'three'
import { hash3, rbox, sculpt, type Field } from '../sculpt'
import { DUNGEON_LOOK as L } from './look'
import type { CorridorTheme } from './corridor'

/**
 * The dungeon's fight plane in the same sculpted voxels as the characters (docs/ART-STYLE.md,
 * "Voxel density by depth"): floor, pillars and props at character density (64), the back wall
 * coarser (32) and a little darker. One corridor period, from x = 0 to L.period. Geometry is cached
 * per theme by `sculpt`, so rebuilding a tile only makes new meshes.
 */

const HERO_RES = 64
const WALL_RES = 32

function shade(hex: number, f: number): number {
  const r = Math.min(255, Math.round(((hex >> 16) & 255) * f))
  const g = Math.min(255, Math.round(((hex >> 8) & 255) * f))
  const b = Math.min(255, Math.round((hex & 255) * f))
  return (r << 16) | (g << 8) | b
}

/** A stable 0..1 hash of two integers and a salt, wrapping the tile so neighbours join up. */
function rnd(a: number, b: number, c = 0): number {
  return hash3(a * 7 + c * 131, b * 13 + c * 17, c)
}

function pick(tones: number[], r: number): number {
  return tones[Math.floor(r * tones.length) % tones.length]
}

const MOSS = [0x3f5a36, 0x4a6a3c, 0x36502e]

/** Uneven flagstones: each stone sits at its own height, some chipped or sunk. Running bond. */
function floor(theme: CorridorTheme): Mesh {
  const P = L.period
  const wz = L.wallZ
  const w0 = L.waterZ[0]
  const f = theme.flag
  const cols = Math.round(P / f)
  const field: Field = (p) => {
    const row = Math.floor((p[2] - wz) / f)
    const shift = row % 2 ? f / 2 : 0
    const col = Math.floor((p[0] - shift) / f)
    const cx = shift + (col + 0.5) * f
    const cz = wz + (row + 0.5) * f
    const ci = ((col % cols) + cols) % cols
    const r = rnd(ci, row, 3)
    const drop = r > 0.94 ? -0.06 : r < 0.12 ? 0.012 : (r - 0.5) * 0.04
    const top = Math.min(0.008, drop)
    const stone = rbox(p, [cx, top - 0.1, cz], [f / 2 - 0.012, 0.1, f / 2 - 0.012], Math.min(0.04, f * 0.2))
    const base = p[1] + 0.1
    const tone = pick(theme.floor, rnd(ci, row, 5))
    const wear = rnd(Math.round(p[0] * 40), Math.round(p[2] * 40), 7) > 0.9 ? 0.82 : 1
    if (stone < base) return [stone, shade(tone, wear * 1.2)]
    return [base, shade(theme.mortar, 1.2)]
  }
  return sculpt(`env:floor:${theme.id}`, field, [0, -0.26, wz], [P, 0.04, w0], HERO_RES)
}

/** The back wall in running-bond brick, with the two arched doorways cut deep and dark. */
function wall(theme: CorridorTheme): Mesh {
  const P = L.period
  const wz = L.wallZ
  const [bw, bh] = theme.block
  const cols = Math.round(P / bw)
  const bays = [P / 4, P * 0.75]
  const inDoor = (x: number, y: number): boolean => {
    for (const b of bays) {
      const dx = Math.abs(x - b)
      if (y < 1.5) {
        if (dx < 0.8) return true
      } else if (y < 2.1) {
        const i = Math.floor((y - 1.5) / 0.15)
        if (dx < 0.8 - 0.2 * i) return true
      }
    }
    return false
  }
  const field: Field = (p) => {
    const y = p[1]
    if (inDoor(p[0], y)) {
      // A dark recess with a coarse stone back.
      const d = p[2] - (wz - 0.26)
      return [d, shade(theme.mortar, 1.0 + rnd(Math.round(p[0] * 8), Math.round(y * 8), 2) * 0.4)]
    }
    const row = Math.floor(y / bh)
    const shift = row % 2 ? bw / 2 : 0
    const col = Math.floor((p[0] + shift) / bw)
    const ci = ((col % cols) + cols) % cols
    const cx = col * bw + bw / 2 - shift
    const cy = row * bh + bh / 2
    const r = rnd(ci, row, 2)
    const relief = r > 0.88 ? 0.03 : r < 0.1 ? -0.025 : 0
    const brick = rbox(p, [cx, cy, wz - 0.16 + relief], [bw / 2 - 0.014, bh / 2 - 0.014, 0.14], 0.03)
    const backing = p[2] - (wz - 0.22)
    const tone = y < 0.5 && r > 0.45 ? pick(MOSS, r) : pick(theme.wall, r)
    if (brick < backing) return [brick, shade(tone, 1.4)]
    return [backing, shade(theme.mortar, 1.5)]
  }
  return sculpt(`env:wall:${theme.id}`, field, [0, 0, wz - 0.3], [P, 3.05, wz + 0.02], WALL_RES)
}

/** A pillar centred on x = 0, with a footing and a collar. */
function pillar(theme: CorridorTheme): Mesh {
  const wz = L.wallZ
  const zc = wz + 0.17
  const field: Field = (p) => {
    const shaft = rbox(p, [0, 1.5, zc], [0.27, 1.5, 0.2], 0.1)
    const foot = rbox(p, [0, 0.15, zc], [0.38, 0.15, 0.3], 0.05)
    const collar = rbox(p, [0, 2.45, zc], [0.36, 0.1, 0.29], 0.04)
    const cap = rbox(p, [0, 2.92, zc], [0.38, 0.08, 0.3], 0.03)
    const dMain = Math.min(shaft, foot, collar, cap)
    const trim = Math.min(foot, collar, cap)
    const grain = rnd(Math.round(p[0] * 30), Math.round(p[1] * 18), Math.round(p[2] * 30))
    const base = trim <= shaft ? shade(theme.pillar, 1.0) : shade(theme.pillar, 1.25)
    return [dMain, shade(base, grain > 0.86 ? 0.8 : grain < 0.1 ? 1.1 : 1)]
  }
  return sculpt(`env:pillar:${theme.id}`, field, [-0.5, 0, wz - 0.15], [0.5, 3.05, wz + 0.5], HERO_RES)
}

function barrel(): Mesh {
  const wood = [0x6a4628, 0x74502e, 0x603e22, 0x7a5632]
  const field: Field = (p) => {
    const a = Math.atan2(p[2], p[0])
    const stave = Math.floor(((a + Math.PI) / (Math.PI * 2)) * 16)
    const t = (p[1] - 0.3) / 0.3
    const bulge = 0.235 + 0.045 * (1 - t * t)
    const groove = Math.cos(a * 16) > 0.82 ? 0.008 : 0
    const hoop = Math.abs(p[1] - 0.1) < 0.03 || Math.abs(p[1] - 0.5) < 0.03
    const r = bulge - groove + (hoop ? 0.012 : 0)
    const d = Math.max(Math.hypot(p[0], p[2]) - r, Math.abs(p[1] - 0.3) - 0.3)
    return [d, hoop ? 0x3c3c40 : wood[stave % 4]]
  }
  return sculpt('env:barrel', field, [-0.35, -0.02, -0.35], [0.35, 0.62, 0.35], 72)
}

function crate(): Mesh {
  const field: Field = (p) => {
    const d = rbox(p, [0, 0.21, 0], [0.25, 0.21, 0.225], 0.03)
    const seam = Math.abs(((p[1] + 0.5) % 0.14) - 0.07) > 0.064
    const rim = Math.abs(p[0]) > 0.22 || Math.abs(p[2]) > 0.195
    return [d, seam ? 0x4a3018 : rim ? 0x6a4828 : 0x8a6038]
  }
  return sculpt('env:crate', field, [-0.3, -0.02, -0.28], [0.3, 0.46, 0.28], 72)
}

/** Meshes for one corridor period, local to the tile. */
export function tileMeshes(theme: CorridorTheme): Mesh[] {
  const P = L.period
  const wz = L.wallZ
  const out: Mesh[] = [floor(theme), wall(theme)]
  for (const px of [0, P / 2]) {
    const m = pillar(theme)
    m.position.x = px
    out.push(m)
  }
  if (theme.id === 'cellar') {
    const bay = P / 2 + P / 4
    const b1 = barrel()
    b1.position.set(bay - 0.45 + 0.25, 0, wz + 0.1 + 0.225)
    const b2 = barrel()
    b2.position.set(bay + 0.25 + 0.25, 0, wz + 0.05 + 0.225)
    const c = crate()
    c.position.set(bay - 0.15 + 0.25, 0.62, wz + 0.05 + 0.225)
    out.push(b1, b2, c)
  }
  return out
}

