import { hash } from './hash'
import { RENDER } from './config'
import { CANAL } from './buildings'
import { toonMaterial } from './toon'
import { archModel, archOn } from './arch'
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  InstancedMesh,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  PlaneGeometry,
  Points,
  PointsMaterial,
  BoxGeometry,
} from 'three'

export interface CityLayer {
  group: Group
  lag: number
}

export interface City {
  root: Group
  layers: CityLayer[]
  sky: Mesh
  stars: Points
}

const dummy = new Object3D()
const box = new BoxGeometry(1, 1, 1)

/**
 * The walled city behind the street: a row of tall, leaning, jettied houses with
 * bridges between them, a taller row with towers, the city wall, a forest of
 * spires, and one enormous citadel far off. Each row scrolls at its own rate.
 * Everything is hashed from its place, so the skyline does not repeat.
 */
export function buildCity(length: number, night: boolean): City {
  const root = new Group()
  const spec = RENDER.city
  const layers: CityLayer[] = []
  const add = (pieces: Kit, lag: number, fog = true): void => {
    const group = pieces.build(night, fog)
    root.add(group)
    layers.push({ group, lag })
  }
  for (const row of spec.rows) {
    // The baked blocks in the street's design language; the box houses until they have loaded (or `?arch=0`).
    const baked = archOn() ? bakedRow(length, row) : null
    if (baked) {
      add(baked.paving, row.lag)
      layers[layers.length - 1].group.add(baked.group)
    } else add(houseRow(length, row, night), row.lag)
  }
  const wall = archOn() ? bakedWall(length) : null
  if (wall) {
    root.add(wall)
    layers.push({ group: wall, lag: spec.wall.lag })
  } else add(cityWall(length, night), spec.wall.lag)
  const spires = archOn() ? bakedSpires(length) : null
  if (spires) {
    root.add(spires)
    layers.push({ group: spires, lag: spec.spires.lag })
  } else add(spireField(length, night), spec.spires.lag)
  // No scene fog on the citadel: it is a cool silhouette, and the post pass hazes it by depth.
  add(citadel(length, night), spec.citadel.lag, false)
  const sky = skyPlane()
  const stars = starField(length)
  stars.visible = night
  sky.add(stars)
  root.add(sky)
  return { root, layers, sky, stars }
}

interface Piece {
  x: number
  y: number
  z: number
  w: number
  h: number
  d: number
  color: number
}

/** Pieces for one layer: solid blocks, windows (lit at night, dark glass by day), and lanterns. */
class Kit {
  solid: Piece[] = []
  windows: Piece[] = []
  lit: Piece[] = []
  lamps: Piece[] = []

  box(x: number, y: number, z: number, w: number, h: number, d: number, color: number): void {
    this.solid.push({ x, y, z, w, h, d, color })
  }

  window(x: number, y: number, z: number, w: number, h: number, on: boolean): void {
    ;(on ? this.lit : this.windows).push({ x, y, z, w, h, d: 0.06, color: RENDER.city.glass })
  }

  /** Darken a back row so the street in front reads first: duller walls, fewer lit windows, no lanterns. */
  dim(factor: number, litShare: number): void {
    const c = new Color()
    for (const piece of this.solid) piece.color = c.setHex(piece.color).multiplyScalar(factor).getHex()
    const keep: Piece[] = []
    this.lit.forEach((piece, n) => (hash(n, 501) < litShare ? keep : this.windows).push(piece))
    this.lit = keep
    if (factor < 0.7) this.lamps = []
  }

  build(night: boolean, fog: boolean): Group {
    const group = new Group()
    const dark = night ? this.windows : [...this.windows, ...this.lit]
    const glow = night ? this.lit : []
    group.add(coloured([...this.solid, ...dark], fog))
    if (glow.length) group.add(glowBlocks(glow))
    if (night && this.lamps.length) group.add(glowBlocks(this.lamps))
    return group
  }
}

/** A pick from a palette, with a small brightness wobble so no two blocks match. */
function tone(palette: readonly number[], a: number, b: number): number {
  const base = new Color(palette[Math.floor(a * palette.length) % palette.length])
  base.multiplyScalar(1 - RENDER.city.wobble + b * RENDER.city.wobble * 2)
  return base.getHex()
}

/** A stepped roof. `facing` puts the gable towards the street; `spire` narrows it both ways to a point. */
function roof(kit: Kit, cx: number, y: number, z: number, w: number, d: number, rise: number, color: number, facing: boolean, spire = false): void {
  const steps = spire ? RENDER.city.spireSteps : RENDER.city.roofSteps
  const over = RENDER.city.eave
  for (let k = 0; k < steps; k++) {
    const t = 1 - k / steps
    const h = rise / steps
    const ww = spire || facing ? (w + over) * t : w + over
    const dd = spire || !facing ? (d + over) * t : d + over
    kit.box(cx, y + h * (k + 0.5), z, Math.max(0.06, ww), h, Math.max(0.06, dd), color)
  }
}

/** A round-ish tower: two crossed boxes make an octagon, topped with a pointed cap. */
function tower(kit: Kit, cx: number, z: number, r: number, h: number, wall: number, cap: number, i: number, seed: number, night: boolean): number {
  kit.box(cx, h / 2, z, r * 2, h, r * 1.3, wall)
  kit.box(cx, h / 2, z, r * 1.3, h, r * 2, wall)
  kit.box(cx, h + 0.06, z, r * 2.2, 0.12, r * 2.2, RENDER.city.beam)
  for (let y = 1; y < h - 0.6; y += RENDER.city.storey * 1.4) {
    kit.window(cx, y, z + r + 0.02, 0.16, 0.3, night && hash(i * 13 + y * 7, seed) > 0.5)
  }
  const rise = r * (3 + hash(i, seed + 50) * 2.5)
  roof(kit, cx, h + 0.12, z, r * 2.1, r * 2.1, rise, cap, true, true)
  return h + rise
}

/**
 * One row of tall houses. Each storey juts out over the one below and leans a little,
 * timber bands mark the floors, windows and sills dot the fronts, and wooden
 * bridges hop between neighbours high up.
 */
function houseRow(length: number, row: (typeof RENDER.city.rows)[number], night: boolean): Kit {
  const spec = RENDER.city
  const kit = new Kit()
  const { z, seed } = row
  const from = -40
  const to = length + 40
  // Rows that stand still with the street leave the canal and the mill's yard open.
  const gap: [number, number] = row.lag === 0 ? [CANAL.x0 - 0.3, CANAL.gapEnd] : [0, 0]
  const paving = row.lag === 0 ? [[from, CANAL.x0 - 0.05], [CANAL.x1 + 0.05, to]] : [[from, to]]
  for (const [a, b] of paving) kit.box((a + b) / 2, -0.1, z, b - a, 0.2, row.depth + 4, spec.paving)
  let x = from
  let i = 0
  let lastTop = 0
  let lastEdge = from
  while (x < to) {
    const w = row.width[0] + hash(i, seed) * (row.width[1] - row.width[0])
    if (x + w * 1.3 > gap[0] && x < gap[1]) {
      x = gap[1]
      lastTop = 0
      i += 1
      continue
    }
    const isTower = hash(i, seed + 4) < row.towers
    if (isTower) {
      const r = w * 0.32
      const h = row.storeys[1] * spec.storey * (1.1 + hash(i, seed + 1) * 0.5)
      tower(kit, x + r, z - row.depth * 0.2, r, h, tone(spec.stone, hash(i, seed + 5), 0.5), tone(spec.caps, hash(i, seed + 6), 0.5), i, seed, night)
      x += r * 2 + 0.1
      i += 1
      continue
    }
    const storeys = row.storeys[0] + Math.floor(hash(i, seed + 1) * (row.storeys[1] - row.storeys[0] + 1))
    const d = row.depth * (0.8 + hash(i, seed + 2) * 0.4)
    const lean = (hash(i, seed + 3) - 0.5) * spec.lean
    const stoneBase = tone(spec.stone, hash(i, seed + 7), hash(i, seed + 8))
    let y = 0
    let ox = 0
    let ww = w
    let front = z + d / 2
    for (let s = 0; s < storeys; s++) {
      const h = spec.storey * (0.9 + hash(i * 7 + s, seed) * 0.25)
      const paint = s === 0 ? stoneBase : tone(spec.walls, hash(i * 3 + s, seed + 9), hash(i, s + seed))
      const jut = s === 0 ? 0 : spec.jetty
      ww += jut * 2 * hash(i * 5 + s, seed + 10)
      front += jut
      const cx = x + w / 2 + ox
      const dd = front - (z - d / 2)
      kit.box(cx, y + h / 2, z - d / 2 + dd / 2, ww, h, dd, paint)
      // Timber band at the floor line, and corner posts on the upper floors.
      kit.box(cx, y + 0.04, front - dd / 2, ww + 0.05, 0.08, dd + 0.05, spec.beam)
      if (s > 0) {
        kit.box(cx - ww / 2 + 0.04, y + h / 2, front + 0.01, 0.08, h, 0.04, spec.beam)
        kit.box(cx + ww / 2 - 0.04, y + h / 2, front + 0.01, 0.08, h, 0.04, spec.beam)
      }
      const count = Math.max(1, Math.floor(ww / spec.windowGap))
      for (let n = 0; n < count; n++) {
        if (hash(i * 19 + s * 3 + n, seed + 11) < spec.windowSkip) continue
        const wx = cx - ww / 2 + (n + 0.5) * (ww / count) + (hash(n, i + s) - 0.5) * 0.08
        const lit = night && hash(i * 31 + s * 5 + n, seed) > 0.45
        const tall = hash(n + s, i + seed) > 0.6
        kit.window(wx, y + h * (tall ? 0.5 : 0.58), front + 0.03, tall ? 0.14 : 0.18, h * (tall ? 0.5 : 0.3), lit)
        if (hash(n * 3 + s, i + seed + 1) > 0.7) {
          const shutter = tone(spec.shutters, hash(i, seed + 31), 0.5)
          kit.box(wx - 0.13, y + h * 0.55, front + 0.03, 0.06, h * 0.4, 0.04, shutter)
          kit.box(wx + 0.13, y + h * 0.55, front + 0.03, 0.06, h * 0.4, 0.04, shutter)
        }
        if (s > 0 && hash(i * 17 + n + s, seed + 12) > 0.75) kit.box(wx, y + h * 0.28, front + 0.05, 0.26, 0.07, 0.09, spec.planter)
      }
      if (s === 0 && hash(i, seed + 13) > 0.4) kit.box(cx, h * 0.32, front + 0.02, 0.32, h * 0.6, 0.05, spec.door)
      y += h
      ox += lean
    }
    const cx = x + w / 2 + ox
    const rise = ww * (0.8 + hash(i, seed + 15) * 0.7)
    const cap = tone(spec.roofs, hash(i, seed + 6), hash(i, seed + 16))
    const roofDepth = front - (z - d / 2)
    roof(kit, cx, y, front - roofDepth / 2, ww, roofDepth, rise, cap, hash(i, seed + 17) > 0.3)
    if (hash(i, seed + 18) > 0.45) {
      const chx = cx + (hash(i, seed + 19) - 0.5) * ww * 0.6
      kit.box(chx, y + rise * 0.6, z - d * 0.1, 0.2, rise * 0.8 + 0.4, 0.2, spec.chimney)
    }
    // Dormer peeking out of the roof.
    if (hash(i, seed + 20) > 0.55) {
      kit.box(cx, y + rise * 0.25, front + 0.1, 0.36, 0.34, 0.3, tone(spec.walls, hash(i, seed + 21), 0.5))
      kit.window(cx, y + rise * 0.25, front + 0.26, 0.14, 0.2, night && hash(i, seed + 22) > 0.4)
      roof(kit, cx, y + rise * 0.25 + 0.17, front + 0.1, 0.36, 0.32, 0.26, cap, true)
    }
    // Hanging lantern on an iron arm.
    if (hash(i, seed + 23) > 0.55) {
      const ly = spec.storey * (1.2 + hash(i, seed + 24))
      kit.box(cx + ww * 0.35, ly + 0.2, front + 0.15, 0.04, 0.04, 0.3, spec.beam)
      kit.lamps.push({ x: cx + ww * 0.35, y: ly, z: front + 0.28, w: 0.12, h: 0.16, d: 0.12, color: 0 })
    }
    // A wooden bridge to the neighbour, high up.
    const top = y
    if (i > 0 && hash(i, seed + 25) < row.bridges && Math.min(top, lastTop) > spec.storey * 2.2) {
      const by = spec.storey * (1.6 + Math.floor(hash(i, seed + 26) * (Math.min(top, lastTop) / spec.storey - 2)))
      const bx0 = lastEdge - 0.3
      const bx1 = x + 0.3
      const bz = z + d * 0.2
      kit.box((bx0 + bx1) / 2, by, bz, bx1 - bx0, 0.08, 0.5, spec.bridge)
      kit.box((bx0 + bx1) / 2, by + 0.2, bz + 0.24, bx1 - bx0, 0.04, 0.04, spec.beam)
      for (let px = bx0; px < bx1; px += 0.22) kit.box(px, by + 0.1, bz + 0.24, 0.04, 0.2, 0.04, spec.beam)
      kit.box((bx0 + bx1) / 2, by + 0.6, bz, bx1 - bx0, 0.06, 0.6, spec.bridgeRoof)
      if (night) kit.lamps.push({ x: (bx0 + bx1) / 2, y: by + 0.4, z: bz + 0.3, w: 0.1, h: 0.14, d: 0.1, color: 0 })
    }
    lastTop = top
    lastEdge = x + ww + ox
    x += ww + Math.max(0, ox) + row.gap * hash(i, seed + 27)
    i += 1
  }
  kit.dim(row.dim, row.litShare)
  return kit
}

/**
 * A row of baked house blocks (scripts/arch/backrow.ts), strung along the row in a hashed order
 * so neighbours rarely repeat. Null until every variant has loaded.
 */
function bakedRow(length: number, row: (typeof RENDER.city.rows)[number]): { group: Group; paving: Kit } | null {
  const count = 8
  const probe = Array.from({ length: count }, (_, v) => archModel(row.model, v + 1, row.tint))
  if (probe.some((m) => !m)) return null
  const group = new Group()
  const paving = new Kit()
  const from = -40
  const to = length + 40
  const gap: [number, number] = row.lag === 0 ? [CANAL.x0 - 0.3, CANAL.gapEnd] : [0, 0]
  const lanes = row.lag === 0 ? [[from, CANAL.x0 - 0.05], [CANAL.x1 + 0.05, to]] : [[from, to]]
  for (const [a, b] of lanes) paving.box((a + b) / 2, -0.1, row.z, b - a, 0.2, row.depth + 4, RENDER.city.paving)
  let x = from
  let last = -1
  for (let i = 0; x < to; i++) {
    let v = Math.floor(hash(i, row.seed + 40) * count)
    if (v === last) v = (v + 1) % count
    last = v
    const model = archModel(row.model, v + 1, row.tint)
    if (!model) return null
    const w = model.width * row.scale
    if (x + w > gap[0] && x < gap[1]) {
      x = gap[1]
      continue
    }
    model.group.scale.setScalar(row.scale)
    model.group.position.set(x + model.offset * row.scale, 0, row.z + row.depth / 2)
    group.add(model.group)
    x += w + row.gap * hash(i, row.seed + 41)
  }
  return { group, paving }
}

/** The city wall from baked stretches (rubble curtain, towers, ivy, a tree in the wall walk). */
function bakedWall(length: number): Group | null {
  const spec = RENDER.city.wall
  if ([1, 2].some((v) => !archModel('city-wall', v, spec.tint))) return null
  const group = new Group()
  let x = -60
  for (let i = 0; x < length + 60; i++) {
    const model = archModel('city-wall', 1 + Math.floor(hash(i, 67) * 2), spec.tint)
    if (!model) return null
    model.group.position.set(x + model.offset, 0, spec.z + 0.7)
    group.add(model.group)
    x += model.width - 0.4
  }
  return group
}

/** Towers, golem stacks, halls and house blocks beyond the wall, there to read as more city in the haze. */
function bakedSpires(length: number): Group | null {
  const spec = RENDER.city.spires
  const pieces = [...[1, 2, 3].map((v) => ['spire', v] as const), ...[1, 2, 4, 6, 8].map((v) => ['far', v] as const)]
  if (pieces.some(([id, v]) => !archModel(id, v, spec.tint))) return null
  const group = new Group()
  for (let i = 0; i < spec.baked; i++) {
    const [id, v] = pieces[Math.floor(hash(i, 70) * pieces.length)]
    const model = archModel(id, v, spec.tint)
    if (!model) return null
    const scale = (id === 'spire' ? 0.7 : 1.5) * (0.75 + hash(i, 74) * 0.6)
    model.group.scale.setScalar(scale)
    model.group.position.set(-60 + hash(i, 71) * (length + 120), 0, spec.z - hash(i, 72) * spec.spread)
    group.add(model.group)
  }
  return group
}

/** The city wall: a long crenellated curtain with round towers and a gatehouse. */
function cityWall(length: number, night: boolean): Kit {
  const spec = RENDER.city.wall
  const kit = new Kit()
  const from = -60
  const to = length + 60
  const stone = RENDER.city.stone
  kit.box((from + to) / 2, spec.height / 2, spec.z, to - from, spec.height, 1.4, stone[0])
  kit.box((from + to) / 2, spec.height + 0.1, spec.z + 0.1, to - from, 0.2, 1.7, stone[1])
  for (let x = from; x < to; x += 0.6) kit.box(x, spec.height + 0.4, spec.z + 0.55, 0.32, 0.4, 0.3, stone[2])
  let i = 0
  for (let x = from; x < to; x += spec.towerEvery * (0.8 + hash(i, 61) * 0.4)) {
    tower(kit, x, spec.z + 0.6, 1.1 + hash(i, 62) * 0.4, spec.height * (1.3 + hash(i, 63) * 0.5), tone(stone, hash(i, 64), 0.5), tone(RENDER.city.caps, hash(i, 65), 0.5), i, 66, night)
    i += 1
  }
  return kit
}

/** A crowd of thin spires and towers beyond the wall, there to read as more city in the haze. */
function spireField(length: number, night: boolean): Kit {
  const spec = RENDER.city.spires
  const kit = new Kit()
  const city = RENDER.city
  for (let i = 0; i < spec.count; i++) {
    const x = -60 + hash(i, 71) * (length + 120)
    const z = spec.z - hash(i, 72) * spec.spread
    const r = 0.6 + hash(i, 73) * 1.2
    const h = spec.height * (0.5 + hash(i, 74))
    if (hash(i, 75) > 0.45) tower(kit, x, z, r, h, tone(city.stone, hash(i, 76), 0.5), tone(city.caps, hash(i, 77), 0.5), i, 78, night)
    else {
      const w = r * 3
      kit.box(x, h * 0.35, z, w, h * 0.7, r * 2.5, tone(city.walls, hash(i, 79), 0.5))
      roof(kit, x, h * 0.7, z, w, r * 2.5, w * 1.2, tone(city.roofs, hash(i, 80), 0.5), true)
      if (night && hash(i, 81) > 0.5) kit.window(x, h * 0.45, z + r * 1.25 + 0.03, 0.3, 0.5, true)
    }
  }
  return kit
}

/** The perspective trick: one enormous citadel looming over everything, far back in the haze. */
function citadel(length: number, night: boolean): Kit {
  const spec = RENDER.city.citadel
  const kit = new Kit()
  // With lag, the group drifts with the camera; centre it on the middle of the street.
  const cx = (length / 2) * (1 - spec.lag)
  const z = spec.z
  const stone = spec.stone
  // A rock the citadel sits on.
  for (let k = 0; k < 5; k++) {
    const t = 1 - k / 5
    kit.box(cx, spec.rock * (k + 0.5) / 5, z, spec.width * (0.9 + t * 0.7), spec.rock / 5, 30 * t + 10, tone(spec.stone, hash(k, 90), 0.3))
  }
  const base = spec.rock
  // Stacked tiers, each narrower, like a wedding cake of keeps.
  let y = base
  let w = spec.width
  for (let tier = 0; tier < spec.tiers; tier++) {
    const h = spec.tierHeight * (1 - tier * 0.12)
    kit.box(cx, y + h / 2, z, w, h, w * 0.5, tone(stone, hash(tier, 91), 0.5))
    for (let x = cx - w / 2; x < cx + w / 2; x += 1.2) kit.box(x, y + h + 0.4, z + w * 0.25, 0.6, 0.8, 0.6, stone[1])
    for (let n = 0; n < Math.floor(w / 2.2); n++) {
      for (let row = 0; row < 2; row++) {
        kit.window(cx - w / 2 + 1.1 + n * 2.2, y + h * (0.35 + row * 0.35), z + w * 0.25 + 0.05, 0.5, 1.1, night && hash(n + row * 50, tier + 92) > 0.5)
      }
    }
    // Spires at the tier's corners and between.
    const caps = Math.max(2, 4 - tier)
    for (let c = 0; c < caps; c++) {
      const tx = cx - w / 2 + (c / (caps - 1)) * w
      tower(kit, tx, z + w * 0.2, 1.4 + hash(c, tier + 93) * 0.8, y + h + spec.tierHeight * (0.3 + hash(c, tier + 94) * 0.6), tone(stone, hash(c, 95), 0.5), tone(spec.caps, hash(c + tier, 96), 0.5), c + tier * 10, 97, night)
    }
    y += h
    w *= 0.66
  }
  tower(kit, cx, z, 3, y + spec.tierHeight * 1.2, tone(stone, 0.2, 0.5), spec.caps[0], 99, 98, night)
  return kit
}

function coloured(items: Piece[], fog = true): InstancedMesh {
  const mesh = new InstancedMesh(box, toonMaterial({ color: 0xffffff, fog }), items.length)
  const c = new Color()
  items.forEach((item, index) => {
    dummy.position.set(item.x, item.y, item.z)
    dummy.scale.set(item.w, item.h, item.d)
    dummy.rotation.set(0, 0, 0)
    dummy.updateMatrix()
    mesh.setMatrixAt(index, dummy.matrix)
    mesh.setColorAt(index, c.setHex(item.color))
  })
  mesh.instanceMatrix.needsUpdate = true
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  mesh.frustumCulled = false
  return mesh
}

function glowBlocks(items: Piece[]): InstancedMesh {
  const mesh = new InstancedMesh(box, new MeshStandardMaterial({
    color: RENDER.city.window,
    emissive: new Color(RENDER.city.windowGlow),
    emissiveIntensity: RENDER.city.windowGlowStrength,
    roughness: 0.45,
  }), items.length)
  items.forEach((item, index) => {
    dummy.position.set(item.x, item.y, item.z)
    dummy.scale.set(item.w, item.h, item.d)
    dummy.rotation.set(0, 0, 0)
    dummy.updateMatrix()
    mesh.setMatrixAt(index, dummy.matrix)
  })
  mesh.instanceMatrix.needsUpdate = true
  mesh.frustumCulled = false
  return mesh
}

function skyPlane(): Mesh {
  const geo = new PlaneGeometry(280, RENDER.city.skyHeight)
  const color = new BufferAttribute(new Float32Array(4 * 3), 3)
  const top = new Color(RENDER.city.placeholderTop)
  const bottom = new Color(RENDER.city.placeholderHorizon)
  for (let i = 0; i < 2; i++) color.setXYZ(i, top.r, top.g, top.b)
  for (let i = 2; i < 4; i++) color.setXYZ(i, bottom.r, bottom.g, bottom.b)
  geo.setAttribute('color', color)
  const mesh = new Mesh(geo, new MeshBasicMaterial({ vertexColors: true, fog: false, depthWrite: false }))
  mesh.position.set(0, RENDER.city.skyY, -48)
  mesh.frustumCulled = false
  mesh.renderOrder = -2
  return mesh
}

function starField(length: number): Points {
  const count = RENDER.city.starCount
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    positions[i * 3] = -50 + hash(i, 21) * (length + 100)
    positions[i * 3 + 1] = 6 + hash(i, 22) * 36
    positions[i * 3 + 2] = -1
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', new BufferAttribute(positions, 3))
  return new Points(geo, new PointsMaterial({
    color: RENDER.city.star,
    size: RENDER.city.starSize,
    transparent: true,
    opacity: RENDER.city.starOpacity,
    depthWrite: false,
    sizeAttenuation: true,
  }))
}

export function paintSky(sky: Mesh, topHex: number, bottomHex: number): void {
  const attr = sky.geometry.getAttribute('color') as BufferAttribute
  const top = new Color(topHex)
  const bottom = new Color(bottomHex)
  for (let i = 0; i < 2; i++) attr.setXYZ(i, top.r, top.g, top.b)
  for (let i = 2; i < 4; i++) attr.setXYZ(i, bottom.r, bottom.g, bottom.b)
  attr.needsUpdate = true
}
