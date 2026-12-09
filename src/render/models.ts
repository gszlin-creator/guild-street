import type { BuildingId } from '../data/buildings'
import type { SeasonId } from '../data/weather'
import { PAL } from './palette'
import { box, roof, shade, type Voxel } from './voxel'

export interface Built {
  voxels: Voxel[]
  /** Chimney mouth, in voxel coordinates. */
  chimney?: { x: number; y: number }
  /** Where the inn name is painted. */
  sign?: { x: number; y: number }
}

export function buildingModel(id: BuildingId, level: number, season: SeasonId): Built {
  if (id === 'guild') return guild(level, season)
  if (id === 'tavern') return tavern(level, season)
  if (id === 'forge') return forge(level, season)
  if (id === 'market') return market(level, season)
  if (id === 'gate') return gate(season)
  return plot(id === 'alchemist' ? 'Alchemist' : 'Shrine', season)
}

function snowCap(v: Voxel[], season: SeasonId): void {
  if (season !== 'winter') return
  const tops = new Map<string, number>()
  for (const voxel of v) {
    const key = `${voxel.x}:${voxel.z}`
    tops.set(key, Math.max(tops.get(key) ?? -1, voxel.y))
  }
  for (const [key, y] of tops) {
    if (y < 6) continue
    const [x, z] = key.split(':').map(Number)
    v.push({ x, y: y + 1, z, rgb: PAL.snow })
  }
}

function lantern(v: Voxel[], x: number, y: number, z: number): void {
  box(v, x, y, z, 1, 2, 1, PAL.timberDark)
  box(v, x, y + 2, z, 1, 1, 1, PAL.window, true)
  box(v, x, y + 3, z, 1, 1, 1, PAL.timberDark)
}

function guild(level: number, season: SeasonId): Built {
  const v: Voxel[] = []
  const w = level >= 2 ? 16 : 14
  const wallH = level >= 3 ? 10 : level >= 2 ? 8 : 7
  box(v, 0, 0, 0, w, 2, 4, PAL.stoneDark)
  box(v, 0, 2, 0, w, wallH - 2, 4, level >= 2 ? PAL.plaster : PAL.timber)
  box(v, 0, 2, 0, 1, wallH - 2, 4, PAL.beam)
  box(v, w - 1, 2, 0, 1, wallH - 2, 4, PAL.beam)
  roof(v, -1, wallH, 0, w + 2, 5, PAL.roof)
  box(v, 2, 0, 3, 2, 4, 1, PAL.door)
  lantern(v, 1, 3, 4)
  box(v, w - 5, 4, 3, 2, 2, 1, PAL.window, true)
  if (level >= 2) {
    box(v, 6, 5, 3, 2, 2, 1, PAL.window, true)
    box(v, w - 3, wallH, 1, 2, 4, 2, PAL.stone)
    lantern(v, w - 2, 3, 4)
  }
  if (level >= 3) {
    box(v, 4, wallH - 3, 3, 2, 2, 1, PAL.window, true)
    box(v, 8, wallH - 3, 3, 2, 2, 1, PAL.window, true)
    box(v, 3, wallH + 3, 2, 1, 3, 1, PAL.banner)
  } else {
    box(v, 5, wallH - 1, 3, 1, 3, 1, PAL.banner)
  }
  if (season === 'autumn') box(v, 0, 0, 4, 2, 1, 1, PAL.autumn)
  if (season === 'spring') box(v, w - 2, 0, 4, 2, 1, 1, PAL.blossom)
  snowCap(v, season)
  return { voxels: v, sign: { x: 6, y: 3 }, chimney: level >= 2 ? { x: w - 2, y: wallH + 4 } : undefined }
}

function tavern(level: number, season: SeasonId): Built {
  const v: Voxel[] = []
  const w = level >= 3 ? 16 : 14
  const h = level >= 3 ? 11 : level >= 2 ? 9 : 7
  box(v, 0, 0, 0, w, h, 4, PAL.timberDark)
  box(v, 1, 1, 1, w - 2, h - 2, 3, PAL.timber)
  roof(v, -1, h, 0, w + 2, 5, level >= 2 ? PAL.roofDeep : PAL.roof)
  const windows = level >= 3 ? [2, 6, 10] : level >= 2 ? [3, 8] : [4]
  for (const x of windows) {
    box(v, x, 3, 3, 2, 2, 1, PAL.window, true)
    if (level >= 3) box(v, x, 7, 3, 2, 2, 1, PAL.window, true)
  }
  box(v, 1, 0, 3, 2, 3, 1, PAL.door)
  lantern(v, 0, 2, 4)
  box(v, w - 3, h, 1, 2, 3, 2, PAL.stone)
  box(v, w - 4, 0, 4, 3, 1, 2, PAL.wood)
  box(v, w - 5, 1, 5, 1, 2, 1, PAL.goblin)
  box(v, w - 2, 1, 5, 1, 2, 1, PAL.badger)
  if (season === 'winter') box(v, 2, 0, 4, 3, 1, 1, PAL.snow)
  snowCap(v, season)
  return { voxels: v, chimney: { x: w - 2, y: h + 3 }, sign: { x: 5, y: h - 2 } }
}

function forge(level: number, season: SeasonId): Built {
  const v: Voxel[] = []
  if (level <= 0) {
    box(v, 1, 0, 1, 1, 4, 1, PAL.wood)
    box(v, 8, 0, 1, 1, 4, 1, PAL.wood)
    box(v, 1, 3, 1, 8, 1, 1, PAL.wood)
    lantern(v, 4, 0, 3)
    box(v, 3, 1, 2, 3, 2, 1, PAL.timber)
    return { voxels: v, sign: { x: 3, y: 4 } }
  }
  const stack = level >= 3 ? 14 : level >= 2 ? 11 : 8
  box(v, 0, 0, 0, 10, 4, 4, PAL.stoneDark)
  box(v, 1, 1, 2, 3, 2, 2, PAL.fire, true)
  box(v, 2, 2, 3, 1, 1, 1, PAL.ember, true)
  box(v, 7, 0, 1, 3, stack, 3, PAL.stone)
  box(v, 8, stack, 2, 1, 2, 1, PAL.stoneDark)
  if (level >= 2) {
    roof(v, 0, 4, 0, 8, 5, PAL.roof)
    box(v, 0, 2, 3, 2, 2, 1, PAL.iron)
  }
  if (level >= 3) {
    box(v, 4, 1, 3, 2, 2, 1, PAL.fire, true)
    box(v, 10, 0, 1, 2, 6, 2, PAL.stoneDark)
  }
  if (season === 'winter') box(v, 8, stack + 2, 2, 1, 1, 1, PAL.snow)
  return { voxels: v, chimney: { x: 8, y: stack + 2 } }
}

function market(level: number, season: SeasonId): Built {
  const v: Voxel[] = []
  const stalls = level >= 3 ? 2 : 1
  for (let i = 0; i < stalls; i++) {
    const x = i * 8
    box(v, x, 0, 1, 1, 5, 1, PAL.wood)
    box(v, x + 5, 0, 1, 1, 5, 1, PAL.wood)
    box(v, x, 4, 1, 6, 1, 3, i === 0 ? PAL.awning : PAL.cloth)
    box(v, x + 1, 1, 2, 4, 2, 2, PAL.stall)
    box(v, x + 1, 3, 3, 1, 1, 1, PAL.amber)
  }
  if (level >= 2) {
    box(v, 6, 0, 3, 2, 2, 2, PAL.wood)
    box(v, 7, 2, 4, 1, 1, 1, PAL.leaf)
  }
  lantern(v, 0, 0, 4)
  if (season === 'summer') box(v, 3, 5, 2, 2, 1, 1, PAL.blossom)
  if (season === 'autumn') box(v, 2, 0, 4, 2, 1, 1, PAL.autumn)
  return { voxels: v, sign: { x: 2, y: 6 } }
}

function gate(season: SeasonId): Built {
  const v: Voxel[] = []
  box(v, 0, 0, 0, 3, 12, 3, PAL.stoneDark)
  box(v, 9, 0, 0, 3, 12, 3, PAL.stoneDark)
  box(v, 0, 10, 0, 12, 2, 3, PAL.stone)
  box(v, 3, 11, 1, 6, 2, 2, PAL.stoneDark)
  box(v, 1, 6, 2, 1, 1, 1, PAL.window, true)
  box(v, 10, 6, 2, 1, 1, 1, PAL.window, true)
  box(v, 2, 3, 2, 1, 2, 1, PAL.vine)
  box(v, 9, 8, 2, 2, 2, 1, PAL.moss)
  if (season === 'winter') box(v, 0, 12, 1, 12, 1, 2, PAL.snow)
  if (season === 'autumn') box(v, 4, 0, 3, 4, 1, 1, PAL.autumn)
  return { voxels: v }
}

function plot(label: string, season: SeasonId): Built {
  const v: Voxel[] = []
  void label
  box(v, 1, 0, 1, 1, 4, 1, PAL.wood)
  box(v, 8, 0, 1, 1, 4, 1, PAL.wood)
  box(v, 1, 3, 1, 8, 1, 1, PAL.wood)
  box(v, 3, 1, 2, 4, 2, 1, PAL.timber)
  lantern(v, 4, 0, 3)
  if (season === 'spring') box(v, 0, 0, 2, 2, 1, 1, PAL.moss)
  if (season === 'winter') box(v, 1, 4, 1, 8, 1, 1, PAL.snow)
  return { voxels: v, sign: { x: 3, y: 5 } }
}

export function scaffoldVoxels(w: number, h: number): Voxel[] {
  const v: Voxel[] = []
  const wood = shade(PAL.wood, 0.9)
  for (let y = 0; y < h; y += 3) box(v, 0, y, 5, w, 1, 1, wood)
  for (let x = 0; x < w; x += 3) box(v, x, 0, 5, 1, h, 1, wood)
  return v
}
