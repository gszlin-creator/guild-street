import type { SeasonId } from '../data/weather'
import { put, U, type Stamp } from './blocks'
import { PLOTS } from './buildings'
import { hash } from './hash'
import { RENDER } from './config'

/** Where the cobbles give way to grass, in world units. The street ragged-ends inside this band. */
export function streetBounds(): { left: number; right: number } {
  const last = PLOTS[PLOTS.length - 1]
  return { left: PLOTS[0].x - RENDER.edges.leftPad, right: last.x + last.w + RENDER.edges.rightPad }
}

function leafTones(season: SeasonId, snowy: boolean): readonly number[] {
  const spec = RENDER.edges
  if (snowy || season === 'winter') return spec.leavesWinter
  if (season === 'autumn') return spec.leavesAutumn
  if (season === 'spring') return spec.leavesSpring
  return spec.leavesSummer
}

/** A chunky voxel tree: trunk, a couple of branches, and lumpy clusters of leaf blocks. Block units. */
export function voxTree(out: Stamp[], x: number, z: number, size: number, seed: number, leaves: readonly number[]): void {
  const spec = RENDER.edges
  const trunkH = Math.round(size * (0.55 + hash(seed, 1) * 0.25))
  const t = Math.max(2, Math.round(size * 0.14))
  put(out, x - t / 2, 0, z - t / 2, t, trunkH, t, spec.trunk)
  put(out, x - t, 0, z - t, t * 2, 1, t * 2, spec.trunkDark)
  const crown = trunkH
  const clusters = 9 + Math.floor(hash(seed, 2) * 5)
  for (let k = 0; k < clusters; k++) {
    const a = hash(seed, 10 + k)
    const b = hash(seed, 20 + k)
    const c = hash(seed, 30 + k)
    const r = size * (0.13 + a * 0.13)
    const cx = x + (b - 0.5) * size * 0.8
    const cz = z + (c - 0.5) * size * 0.5
    const cy = crown - size * 0.12 + hash(seed, 40 + k) * size * 0.6
    const color = leaves[Math.floor(hash(seed, 50 + k) * leaves.length) % leaves.length]
    put(out, cx - r, cy, cz - r * 0.9, r * 2, r * 1.5, r * 1.8, color, { roughness: 1 })
  }
  // A lighter cap on top so the crown catches the sun.
  put(out, x - size * 0.2, crown + size * 0.55, z - size * 0.18, size * 0.4, size * 0.22, size * 0.36, leaves[0], { roughness: 1 })
}

function bush(out: Stamp[], x: number, z: number, size: number, seed: number, leaves: readonly number[], flowers: boolean): void {
  const lumps = 2 + Math.floor(hash(seed, 3) * 3)
  for (let k = 0; k < lumps; k++) {
    const w = size * (0.6 + hash(seed, 60 + k) * 0.5)
    const h = size * (0.5 + hash(seed, 70 + k) * 0.5)
    put(out, x + (hash(seed, 80 + k) - 0.5) * size, 0, z + (hash(seed, 90 + k) - 0.5) * size * 0.6, w, h, w * 0.8, leaves[k % leaves.length], { roughness: 1 })
  }
  if (!flowers) return
  const petals = RENDER.edges.flowers
  for (let k = 0; k < 4; k++) {
    put(out, x + (hash(seed, 100 + k) - 0.5) * size, size * 0.6 + hash(seed, 110 + k) * size * 0.3, z + (hash(seed, 120 + k) - 0.2) * size * 0.5, 1, 1, 1, petals[(seed + k) % petals.length])
  }
}

/** Low dry-stone wall: uneven stones with a mossy top here and there. */
function stoneWall(out: Stamp[], x0: number, x1: number, z: number, seed: number, mossy: boolean): void {
  const spec = RENDER.edges
  let x = x0
  let n = 0
  while (x < x1) {
    const w = 2 + hash(seed, n) * 2.5
    for (let row = 0; row < 3; row++) {
      const shift = row % 2 ? 1 : 0
      const h = 1.2 + hash(n, row + seed) * 0.6
      const tone = spec.stones[Math.floor(hash(n * 3 + row, seed) * spec.stones.length) % spec.stones.length]
      put(out, x + shift * 0.5, row * 1.5, z, Math.min(w, x1 - x) - 0.2, h, 2.2 - row * 0.2, tone)
    }
    if (mossy && hash(n, seed + 7) > 0.55) put(out, x, 4.4, z - 0.1, w * 0.8, 0.6, 2.2, spec.moss, { roughness: 1 })
    x += w
    n += 1
  }
}

function fence(out: Stamp[], x0: number, x1: number, z: number, seed: number): void {
  const spec = RENDER.edges
  for (let x = x0; x < x1; x += 5) {
    const lean = (hash(x, seed) - 0.5) * 0.6
    put(out, x + lean, 0, z, 1, 4.5 + hash(seed, x) * 0.8, 1, spec.wood)
  }
  put(out, x0, 2.8, z + 0.2, x1 - x0, 0.6, 0.6, spec.woodLight)
  put(out, x0, 1.4, z + 0.2, x1 - x0, 0.6, 0.6, spec.woodLight)
}

function barrel(out: Stamp[], x: number, z: number): void {
  const spec = RENDER.edges
  put(out, x, 0, z, 3, 4, 3, spec.wood)
  put(out, x - 0.2, 0.8, z - 0.2, 3.4, 0.5, 3.4, spec.iron)
  put(out, x - 0.2, 2.8, z - 0.2, 3.4, 0.5, 3.4, spec.iron)
  put(out, x + 0.4, 4, z + 0.4, 2.2, 0.3, 2.2, spec.woodLight)
}

function signpost(out: Stamp[], x: number, z: number): void {
  const spec = RENDER.edges
  put(out, x, 0, z, 1, 9, 1, spec.wood)
  put(out, x - 2, 7, z - 0.2, 5, 1.4, 0.6, spec.woodLight)
  put(out, x - 0.5, 5, z - 0.2, 4, 1.2, 0.6, spec.woodLight)
}

/**
 * The two ends of the street, and the gardens behind it. The cobbles stop, a dirt track carries on into grass,
 * and walls, fences, trees, and bushes fill the edge so the street does not just end in a slab.
 */
export function edgeStamps(season: SeasonId, snowy: boolean): Stamp[] {
  const out: Stamp[] = []
  const spec = RENDER.edges
  const leaves = leafTones(season, snowy)
  const grass = snowy || season === 'winter' ? spec.grassWinter : season === 'autumn' ? spec.grassAutumn : spec.grass
  const { left, right } = streetBounds()
  const lb = left / U
  const rb = right / U
  const lastX = (PLOTS[PLOTS.length - 1].x + PLOTS[PLOTS.length - 1].w) / U
  const far = spec.reach / U
  // Grass everywhere off the street, and behind the buildings.
  put(out, lb - far, 0, -90, far, 0.4, 200, grass, { roughness: 1 })
  put(out, rb, 0, -90, far, 0.4, 200, grass, { roughness: 1 })
  put(out, lb, 0, -90, rb - lb, 0.4, 90, grass, { roughness: 1 })
  // A dirt track that keeps going where the cobbles stop, with ragged edges.
  const track = [spec.trackZ0, spec.trackZ1]
  for (const [x0, x1] of [[lb - far, lb + 2], [rb - 2, rb + far]]) {
    put(out, x0, 0, track[0], x1 - x0, 0.45, track[1] - track[0], spec.dirtDark, { roughness: 1 })
    // Packed earth in uneven patches, with wheel ruts, pebbles, and grass creeping in at the edges.
    for (let z = track[0]; z < track[1]; z += 3) {
      for (let x = x0; x < x1; x += 3) {
        const a = hash(x * 1.3, z)
        const edge = Math.min(z - track[0], track[1] - z) / 6
        if (a > edge + 0.35) {
          put(out, x, 0, z, 3, 0.55, 3, spec.grassTufts[Math.floor(a * 7) % spec.grassTufts.length], { roughness: 1 })
          continue
        }
        const tone = spec.dirts[Math.floor(hash(z, x) * spec.dirts.length) % spec.dirts.length]
        put(out, x + (a - 0.5) * 0.6, 0, z, 3, 0.5 + a * 0.12, 3, tone, { roughness: 1 })
        if (a < 0.06) put(out, x + 1, 0.6, z + 1, 1, 0.5, 1, spec.stones[0])
      }
    }
    for (const rut of spec.ruts) put(out, x0, 0, rut, x1 - x0, 0.52, 1.2, spec.dirtDark, { roughness: 1 })
  }
  // Tufts and pebbles on the grass verges so they are not flat sheets.
  for (let k = 0; k < spec.tufts; k++) {
    const side = k % 2 ? lb - hash(k, 1) * far : rb + hash(k, 1) * far
    const z = hash(k, 2) > 0.3 ? spec.trackZ1 + hash(k, 3) * 50 : spec.wallZ - 4 - hash(k, 3) * 6
    const bloom = hash(k, 6) > 0.85
    const color = bloom ? spec.flowers[k % spec.flowers.length] : spec.grassTufts[k % spec.grassTufts.length]
    put(out, side, 0.4, z, bloom ? 1 : 1.5 + hash(k, 4) * 2, bloom ? 1 : 0.5 + hash(k, 5) * 1.4, bloom ? 1 : 1.5 + hash(k, 7), color, { roughness: 1 })
  }
  // Left end: the lane out of town. Wall, trees, a fence, a cart's worth of barrels.
  stoneWall(out, lb - far, lb - 6, spec.wallZ, 11, true)
  fence(out, lb - far, lb - 4, spec.fenceZ, 12)
  for (let k = 0; k < spec.trees; k++) {
    const x = lb - 8 - k * (far / spec.trees) - hash(k, 13) * 6
    voxTree(out, x, -8 - hash(k, 14) * 30, spec.treeSize * (0.8 + hash(k, 15) * 0.5), 200 + k, leaves)
  }
  for (let k = 0; k < 6; k++) bush(out, lb - 4 - k * 9 - hash(k, 16) * 4, spec.wallZ - 3 + hash(k, 17) * 2, 5 + hash(k, 18) * 3, 300 + k, leaves, k % 2 === 0)
  barrel(out, lb - 4, spec.wallZ - 6)
  barrel(out, lb - 8, spec.wallZ - 5)
  // Right end: past the gate the road leaves for the wilds.
  stoneWall(out, rb + 4, rb + far, spec.wallZ, 21, true)
  fence(out, rb + 6, rb + far, spec.fenceZ, 22)
  signpost(out, rb + 3, spec.trackZ0 - 4)
  for (let k = 0; k < spec.trees; k++) {
    const x = rb + 8 + k * (far / spec.trees) + hash(k, 23) * 6
    voxTree(out, x, -8 - hash(k, 24) * 30, spec.treeSize * (0.8 + hash(k, 25) * 0.5), 400 + k, leaves)
  }
  for (let k = 0; k < 6; k++) bush(out, rb + 4 + k * 9 + hash(k, 26) * 4, spec.wallZ - 3 + hash(k, 27) * 2, 5 + hash(k, 28) * 3, 500 + k, leaves, k % 2 === 1)
  // Back gardens: hedges and a few trees between the plots, seen through the gaps.
  for (let i = 0; i < PLOTS.length; i++) {
    const gapX = (PLOTS[i].x + PLOTS[i].w) / U + 2
    if (gapX < lastX && i % 2 === 0) voxTree(out, gapX, -16 - hash(i, 31) * 10, spec.treeSize * (0.5 + hash(i, 32) * 0.2), 600 + i, leaves)
    bush(out, PLOTS[i].x / U + 6, -4, 6, 700 + i, leaves, false)
  }
  return out
}
