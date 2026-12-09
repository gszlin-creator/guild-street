import type { BuildingId } from '../data/buildings'
import { STREET_ORDER } from '../data/buildings'
import { U, put, type Lamp, type Stamp } from './blocks'

const stone = 0x8a8176
const stoneDark = 0x5c564e
const stoneLite = 0xa89f92
const timber = 0x8a5434
const timberDark = 0x4e2e1c
const plaster = 0xe4d5bc
const plasterDim = 0xcbb892
const roof = 0x7a382e
const roofDeep = 0x4e2824
const moss = 0x3e5c3a
const ivy = 0x2f6a3c
const door = 0x4a2e1c
const iron = 0x6a6e74
const ironDark = 0x3a3e44
const cloth = 0x8d3030
const clothLite = 0xf0e2cc
const glass = 0x9eb4c0
const bottle = 0x2c6a48
const dirt = 0x3a2c1e
const snow = 0xf4f7fb
const fire = 0xff6a22

export interface Footprint {
  w: number
  d: number
  h: number
}

export const FOOT: Record<BuildingId, Footprint> = {
  guild: { w: 20, d: 12, h: 22 },
  tavern: { w: 20, d: 12, h: 24 },
  alchemist: { w: 16, d: 11, h: 20 },
  forge: { w: 16, d: 11, h: 22 },
  market: { w: 16, d: 10, h: 14 },
  shrine: { w: 14, d: 11, h: 22 },
  gate: { w: 16, d: 14, h: 18 },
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
    const w = FOOT[id].w * U + 0.35
    spots.push({ id, x, w })
    x += w + 0.85
  }
  return spots
})()

export const STREET_END = PLOTS[PLOTS.length - 1].x + PLOTS[PLOTS.length - 1].w + 8

export interface Model {
  stamps: Stamp[]
  lamps: Lamp[]
}

export function plotModel(id: BuildingId): Model {
  const foot = FOOT[id]
  const stamps: Stamp[] = []
  put(stamps, 1, 0, 1, foot.w - 2, 1, foot.d - 2, dirt, { roughness: 1 })
  put(stamps, 2, 1, 2, foot.w - 4, 1, 3, 0x2a2418, { roughness: 1 })
  put(stamps, Math.floor(foot.w / 2), 1, foot.d - 2, 1, 6, 1, timber)
  put(stamps, Math.floor(foot.w / 2) - 2, 6, foot.d - 2, 5, 3, 1, 0xcbb892)
  put(stamps, Math.floor(foot.w / 2) - 1, 7, foot.d - 1, 3, 1, 1, 0x6a5340)
  return { stamps, lamps: [] }
}

export function scaffoldModel(id: BuildingId): Model {
  const foot = FOOT[id]
  const stamps: Stamp[] = []
  const posts: [number, number][] = [
    [0, 0],
    [foot.w - 1, 0],
    [0, foot.d - 1],
    [foot.w - 1, foot.d - 1],
  ]
  for (const [x, z] of posts) put(stamps, x, 0, z, 1, foot.h, 1, 0xc2a36a, { roughness: 0.9 })
  for (const y of [Math.floor(foot.h * 0.45), foot.h - 2]) {
    put(stamps, 0, y, foot.d - 1, foot.w, 1, 1, 0xd4b483, { roughness: 0.9 })
    put(stamps, 0, y, 0, foot.w, 1, 1, 0xb8926a, { roughness: 0.9 })
  }
  return { stamps, lamps: [] }
}

function window(out: Stamp[], x: number, y: number, z: number, night: boolean): void {
  put(out, x, y, z, 2, 2, 1, timberDark)
  put(out, x + 0.45, y + 0.45, z + 0.55, 1.1, 1.1, 0.45, night ? 0xffe0b0 : glass, night
    ? { emissive: 0xffc56a, intensity: 2.4, roughness: 0.35 }
    : { roughness: 0.22, metalness: 0.04 })
}

function lantern(out: Stamp[], lamps: Lamp[], x: number, y: number, z: number): void {
  put(out, x, y, z, 1, 2, 1, timberDark)
  put(out, x, y + 2, z, 1, 1, 1, 0xfff0c8, { emissive: 0xffb050, intensity: 2.6, roughness: 0.28 })
  lamps.push({ x: x + 0.5, y: y + 2.5, z: z + 0.5, color: 0xffb060, intensity: 2.4, distance: 5.5 })
}

function pitched(out: Stamp[], x: number, y: number, z: number, w: number, d: number, color: number, winter: boolean): void {
  let i = 0
  while (w - i * 2 >= 2 && d - i * 2 >= 2 && i < 5) {
    put(out, x + i, y + i, z + i, w - i * 2, 1, d - i * 2, i % 2 === 0 ? color : roofDeep)
    i += 1
  }
  if (winter && i > 0) {
    const t = i - 1
    put(out, x + t, y + i, z + t, Math.max(2, w - t * 2), 1, Math.max(2, d - t * 2), snow, { roughness: 1, metalness: 0 })
  }
}

function shell(out: Stamp[], w: number, h: number, d: number, fill: number, trim: number): void {
  put(out, 0, 0, 0, w, 2, d, stone)
  put(out, 0, 2, 0, w, h - 2, d, fill)
  put(out, 0, 0, 0, 1, h, 1, trim)
  put(out, w - 1, 0, 0, 1, h, 1, trim)
  put(out, 0, 0, d - 1, 1, h, 1, trim)
  put(out, w - 1, 0, d - 1, 1, h, 1, trim)
  put(out, 0, h - 1, 0, w, 1, d, trim)
  put(out, 1, 2, d - 1, w - 2, 1, 1, trim)
}

function guild(level: number, night: boolean, winter: boolean): Model {
  const stamps: Stamp[] = []
  const lamps: Lamp[] = []
  const h = level >= 3 ? 18 : level >= 2 ? 15 : 13
  shell(stamps, 20, h, 12, level >= 3 ? stoneLite : plaster, timber)
  put(stamps, 8, 2, 12, 4, 6, 1, door)
  put(stamps, 9, 5, 13, 1, 1, 1, 0xe8c27a, { emissive: night ? 0xffb060 : 0x000000, intensity: 0.8 })
  window(stamps, 2, 6, 12, night)
  window(stamps, 15, 6, 12, night)
  if (level >= 2) {
    window(stamps, 2, 10, 12, night)
    window(stamps, 15, 10, 12, night)
    put(stamps, 18, 8, 10, 1, 6, 1, 0x8d3030)
  }
  if (level >= 3) {
    put(stamps, 16, h, 2, 4, 6, 4, stone)
    put(stamps, 17, h + 5, 3, 2, 2, 2, stoneLite)
    window(stamps, 17, h + 2, 6, night)
  }
  pitched(stamps, 0, h, 0, 20, 12, roof, winter)
  put(stamps, 3, h + 2, 3, 2, 4, 2, stoneDark)
  lantern(stamps, lamps, 6, 4, 13)
  put(stamps, 1, 3, 12, 1, 4, 1, ivy)
  put(stamps, 0, 2, 4, 1, 3, 2, moss)
  return { stamps, lamps }
}

function tavern(level: number, night: boolean, winter: boolean): Model {
  const stamps: Stamp[] = []
  const lamps: Lamp[] = []
  const h = level >= 3 ? 16 : 13
  shell(stamps, 20, h, 12, plaster, timberDark)
  put(stamps, 8, 2, 12, 4, 5, 1, door)
  window(stamps, 2, 5, 12, night)
  window(stamps, 15, 5, 12, night)
  if (level >= 2) {
    window(stamps, 5, 9, 12, night)
    window(stamps, 12, 9, 12, night)
    for (let i = 0; i < 10; i++) put(stamps, 5 + i, 4, 13, 1, 1, 3, i % 2 ? cloth : clothLite)
  }
  if (level >= 3) {
    put(stamps, 4, h - 4, 12, 12, 1, 2, timber)
    window(stamps, 6, h - 3, 13, night)
    window(stamps, 12, h - 3, 13, night)
  }
  pitched(stamps, 0, h, 0, 20, 12, roofDeep, winter)
  put(stamps, 14, h, 2, 3, 6, 3, stone)
  put(stamps, 15, h + 5, 3, 1, 2, 1, stoneDark)
  lantern(stamps, lamps, 5, 5, 13)
  put(stamps, 4, 7, 14, 1, 3, 1, timberDark)
  put(stamps, 18, 2, 11, 1, 5, 1, ivy)
  return { stamps, lamps }
}

function alchemist(level: number, night: boolean, winter: boolean): Model {
  const stamps: Stamp[] = []
  const lamps: Lamp[] = []
  const h = level >= 3 ? 16 : level >= 2 ? 13 : 11
  shell(stamps, 16, h, 11, plasterDim, timber)
  put(stamps, 6, 2, 11, 3, 5, 1, door)
  window(stamps, 2, 5, 11, night)
  window(stamps, 11, 5, 11, night)
  put(stamps, 12, 3, 12, 1, 2, 1, bottle, { roughness: 0.2, emissive: 0x1d5a38, intensity: 0.7 })
  put(stamps, 13, 2, 12, 1, 3, 1, 0x3a8a58, { roughness: 0.2, emissive: 0x39ff9a, intensity: 0.45 })
  put(stamps, 2, 3, 12, 1, 2, 1, 0x6a3a68, { roughness: 0.25, emissive: 0xaa66cc, intensity: 0.3 })
  if (level >= 2) {
    put(stamps, 11, h, 2, 3, 5, 3, stoneDark)
    window(stamps, 4, 9, 11, night)
  }
  if (level >= 3) {
    put(stamps, 5, h, 4, 4, 5, 4, 0x1c3a30, { emissive: 0x1a6a44, intensity: 0.35, roughness: 0.3 })
    put(stamps, 6, h + 5, 5, 2, 2, 2, 0x8fd0a8, { emissive: 0x46ffb0, intensity: 0.8, roughness: 0.15 })
  }
  pitched(stamps, 0, h, 0, 16, 11, 0x3d4038, winter)
  lantern(stamps, lamps, 4, 4, 12)
  return { stamps, lamps }
}

function forge(level: number, night: boolean, winter: boolean): Model {
  const stamps: Stamp[] = []
  const lamps: Lamp[] = []
  const h = level >= 3 ? 12 : level >= 2 ? 9 : 7
  put(stamps, 0, 0, 0, 16, 3, 11, stoneDark)
  put(stamps, 1, 3, 1, 14, h - 3, 9, level >= 3 ? stone : stoneLite)
  put(stamps, 5, 3, 10, 5, 4, 1, 0x2a2420)
  put(stamps, 6, 3, 11, 3, 3, 1, fire, { emissive: 0xff4a10, intensity: night ? 3.1 : 2.2, roughness: 0.4 })
  lamps.push({ x: 7.5, y: 5, z: 11.5, color: 0xff6a2a, intensity: 7, distance: 7 })
  put(stamps, 2, 3, 11, 2, 1, 2, ironDark, { metalness: 0.45, roughness: 0.35 })
  put(stamps, 11, h, 2, 4, level >= 2 ? 8 : 5, 4, stone)
  put(stamps, 12, h + (level >= 2 ? 8 : 5), 3, 2, 2, 2, stoneDark)
  if (level >= 2) pitched(stamps, 0, h, 0, 12, 11, roofDeep, winter)
  if (level >= 3) {
    put(stamps, 1, 6, 11, 2, 2, 1, fire, { emissive: 0xff6a22, intensity: 1.4 })
    window(stamps, 1, 6, 10, true)
  }
  put(stamps, 13, 3, 8, 2, 2, 2, 0x2a2e28)
  return { stamps, lamps }
}

function market(level: number, night: boolean, winter: boolean): Model {
  const stamps: Stamp[] = []
  const lamps: Lamp[] = []
  put(stamps, 0, 0, 0, 16, 2, 10, timberDark)
  put(stamps, 1, 2, 2, 14, 3, 6, plaster)
  put(stamps, 0, 5, 1, 1, 6, 1, timber)
  put(stamps, 15, 5, 1, 1, 6, 1, timber)
  const awningW = level >= 3 ? 16 : 12
  for (let i = 0; i < awningW; i++) put(stamps, i, 8, 6, 1, 1, 4, i % 2 ? cloth : clothLite)
  if (winter) put(stamps, 0, 9, 6, awningW, 1, 4, snow, { roughness: 1 })
  put(stamps, 2, 3, 8, 1, 2, 1, bottle, { roughness: 0.2, emissive: 0x143828, intensity: 0.4 })
  put(stamps, 4, 3, 8, 1, 2, 1, 0x8a3038, { roughness: 0.25 })
  put(stamps, 6, 3, 8, 1, 3, 1, 0x245a38, { roughness: 0.2, emissive: night ? 0x143020 : 0x000000, intensity: 0.5 })
  put(stamps, 8, 2, 7, 2, 2, 2, 0x6a4a30)
  if (level >= 2) {
    put(stamps, 11, 2, 4, 3, 3, 3, timber)
    put(stamps, 12, 5, 5, 1, 1, 1, 0xc4a15a, { metalness: 0.4, roughness: 0.4 })
  }
  if (level >= 3) {
    for (let i = 0; i < 8; i++) put(stamps, 8 + i, 10, 2, 1, 1, 3, i % 2 ? clothLite : cloth)
    put(stamps, 9, 6, 8, 1, 2, 1, bottle, { roughness: 0.2 })
  }
  lantern(stamps, lamps, 1, 3, 9)
  return { stamps, lamps }
}

function shrine(level: number, night: boolean, winter: boolean): Model {
  const stamps: Stamp[] = []
  const lamps: Lamp[] = []
  const h = level >= 2 ? 16 : 11
  put(stamps, 1, 0, 1, 12, 2, 9, stoneDark)
  put(stamps, 2, 2, 2, 10, h - 2, 7, stone)
  put(stamps, 4, 2, 9, 6, h - 4, 2, stoneLite)
  put(stamps, 5, 4, 11, 4, 5, 1, 0x241c18)
  put(stamps, 6, 5, 12, 1, 2, 1, 0xffe2a8, { emissive: 0xffb050, intensity: night ? 2 : 1.1, roughness: 0.4 })
  lamps.push({ x: 6.5, y: 6, z: 12.2, color: 0xffc080, intensity: 5, distance: 6 })
  put(stamps, 1, 3, 6, 1, 3, 2, moss)
  put(stamps, 12, 2, 4, 1, 4, 2, ivy)
  pitched(stamps, 2, h, 2, 10, 8, stoneDark, winter)
  if (level >= 2) {
    put(stamps, 5, h + 3, 4, 4, 5, 3, stoneLite)
    put(stamps, 6, h + 8, 5, 2, 3, 2, stone)
    put(stamps, 6, 3, 12, 1, 1, 1, 0xffe2a8, { emissive: 0xffb050, intensity: 1.2 })
  }
  return { stamps, lamps }
}

function gate(night: boolean, winter: boolean): Model {
  const stamps: Stamp[] = []
  const lamps: Lamp[] = []
  put(stamps, 0, 0, 2, 16, 3, 10, stoneDark)
  put(stamps, 1, 3, 3, 4, 10, 6, stone)
  put(stamps, 11, 3, 3, 4, 10, 6, stone)
  put(stamps, 4, 11, 3, 8, 2, 6, stoneLite)
  put(stamps, 5, 3, 8, 6, 8, 1, ironDark, { metalness: 0.55, roughness: 0.35 })
  put(stamps, 6, 4, 9, 1, 6, 1, iron, { metalness: 0.6, roughness: 0.3 })
  put(stamps, 9, 4, 9, 1, 6, 1, iron, { metalness: 0.6, roughness: 0.3 })
  for (let i = 0; i < 7; i++) put(stamps, 4, -i, 12 + i * 2, 8, 1, 2, i % 2 ? stone : stoneLite)
  put(stamps, 4, -6, 24, 8, 1, 3, 0x1a1816)
  pitched(stamps, 1, 13, 3, 14, 8, roofDeep, winter)
  lantern(stamps, lamps, 1, 6, 10)
  lantern(stamps, lamps, 14, 6, 10)
  if (night) put(stamps, 7, 8, 9, 2, 1, 1, 0xffe2b0, { emissive: 0xffb060, intensity: 1.2 })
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
