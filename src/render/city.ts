import { hash } from './hash'
import { RENDER } from './config'
import { toonMaterial } from './toon'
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

/** Three rows of town, hills with a keep, and a sky. Each house is hashed from its place, so the line does not repeat. */
export function buildCity(length: number, night: boolean): City {
  const root = new Group()
  const specs = RENDER.city.layers
  const layers: CityLayer[] = specs.map((spec) => {
    const group = silhouette(length, spec, night)
    root.add(group)
    return { group, lag: spec.lag }
  })
  const far = hills(length)
  root.add(far)
  layers.push({ group: far, lag: RENDER.city.hills.lag })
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

/** A pick from a palette, with a small brightness wobble so no two blocks match. */
function tone(palette: readonly number[], a: number, b: number): number {
  const base = new Color(palette[Math.floor(a * palette.length) % palette.length])
  base.multiplyScalar(1 - RENDER.city.wobble + b * RENDER.city.wobble * 2)
  return base.getHex()
}

/** A stepped gable: each course is narrower, so the roof reads as voxel stairs. */
function gable(out: Piece[], cx: number, y: number, z: number, w: number, d: number, rise: number, color: number, facing: boolean): void {
  const steps = RENDER.city.roofSteps
  const over = RENDER.city.eave
  for (let k = 0; k < steps; k++) {
    const t = 1 - k / steps
    const h = rise / steps
    if (facing) out.push({ x: cx, y: y + h * (k + 0.5), z, w: (w + over) * t, h, d: d + over, color })
    else out.push({ x: cx, y: y + h * (k + 0.5), z, w: w + over, h, d: (d + over) * t, color })
  }
}

function tree(out: Piece[], x: number, z: number, scale: number, i: number, seed: number): void {
  const spec = RENDER.city
  const trunkH = (0.5 + hash(i, seed + 30) * 0.5) * scale
  out.push({ x, y: trunkH / 2, z, w: 0.16 * scale, h: trunkH, d: 0.16 * scale, color: spec.trunk })
  const tiers = 2 + Math.floor(hash(i, seed + 31) * 2)
  let y = trunkH * 0.8
  let size = (0.9 + hash(i, seed + 32) * 0.6) * scale
  for (let k = 0; k < tiers; k++) {
    const h = size * 0.7
    const dx = (hash(i * 7 + k, seed) - 0.5) * size * 0.3
    out.push({ x: x + dx, y: y + h / 2, z, w: size, h, d: size * 0.9, color: tone(spec.leaves, hash(i + k, seed + 33), hash(k, i)) })
    y += h * 0.8
    size *= 0.68
  }
}

/** One row of the town behind the street: gabled houses, towers, trees, and the ground they stand on. */
function silhouette(length: number, layer: (typeof RENDER.city.layers)[number], night: boolean): Group {
  const spec = RENDER.city
  const { z, seed, scale } = layer
  const pieces: Piece[] = []
  const windows: number[][] = []
  const from = -40
  const to = length + 40
  pieces.push({ x: (from + to) / 2, y: -0.15, z: z - 0.5, w: to - from, h: 0.3, d: layer.groundDepth, color: layer.ground })
  let x = from
  let i = 0
  while (x < to) {
    if (hash(i, seed + 20) < spec.treeShare) {
      const s = layer.treeScale * (0.8 + hash(i, seed + 21) * 0.5)
      tree(pieces, x + s * 0.6, z + (hash(i, seed + 22) - 0.3) * 1.2, s, i, seed)
      x += s * (0.9 + hash(i, seed + 23) * 0.6)
      i += 1
      continue
    }
    const tower = hash(i, seed + 4) > 1 - spec.towerShare
    const w = tower ? 1.1 + hash(i, seed) * 0.6 : 1.6 + hash(i, seed) * 2.2
    const h = (1.3 + hash(i, seed + 1) * scale) * (tower ? 1.8 : 1)
    const d = 1.4 + hash(i, seed + 2) * 1.4
    const cx = x + w / 2
    const wall = tone(spec.walls, hash(i, seed + 5), hash(i, seed + 9))
    const roof = tone(spec.roofs, hash(i, seed + 6), hash(i, seed + 10))
    const lower = h * (0.45 + hash(i, seed + 13) * 0.15)
    pieces.push({ x: cx, y: lower / 2, z, w, h: lower, d, color: wall })
    // Upper storey juts out over the lower one, the way old timber houses do.
    const jetty = hash(i, seed + 14) > 0.4 ? spec.jetty : 0
    const upperWall = hash(i, seed + 15) > 0.55 ? tone(spec.walls, hash(i, seed + 16), 0.5) : wall
    pieces.push({ x: cx, y: lower + (h - lower) / 2, z: z + jetty / 2, w: w + jetty, h: h - lower, d: d + jetty, color: upperWall })
    if (jetty) pieces.push({ x: cx, y: lower, z: z + jetty / 2, w: w + jetty + 0.04, h: 0.1, d: d + jetty + 0.04, color: spec.beam })
    const rise = tower ? w * 1.6 : 0.6 + hash(i, seed + 7) * 0.9
    gable(pieces, cx, h, z + jetty / 2, w + jetty, d + jetty, rise, roof, tower || hash(i, seed + 17) > 0.5)
    if (!tower && hash(i, seed + 8) > 0.45) {
      const chx = cx + (hash(i, seed + 18) - 0.5) * w * 0.6
      pieces.push({ x: chx, y: h + rise * 0.7, z: z - d * 0.15, w: 0.24, h: rise * 0.9 + 0.3, d: 0.24, color: spec.chimney })
    }
    if (night && hash(i, seed + 11) > 0.4) {
      const count = 1 + Math.floor(hash(i, seed + 12) * 3)
      for (let n = 0; n < count; n++) {
        const wx = x + 0.3 + hash(i * 3 + n, seed) * (w - 0.6)
        const wy = 0.6 + hash(i * 5 + n, seed + 2) * Math.max(0.3, h - 1.1)
        windows.push([wx, wy, z + (d + jetty) * 0.5 + 0.03, 0.16, 0.24, 0.05])
      }
    }
    x += w + 0.1 + hash(i, seed + 3) * 0.9
    i += 1
  }
  const group = new Group()
  group.add(coloured(pieces))
  if (windows.length) group.add(glowBlocks(windows))
  return group
}

/** Rolling hills and a hilltop keep, far enough back to sit in the haze. */
function hills(length: number): Group {
  const spec = RENDER.city.hills
  const pieces: Piece[] = []
  let x = -60
  let i = 0
  while (x < length + 60) {
    const w = 8 + hash(i, 40) * 10
    const h = spec.height * (0.5 + hash(i, 41))
    const steps = 4
    for (let k = 0; k < steps; k++) {
      const t = 1 - k / steps
      pieces.push({ x: x + w / 2, y: h / steps * (k + 0.5), z: spec.z, w: w * t + 2, h: h / steps, d: 6 * t + 2, color: tone(spec.colors, hash(i, 42 + k), hash(k, i)) })
    }
    if (hash(i, 43) > 0.4) {
      for (let n = 0; n < 4; n++) tree(pieces, x + hash(i * 4 + n, 44) * w, spec.z + 2.5, 1.6, i * 4 + n, 45)
    }
    x += w * 0.7
    i += 1
  }
  const keep = spec.keepX
  const top = spec.height * 1.4
  pieces.push({ x: keep, y: top / 2, z: spec.z - 1, w: 14, h: top, d: 8, color: spec.colors[0] })
  const stone = RENDER.city.keepStone
  pieces.push({ x: keep, y: top + 1.5, z: spec.z - 1, w: 6, h: 3, d: 4, color: stone })
  for (const dx of [-3.5, 3.5]) {
    pieces.push({ x: keep + dx, y: top + 2.5, z: spec.z - 1, w: 1.6, h: 5, d: 1.6, color: stone })
    gable(pieces, keep + dx, top + 5, spec.z - 1, 1.6, 1.6, 2.4, RENDER.city.keepRoof, true)
  }
  gable(pieces, keep, top + 3, spec.z - 1, 6, 4, 1.6, RENDER.city.keepRoof, true)
  const group = new Group()
  group.add(coloured(pieces))
  return group
}

function coloured(items: Piece[]): InstancedMesh {
  const mesh = new InstancedMesh(box, toonMaterial({ color: 0xffffff }), items.length)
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

function glowBlocks(items: number[][]): InstancedMesh {
  const mesh = new InstancedMesh(box, new MeshStandardMaterial({
    color: RENDER.city.window,
    emissive: new Color(RENDER.city.windowGlow),
    emissiveIntensity: RENDER.city.windowGlowStrength,
    roughness: 0.45,
  }), items.length)
  items.forEach((item, index) => {
    dummy.position.set(item[0], item[1], item[2])
    dummy.scale.set(item[3], item[4], item[5])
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
