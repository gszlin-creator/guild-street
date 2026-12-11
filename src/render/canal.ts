import { Group } from 'three'
import { put, U, type Stamp } from './blocks'
import { CANAL, PLOTS } from './buildings'
import { RENDER } from './config'
import { hash } from './hash'
import { archModel, archOn } from './arch'
import { instantiate } from './modelFiles'
import { createWater, type Water } from './water'

/**
 * The canal: it runs from the foreground back past the street, under a stone
 * bridge that carries the street, and on past a watermill whose wheel turns in
 * the current. The mill is scenery for now. It is a .vox from build_town.py
 * (`mill-1`), so it can become a plot later.
 */

export const MILL_FILE = 'buildings/mill-1.vox'
export const WHEEL_FILE = 'buildings/mill-wheel.vox'

/** A box in world units, as a stamp. */
function box(out: Stamp[], x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, color: number): void {
  put(out, x0 / U, y0 / U, z0 / U, (x1 - x0) / U, (y1 - y0) / U, (z1 - z0) / U, color, { roughness: 1 })
}

function stoneTone(a: number, b: number): number {
  const stones = RENDER.canal.stone
  return stones[Math.floor(hash(a, b) * stones.length) % stones.length]
}

/** True when world x is over the open water of the canal. */
export function overCanal(x: number): boolean {
  return x > CANAL.x0 - 0.05 && x < CANAL.x1 + 0.05
}

/** True when (x, z) is on the bridge deck. */
export function onBridge(x: number, z: number): boolean {
  const spec = RENDER.canal
  return overCanal(x) && z > spec.bridgeZ0 && z < spec.bridgeZ1
}

/** Banks, bed, the bridge with its arches and parapets. Stamps, in block units. */
export function canalStamps(): Stamp[] {
  const spec = RENDER.canal
  const out: Stamp[] = []
  const { x0, x1 } = CANAL
  out.push(...raceStamps())
  box(out, x0 - 0.3, spec.bedY - 0.2, spec.far, x1 + 0.3, spec.bedY, spec.near, spec.bed)
  // Bank walls: coursed stone from the bed to the street, with a coping of bigger blocks.
  for (const [wx0, wx1, side] of [[x0 - 0.3, x0, 0], [x1, x1 + 0.3, 1]] as const) {
    box(out, wx0, spec.bedY, spec.far, wx1, -0.02, spec.near, spec.wall)
    let n = 0
    for (let z = spec.far; z < spec.near; n++) {
      const len = 0.28 + hash(n, side + 4) * 0.22
      for (let y = spec.waterY + 0.04; y < -0.08; y += 0.12) {
        const inset = hash(n * 7 + y * 10, side) * 0.02
        const face = side ? x1 : x0
        const dir = side ? 1 : -1
        box(out, Math.min(face, face - dir * (0.03 - inset)), y, z + (Math.round(y * 10) % 2) * 0.1, Math.max(face, face - dir * (0.03 - inset)), y + 0.1, z + len - 0.02, stoneTone(n, Math.round(y * 50)))
      }
      box(out, wx0 - (side ? 0 : 0.04), -0.02, z, wx1 + (side ? 0.04 : 0), 0.06, z + len - 0.03, stoneTone(n + 99, side))
      z += len
    }
  }
  // The bridge deck, then its arched faces front and back.
  const cx = (x0 + x1) / 2
  const half = (x1 - x0) / 2 + 0.3
  box(out, x0 - 0.35, spec.deckY - 0.22, spec.bridgeZ0, x1 + 0.35, spec.deckY, spec.bridgeZ1, spec.wall)
  for (let z = spec.bridgeZ0 + 0.05, row = 0; z < spec.bridgeZ1 - 0.05; z += 0.2, row++) {
    for (let x = x0 - 0.3 + (row % 2) * 0.12; x < x1 + 0.3; x += 0.26) {
      const top = spec.deckY + Math.max(0, spec.hump * (1 - ((x + 0.12 - cx) / half) ** 2))
      box(out, x, spec.deckY, z, Math.min(x + 0.23, x1 + 0.35), top + 0.04, z + 0.17, stoneTone(row * 31, Math.round(x * 40)))
    }
  }
  for (const face of [spec.bridgeZ0, spec.bridgeZ1 - 0.18]) {
    const rise = spec.deckY - spec.waterY
    for (let y = spec.waterY - 0.1, row = 0; y < spec.deckY - 0.02; y += 0.1, row++) {
      for (let x = x0 + (row % 2) * 0.09; x < x1; x += 0.18) {
        const ax = (x + 0.09 - cx) / ((x1 - x0) / 2)
        const ay = (y + 0.05 - (spec.waterY - 0.1)) / (rise * spec.arch * 1.6)
        if (ax * ax + ay * ay < 1) continue
        box(out, x, y, face, Math.min(x + 0.17, x1), y + 0.09, face + 0.18, stoneTone(row, Math.round(x * 60) + Math.round(face)))
      }
    }
    // Keystone.
    box(out, cx - 0.1, spec.waterY + rise * spec.arch * 1.6 - 0.02, face - 0.02, cx + 0.1, spec.waterY + rise * spec.arch * 1.6 + 0.16, face + 0.2, RENDER.canal.stone[2])
  }
  // Low parapets along both edges of the deck, rising over the middle.
  for (const z of [spec.bridgeZ0 + 0.02, spec.bridgeZ1 - 0.2]) {
    for (let x = x0 - 0.35, n = 0; x < x1 + 0.35; x += 0.24, n++) {
      const top = spec.deckY + spec.parapet + spec.hump * (1 - ((x + 0.12 - cx) / half) ** 2)
      box(out, x, spec.deckY, z, x + 0.22, top, z + 0.18, stoneTone(n, Math.round(z)))
      box(out, x - 0.01, top, z - 0.02, x + 0.23, top + 0.05, z + 0.22, RENDER.canal.stone[2])
    }
  }
  return out
}

/** The mill race's extent in world units: off the canal's right bank, in front of the mill. */
function raceBox(): { x0: number; x1: number; z0: number; z1: number } {
  const spec = RENDER.canal
  return { x0: CANAL.x1, x1: CANAL.x1 + spec.raceLength, z0: spec.millZ + 0.05, z1: spec.millZ + 0.05 + spec.raceWidth }
}

/** The race's stone walls and bed, and a cobbled quay between it and the street. */
export function raceStamps(): Stamp[] {
  const spec = RENDER.canal
  const out: Stamp[] = []
  const r = raceBox()
  // The race sits at street level (a leat): a dark bed and stone kerbs either side.
  box(out, r.x0, 0, r.z0, r.x1, 0.02, r.z1, spec.bed)
  for (let x = r.x0 + 0.3, n = 0; x < r.x1 + 0.15; x += 0.26, n++) {
    box(out, x, 0, r.z1, x + 0.24, 0.14, r.z1 + 0.22, stoneTone(n, 77))
    box(out, x, 0, r.z0 - 0.2, x + 0.24, 0.14, r.z0, stoneTone(n, 78))
  }
  box(out, r.x1, 0, r.z0 - 0.2, r.x1 + 0.2, 0.14, r.z1 + 0.22, stoneTone(5, 79))
  // Quay cobbles from the race to where the street's own cobbles begin.
  for (let z = r.z1 + 0.24, row = 0; z < 2; z += 0.2, row++) {
    for (let x = CANAL.x1 + 0.32 + (row % 2) * 0.12; x < CANAL.gapEnd; x += 0.26) {
      box(out, x, 0, z, x + 0.23, 0.07 + hash(row, Math.round(x * 30)) * 0.03, z + 0.17, stoneTone(row * 13, Math.round(x * 40)))
    }
  }
  return out
}

export interface Canal {
  group: Group
  step(seconds: number, night: boolean, frozen: boolean): void
}

/** The water surface, the mill and its wheel. Built once; the mill appears when its file has loaded. */
export function createCanal(): Canal {
  const spec = RENDER.canal
  const group = new Group()
  const length = spec.near - spec.far
  const water: Water = createWater(CANAL.x1 - CANAL.x0, length, (CANAL.x0 + CANAL.x1) / 2, spec.waterY, (spec.near + spec.far) / 2)
  group.add(water.mesh)
  // The mill race: a short channel off the canal along the mill's front, so the wheel faces the street.
  const race = raceBox()
  const raceWater: Water = createWater(race.z1 - race.z0, race.x1 - race.x0, (race.x0 + race.x1) / 2, 0.06, (race.z0 + race.z1) / 2)
  raceWater.mesh.rotation.y = Math.PI / 2
  group.add(raceWater.mesh)
  const mill = new Group()
  group.add(mill)
  let wheel: Group | null = null
  let wheelAxis: 'x' | 'z' = 'x'
  let millReady = false
  const voxel = U / 2
  const tryMill = (): void => {
    if (millReady) return
    if (archOn()) {
      // Baked mill and wheel (scripts/arch/mill.ts): front face at z = 0, wheel turning about z.
      const house = archModel('mill', 1)
      const turn = archModel('wheel', 1)
      if (!house || !turn) return
      millReady = true
      house.group.position.set(CANAL.x1 + spec.millX, 0, spec.millZ)
      mill.add(house.group)
      turn.group.position.set((race.x0 + race.x1) / 2 + 0.1, spec.wheelRadius - 0.3, (race.z0 + race.z1) / 2)
      mill.add(turn.group)
      wheel = turn.group
      wheelAxis = 'z'
      return
    }
    const house = instantiate(MILL_FILE)
    const turn = instantiate(WHEEL_FILE)
    if (!house || !turn) return
    millReady = true
    house.group.scale.setScalar(voxel)
    // Front of the mill (high vox y) faces the street, its back reaches into the row behind.
    const depth = house.size[2] * voxel
    house.group.position.set(CANAL.x1 + spec.millX, 0, spec.millZ - depth)
    mill.add(house.group)
    const origin = turn.meta.origin ?? [0, 0, 0]
    turn.group.position.set(-origin[0], -origin[2], -origin[1])
    // The wheel file turns about x; stand it in the race facing the street, turning about z.
    const mount = new Group()
    mount.rotation.y = Math.PI / 2
    mount.position.set((race.x0 + race.x1) / 2 + 0.1, spec.wheelRadius - 0.3, (race.z0 + race.z1) / 2)
    const axle = new Group()
    axle.scale.setScalar(voxel)
    axle.add(turn.group)
    mount.add(axle)
    mill.add(mount)
    wheel = axle
  }
  tryMill()
  return {
    group,
    step(seconds, night, frozen) {
      tryMill()
      water.step(seconds, night, frozen)
      raceWater.step(seconds * 1.6, night, frozen)
      if (wheel && !frozen) wheel.rotation[wheelAxis] = (wheelAxis === 'z' ? -1 : 1) * seconds * spec.wheelSpin
    },
  }
}

/** Ground pieces must skip the canal; this tells them the x ranges to the left and right of it. */
export function besideCanal(x0: number, x1: number): [number, number][] {
  const out: [number, number][] = []
  if (x0 < CANAL.x0 - 0.3) out.push([x0, Math.min(x1, CANAL.x0 - 0.3)])
  if (x1 > CANAL.x1 + 0.3) out.push([Math.max(x0, CANAL.x1 + 0.3), x1])
  return out
}

/** For street-lamp placement: lamp spots that would land in the canal move to the bridge ends. */
export function canalLampSpots(): number[] {
  return [CANAL.x0 - 0.45, CANAL.x1 + 0.45, PLOTS.length ? CANAL.gapEnd - 0.3 : CANAL.x1]
}
