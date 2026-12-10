import type { BuildingId } from '../data/buildings'
import { STREET_ORDER } from '../data/buildings'
import { U, put, type Lamp, type Stamp } from './blocks'
import { RENDER } from './config'

const stone = [0x7a7268, 0x6a635a, 0x8c8478, 0x5e5850, 0x968e84]
const plaster = [0xeadcc4, 0xf3e7d2, 0xddc9aa, 0xf7efe2, 0xd2bea0]
const timber = [0x6a3c24, 0x5a3018, 0x7a4a2e, 0x4a2814, 0x8a5434]
const roofC = [0x8c4034, 0x7a3428, 0x9a4c3a, 0x6a2c24, 0xa45640]
const dirt = [0x4a3424, 0x3d2a1c, 0x5a4030]
const glass = 0xb7c8d4
const fire = 0xff6a22

export interface Footprint {
  w: number
  d: number
  h: number
}

export const FOOT: Record<BuildingId, Footprint> = {
  guild: { w: 22, d: 14, h: 26 },
  tavern: { w: 28, d: 14, h: 28 },
  alchemist: { w: 18, d: 12, h: 24 },
  forge: { w: 18, d: 12, h: 24 },
  market: { w: 18, d: 12, h: 16 },
  shrine: { w: 16, d: 12, h: 24 },
  gate: { w: 18, d: 16, h: 20 },
}

export interface PlotSpot {
  id: BuildingId
  x: number
  w: number
}

export const PLOTS: PlotSpot[] = (() => {
  const spots: PlotSpot[] = []
  let x = 0
  for (const id of STREET_ORDER) {
    const w = FOOT[id].w * U + 0.2
    spots.push({ id, x, w })
    x += w + 0.7
    // Leave room for the canal and the mill beside it (canal.ts).
    if (id === RENDER.canal.after) x += RENDER.canal.gap
  }
  return spots
})()

/** The canal's banks in world x: it runs in the gap after RENDER.canal.after. */
export const CANAL = (() => {
  const plot = PLOTS.find((spot) => spot.id === RENDER.canal.after) ?? PLOTS[0]
  const x0 = plot.x + plot.w + 0.35 + RENDER.canal.bankPad
  return { x0, x1: x0 + RENDER.canal.width, gapEnd: plot.x + plot.w + 0.7 + RENDER.canal.gap }
})()

export const STREET_END = PLOTS[PLOTS.length - 1].x + PLOTS[PLOTS.length - 1].w + 8

export interface Model {
  stamps: Stamp[]
  lamps: Lamp[]
}

function pick(palette: number[], x: number, y: number, z: number): number {
  const n = Math.abs(Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453)
  const f = n - Math.floor(n)
  return palette[Math.floor(f * palette.length) % palette.length]
}

/** Small bricks with a gap and a running bond, so a wall is not one flat box. */
function bricks(
  out: Stamp[],
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  palette: number[],
  extra: Partial<Stamp> = {},
  step = 1,
): void {
  const size = step * 0.94
  const cols = Math.max(1, Math.round(w / step))
  const rows = Math.max(1, Math.round(h / step))
  const deep = Math.max(1, Math.round(d / step))
  for (let iy = 0; iy < rows; iy++) {
    const shift = iy % 2 === 0 ? 0 : step * 0.45
    for (let ix = 0; ix < cols; ix++) {
      for (let iz = 0; iz < deep; iz++) {
        const px = x + ix * step + shift
        if (px > x + w - size * 0.45) continue
        put(out, px, y + iy * step, z + iz * step, size, size * 0.9, Math.min(size, d - iz * step), pick(palette, px, iy, iz), extra)
      }
    }
  }
}

function beam(out: Stamp[], x: number, y: number, z: number, w: number, h: number, d: number): void {
  put(out, x, y, z, w, h, d, 0x4a2816, { roughness: 0.7 })
}

function windowAt(out: Stamp[], x: number, y: number, z: number, night: boolean): void {
  beam(out, x, y, z, 2, 2.4, 0.4)
  put(out, x + 0.35, y + 0.35, z + 0.25, 1.3, 1.7, 0.25, night ? 0xffe2b0 : glass, night
    ? { emissive: 0xffc56a, intensity: 2.5, roughness: 0.3 }
    : { roughness: 0.18, metalness: 0.08 })
}

function lantern(out: Stamp[], lamps: Lamp[], x: number, y: number, z: number): void {
  beam(out, x, y, z, 0.4, 1.6, 0.4)
  put(out, x - 0.15, y + 1.5, z - 0.15, 0.7, 0.8, 0.7, 0xfff1c4, { emissive: 0xffb050, intensity: 2.8, roughness: 0.25 })
  lamps.push({ x: x + 0.2, y: y + 1.9, z: z + 0.2, color: 0xffb060, intensity: 5, distance: 7 })
}

function chimney(out: Stamp[], x: number, y: number, z: number, h: number): void {
  bricks(out, x, y, z, 2.2, h, 2.2, stone)
  put(out, x - 0.2, y + h, z - 0.2, 2.6, 0.4, 2.6, 0x4e4842)
}

function roof(out: Stamp[], x: number, y: number, z: number, w: number, d: number, winter: boolean): void {
  let i = 0
  while (w - i > 3 && d - i > 3 && i < 8) {
    bricks(out, x + i * 0.45 - 0.4, y + i * 0.45, z + i * 0.35 - 0.3, w - i * 0.9 + 0.8, 0.55, d - i * 0.7 + 0.6, i % 2 ? roofC : [0x6e3028, 0x8a4034, 0x5a2820])
    i += 1
  }
  if (winter) put(out, x + 1, y + i * 0.45, z + 1, Math.max(2, w - 3), 0.4, Math.max(2, d - 3), 0xf4f7fb, { roughness: 0.95 })
}

function doorArch(out: Stamp[], x: number, y: number, z: number): void {
  beam(out, x, y, z, 0.45, 5, 0.5)
  beam(out, x + 3.1, y, z, 0.45, 5, 0.5)
  beam(out, x, y + 4.6, z, 3.6, 0.45, 0.5)
  put(out, x + 0.7, y + 4.2, z, 0.7, 0.45, 0.45, 0x5a4634)
  put(out, x + 2.2, y + 4.2, z, 0.7, 0.45, 0.45, 0x5a4634)
  put(out, x + 0.5, y, z + 0.1, 2.6, 4.2, 0.15, 0x3a2416)
}

function shell(out: Stamp[], w: number, h: number, d: number, upper: number[]): void {
  bricks(out, 0, 0, d - 0.7, w, 4, 0.7, stone, {}, 1)
  bricks(out, 0, 0, 0, 0.7, 4, d, stone)
  bricks(out, w - 0.7, 0, 0, 0.7, 4, d, stone)
  bricks(out, 0, 4, d - 0.7, w, h - 4, 0.7, upper, {}, 1)
  bricks(out, 0, 4, 0, 0.7, h - 4, d, upper)
  bricks(out, w - 0.7, 4, 0, 0.7, h - 4, d, upper)
  for (const x of [0.2, w * 0.33, w * 0.66, w - 0.8]) beam(out, x, 4, d - 0.15, 0.45, h - 4, 0.4)
  for (const y of [4, h * 0.62, h - 1]) beam(out, 0, y, d - 0.1, w, 0.38, 0.38)
}

function props(out: Stamp[], w: number, d: number): void {
  bricks(out, 1, 0, d + 0.2, 1.3, 1.5, 1.3, timber)
  put(out, 1.15, 1.4, d + 0.35, 1, 0.3, 1, 0x6a4630)
  bricks(out, w - 2.6, 0, d + 0.4, 1.4, 1.1, 1.4, [0x6a5340, 0x5a4634, 0x7a6048])
}

export function plotModel(id: BuildingId): Model {
  const foot = FOOT[id]
  const stamps: Stamp[] = []
  bricks(stamps, 0, 0, 0, foot.w, 0.6, foot.d, dirt)
  bricks(stamps, 1, 0.4, 1, foot.w - 2, 0.5, 4, [0x2a2418, 0x3a2c20])
  const post = foot.w * 0.5
  beam(stamps, post, 0.6, foot.d - 2, 0.4, 5, 0.4)
  put(stamps, post - 1.6, 4.6, foot.d - 2.1, 3.6, 2.2, 0.25, 0xe7d3a8)
  beam(stamps, post - 1.7, 4.4, foot.d - 2.15, 3.8, 0.2, 0.3)
  beam(stamps, post - 1.7, 6.6, foot.d - 2.15, 3.8, 0.2, 0.3)
  return { stamps, lamps: [] }
}

export function scaffoldModel(id: BuildingId): Model {
  const foot = FOOT[id]
  const stamps: Stamp[] = []
  for (const [x, z] of [[0, 0], [foot.w - 0.4, 0], [0, foot.d - 0.4], [foot.w - 0.4, foot.d - 0.4]] as const) {
    beam(stamps, x, 0, z, 0.35, foot.h * 0.7, 0.35)
  }
  beam(stamps, 0, foot.h * 0.35, foot.d - 0.3, foot.w, 0.3, 0.3)
  beam(stamps, 0, foot.h * 0.6, foot.d - 0.3, foot.w, 0.3, 0.3)
  return { stamps, lamps: [] }
}

function house(
  w: number,
  d: number,
  floors: number,
  night: boolean,
  winter: boolean,
  lamps: Lamp[],
  upper: number[],
): Stamp[] {
  const stamps: Stamp[] = []
  const h = 12 + floors * 6
  shell(stamps, w, h, d, upper)
  doorArch(stamps, w * 0.5 - 1.8, 0.4, d - 0.05)
  windowAt(stamps, 2, 5.5, d - 0.1, night)
  windowAt(stamps, w - 4.5, 5.5, d - 0.1, night)
  if (floors >= 2) {
    windowAt(stamps, 2, 10.5, d - 0.1, night)
    windowAt(stamps, w - 4.5, 10.5, d - 0.1, night)
  }
  roof(stamps, 0, h, 0, w, d, winter)
  chimney(stamps, w - 4, h, 2, floors >= 2 ? 5 : 3.5)
  lantern(stamps, lamps, w * 0.5 - 2.6, 3.2, d + 0.2)
  props(stamps, w, d)
  return stamps
}

function guild(level: number, night: boolean, winter: boolean): Model {
  const lamps: Lamp[] = []
  const stamps = house(22, 14, level >= 3 ? 3 : level, night, winter, lamps, level >= 3 ? stone : plaster)
  if (level >= 2) {
    bricks(stamps, 18, 8, 12, 1, 6, 0.4, [0x8d3030, 0xa33c38])
  }
  return { stamps, lamps }
}

function tavern(level: number, night: boolean, winter: boolean): Model {
  const lamps: Lamp[] = []
  const stamps = house(22, 14, level, night, winter, lamps, plaster)
  beam(stamps, 3.2, 7.2, 14.2, 0.3, 0.3, 1.4)
  put(stamps, 2.2, 6.2, 15.2, 3.4, 2.1, 0.18, 0x3a2618)
  if (level >= 2) {
    for (let i = 0; i < 8; i++) put(stamps, 4 + i * 1.1, 4.2, 14.3, 1, 0.35, 2.4, i % 2 ? 0x8d3030 : 0xf0e2cc)
  }
  return { stamps, lamps }
}

function alchemist(level: number, night: boolean, winter: boolean): Model {
  const lamps: Lamp[] = []
  const stamps = house(18, 12, level, night, winter, lamps, [0xd8c8a4, 0xcbb892, 0xe6d6b4])
  put(stamps, 13, 3, 12.2, 0.6, 1.4, 0.5, 0x2c6a48, { emissive: 0x1d5a38, intensity: 0.8, roughness: 0.2 })
  put(stamps, 14.2, 2.6, 12.2, 0.6, 1.8, 0.5, 0x3a8a58, { emissive: 0x39ff9a, intensity: 0.7, roughness: 0.2 })
  if (level >= 3) put(stamps, 7, 16, 5, 2, 2, 2, 0x8fd0a8, { emissive: 0x46ffb0, intensity: 1.1, roughness: 0.2 })
  return { stamps, lamps }
}

function forge(level: number, night: boolean, winter: boolean): Model {
  const stamps: Stamp[] = []
  const lamps: Lamp[] = []
  const h = 7 + level * 3
  bricks(stamps, 0, 0, 11.2, 18, h, 0.8, stone, {}, 0.5)
  bricks(stamps, 0, 0, 0, 0.8, h, 12, stone)
  bricks(stamps, 17.2, 0, 0, 0.8, h, 12, stone)
  put(stamps, 5.5, 1.5, 11.2, 6, 4.5, 0.4, 0x1a1614)
  put(stamps, 6.4, 2, 11.5, 4.2, 3.2, 0.3, fire, { emissive: 0xff4a10, intensity: night ? 3.2 : 2.4, roughness: 0.4 })
  lamps.push({ x: 8.5, y: 4, z: 12, color: 0xff6a2a, intensity: 12, distance: 9 })
  chimney(stamps, 12, h, 2, 6 + level)
  if (level >= 2) roof(stamps, 0, h, 0, 12, 12, winter)
  put(stamps, 2, 1.2, 12, 1.6, 0.8, 1.2, 0x3a3e44, { metalness: 0.5, roughness: 0.35 })
  props(stamps, 18, 12)
  return { stamps, lamps }
}

function market(level: number, night: boolean, winter: boolean): Model {
  const stamps: Stamp[] = []
  const lamps: Lamp[] = []
  bricks(stamps, 0, 0, 0, 18, 2, 10, timber)
  bricks(stamps, 1, 2, 2, 16, 3, 6, plaster)
  beam(stamps, 0.4, 2, 8, 0.4, 6, 0.4)
  beam(stamps, 17.2, 2, 8, 0.4, 6, 0.4)
  const awning = level >= 3 ? 16 : 12
  for (let i = 0; i < awning; i++) put(stamps, 1 + i, 6.2, 7, 0.95, 0.4, 4, i % 2 ? 0x8d3030 : 0xf3e6d0)
  if (winter) put(stamps, 1, 6.6, 7, awning, 0.25, 4, 0xf7fbff, { roughness: 1 })
  put(stamps, 3, 3, 8.2, 0.5, 1.4, 0.45, 0x2c6a48, { roughness: 0.2, emissive: 0x143828, intensity: night ? 0.9 : 0.35 })
  put(stamps, 4.2, 3, 8.2, 0.5, 1.6, 0.45, 0x8a3038, { roughness: 0.25 })
  put(stamps, 5.4, 2.8, 8.2, 0.5, 1.8, 0.45, 0x245a38, { roughness: 0.2 })
  bricks(stamps, 12, 2, 5, 2.2, 2, 2.2, timber)
  lantern(stamps, lamps, 1.2, 2.2, 9)
  if (level >= 2) props(stamps, 18, 10)
  return { stamps, lamps }
}

function shrine(level: number, night: boolean, winter: boolean): Model {
  const stamps: Stamp[] = []
  const lamps: Lamp[] = []
  const h = level >= 2 ? 16 : 11
  bricks(stamps, 1, 0, 10, 14, h, 0.8, stone, {}, 0.5)
  bricks(stamps, 1, 0, 1, 0.8, h, 10, stone)
  bricks(stamps, 14.2, 0, 1, 0.8, h, 10, stone)
  doorArch(stamps, 6, 0.4, 10.2)
  put(stamps, 7.4, 3.2, 11.2, 0.8, 1.4, 0.3, 0xffe2a8, { emissive: 0xffb050, intensity: night ? 2.2 : 1.2 })
  lamps.push({ x: 7.8, y: 4, z: 11.5, color: 0xffc080, intensity: 4, distance: 6 })
  roof(stamps, 1, h, 1, 14, 10, winter)
  if (level >= 2) chimney(stamps, 6, h, 4, 5)
  return { stamps, lamps }
}

function gate(night: boolean, winter: boolean): Model {
  const stamps: Stamp[] = []
  const lamps: Lamp[] = []
  bricks(stamps, 0, 0, 2, 5, 12, 8, stone)
  bricks(stamps, 13, 0, 2, 5, 12, 8, stone)
  bricks(stamps, 4, 10, 2, 10, 2.2, 8, stone)
  beam(stamps, 6, 1, 9, 0.35, 8, 0.35)
  beam(stamps, 11.6, 1, 9, 0.35, 8, 0.35)
  beam(stamps, 6, 5, 9, 6, 0.3, 0.3)
  for (let i = 0; i < 7; i++) bricks(stamps, 4, -i * 0.7, 11 + i * 1.5, 10, 0.6, 1.6, i % 2 ? stone : [0x8a8278, 0x6e675e])
  put(stamps, 4, -4.6, 21, 10, 0.4, 2, 0x1a1816)
  roof(stamps, 1, 12, 2, 16, 8, winter)
  lantern(stamps, lamps, 1.2, 6, 9)
  lantern(stamps, lamps, 16, 6, 9)
  if (night) put(stamps, 8, 8, 9.2, 1.4, 0.6, 0.3, 0xffe2b0, { emissive: 0xffb060, intensity: 1.6 })
  return { stamps, lamps }
}

export function buildingModel(id: BuildingId, level: number, night: boolean, winter: boolean): Model {
  if (level <= 0) return plotModel(id)
  if (id === 'guild') return guild(level, night, winter)
  if (id === 'tavern') return tavern(level, night, winter)
  if (id === 'alchemist') return alchemist(level, night, winter)
  if (id === 'forge') return forge(level, night, winter)
  if (id === 'market') return market(level, night, winter)
  if (id === 'shrine') return shrine(level, night, winter)
  return gate(night, winter)
}
