import { Group, Mesh, PlaneGeometry, ShaderMaterial, Vector3 } from 'three'
import { put, stampGroup, type Stamp } from '../blocks'
import { DUNGEON_LOOK as L } from './look'

/** A small hash so a tile looks the same every time it is built. */
function h(a: number, b: number, c = 0): number {
  let v = Math.imul(a * 73856093 ^ b * 19349663 ^ c * 83492791, 0x9e3779b1)
  v ^= v >>> 15
  return ((v >>> 0) % 1000) / 1000
}

function pickTone(tones: number[], r: number): number {
  return tones[Math.floor(r * tones.length) % tones.length]
}

const FLOOR = [0x4a4f4a, 0x555a52, 0x434840, 0x5a5c52, 0x4e5048]
const BRICK = [0x575650, 0x4c4b46, 0x605d56, 0x52504a, 0x5a5850, 0x4f5650]
const MOSS = [0x3f5a36, 0x4a6a3c, 0x36502e]
const DARK = 0x1c1a18
const TIMBER = 0x3a281a
const IRON = 0x2c2e30

export interface CorridorTile {
  stamps: Stamp[]
  /** Torch flames within one period, local x. */
  torches: { x: number; y: number; z: number }[]
}

/** One period of the cellar corridor, from x = 0 to x = period. */
export function corridorPeriod(): CorridorTile {
  const out: Stamp[] = []
  const P = L.period
  const wz = L.wallZ
  const [w0] = L.waterZ
  // Flagstones on the walkway.
  for (let x = 0; x < P; x += 0.5) {
    for (let z = wz; z < w0 - 0.01; z += 0.5) {
      const r = h(Math.round(x * 2), Math.round(z * 2), 1)
      const dip = r > 0.85 ? -0.03 : 0
      put(out, x + 0.02, -0.2 + dip, z + 0.02, 0.46, 0.2, Math.min(0.46, w0 - z - 0.02), pickTone(FLOOR, r))
    }
  }
  // Curb along the water, then the near lip.
  put(out, 0, -0.12, w0, P, 0.14, 0.16, 0x3c3e38)
  put(out, 0, -0.45, w0 + 0.16, P, 0.12, L.waterZ[1] - w0 - 0.16, 0x1c2a2a)
  put(out, 0, -0.32, L.waterZ[1], P, 0.16, 0.3, 0x34362f)

  // Back wall: running-bond bricks, mossy at the foot.
  for (let row = 0; row < 12; row++) {
    const y = row * 0.25
    const shift = row % 2 ? 0.25 : 0
    for (let x = -shift; x < P; x += 0.5) {
      const x0 = Math.max(0, x)
      const x1 = Math.min(P, x + 0.5)
      const r = h(Math.round((x + 1) * 4), row, 2)
      const tone = row < 2 && r > 0.45 ? pickTone(MOSS, r) : pickTone(BRICK, r)
      put(out, x0 + 0.02, y + 0.02, wz - 0.2 + (r > 0.9 ? 0.03 : 0), x1 - x0 - 0.04, 0.21, 0.2, tone)
    }
  }
  // Mortar behind the bricks.
  put(out, 0, 0, wz - 0.24, P, 3, 0.06, 0x2a2622)

  // Pillars, each with an arch recess in the bay beside it.
  for (const px of [0, P / 2]) {
    put(out, px - 0.3, 0, wz - 0.05, 0.6, 3, 0.45, 0x5c5248)
    put(out, px - 0.36, 0, wz - 0.05, 0.72, 0.3, 0.52, 0x4a423a)
    put(out, px - 0.36, 2.35, wz - 0.05, 0.72, 0.2, 0.52, 0x4a423a)
    const bay = px + P / 4
    // Recess: a dark doorway with a stepped arch.
    put(out, bay - 0.8, 0, wz - 0.15, 1.6, 1.5, 0.1, DARK)
    for (let i = 0; i < 4; i++) {
      const w = 1.6 - i * 0.4
      put(out, bay - w / 2, 1.5 + i * 0.15, wz - 0.15, w, 0.15, 0.1, DARK)
      put(out, bay - w / 2 - 0.12, 1.5 + i * 0.15, wz - 0.02, 0.14, 0.17, 0.12, 0x7a6c5c)
      put(out, bay + w / 2 - 0.02, 1.5 + i * 0.15, wz - 0.02, 0.14, 0.17, 0.12, 0x7a6c5c)
    }
    if (px === 0) {
      // A rusted grate.
      for (let i = 0; i < 6; i++) put(out, bay - 0.65 + i * 0.26, 0, wz - 0.06, 0.06, 1.5, 0.06, IRON)
      put(out, bay - 0.75, 0.7, wz - 0.06, 1.5, 0.06, 0.06, IRON)
    } else {
      // Barrels and a crate stacked in the recess.
      barrel(out, bay - 0.45, wz + 0.1)
      barrel(out, bay + 0.25, wz + 0.05)
      put(out, bay - 0.15, 0.62, wz + 0.05, 0.5, 0.42, 0.45, 0x7a5434)
      put(out, bay - 0.15, 0.62, wz + 0.5, 0.5, 0.06, 0.02, 0x9a7048)
    }
  }
  // Ceiling beams with hanging chains.
  put(out, 0, 2.95, wz - 0.25, P, 0.25, 2.2, TIMBER)
  for (const bx of [0.2, P / 2 + 0.2]) put(out, bx - 0.15, 2.55, wz - 0.2, 0.3, 0.42, 2.3, 0x2e2014)
  for (let i = 0; i < 6; i++) put(out, P * 0.72, 2.05 + i * 0.15, -0.6, 0.05, 0.11, 0.05, IRON)

  // Puddles and weed on the walkway.
  put(out, P * 0.35, 0.001, -0.4, 0.7, 0.01, 0.4, 0x2a4c4e)
  put(out, P * 0.82, 0.001, 0.3, 0.5, 0.01, 0.35, 0x2a4c4e)
  for (let i = 0; i < 5; i++) put(out, 0.4 + i * 1.3, -0.05, w0 - 0.1, 0.12, 0.16 + h(i, 9) * 0.2, 0.1, pickTone(MOSS, h(i, 4)))

  // Torch brackets on the first pillar.
  const torches = [{ x: 0, y: 1.78, z: wz + 0.55 }]
  for (const t of torches) {
    put(out, t.x - 0.05, 1.45, wz + 0.38, 0.1, 0.1, 0.2, IRON)
    put(out, t.x - 0.08, 1.52, t.z - 0.08, 0.16, 0.18, 0.16, 0x3a2a1a)
    put(out, t.x - 0.11, 1.68, t.z - 0.11, 0.22, 0.22, 0.22, 0xff8a30, { emissive: 0xff7a20, intensity: 2.2 })
    put(out, t.x - 0.07, 1.86, t.z - 0.07, 0.14, 0.18, 0.14, 0xffc060, { emissive: 0xffb040, intensity: 2.4 })
    put(out, t.x - 0.035, 2.02, t.z - 0.035, 0.07, 0.1, 0.07, 0xfff0b0, { emissive: 0xffe090, intensity: 2.6 })
  }
  return { stamps: out, torches }
}

function barrel(out: Stamp[], x: number, z: number): void {
  put(out, x, 0, z, 0.5, 0.6, 0.45, 0x6a4628)
  put(out, x - 0.03, 0.08, z - 0.03, 0.56, 0.06, 0.51, 0x3a3a3a)
  put(out, x - 0.03, 0.46, z - 0.03, 0.56, 0.06, 0.51, 0x3a3a3a)
}

const WATER_VERT = /* glsl */ `
varying vec3 vPos;
void main() {
  vPos = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

/** Flat bands that drift, plus a warm smear under each torch. Kept in steps so it matches the toon ramp. */
const WATER_FRAG = /* glsl */ `
uniform float uTime;
uniform float uPeriod;
uniform float uOffset;
uniform vec3 uDeep;
uniform vec3 uMid;
uniform vec3 uFoam;
uniform vec3 uGlow;
varying vec3 vPos;
void main() {
  float x = vPos.x + uOffset;
  float z = -vPos.y;
  float w = sin(x * 2.3 + uTime * 0.9 + sin(z * 3.1 + uTime * 0.6) * 1.4) * 0.5 + 0.5;
  w += sin(x * 5.1 - uTime * 1.3 + z * 2.0) * 0.25;
  vec3 col = mix(uDeep, uMid, step(0.55, w));
  col = mix(col, uFoam, step(1.02, w));
  float torch = cos(6.2831853 * x / uPeriod) * 0.5 + 0.5;
  float near = smoothstep(0.75, 1.0, torch) * step(0.6, w + 0.25 * sin(uTime * 3.0 + x * 9.0));
  col += uGlow * near * 0.55;
  gl_FragColor = vec4(col, 1.0);
}
`

export interface Corridor {
  group: Group
  water: ShaderMaterial
  torchX: number[]
  torchY: number
  torchZ: number
}

export function buildCorridor(): Corridor {
  const tile = corridorPeriod()
  const group = new Group()
  const torchX: number[] = []
  for (let i = -L.reach; i <= L.reach; i++) {
    const piece = stampGroup(tile.stamps, 1)
    piece.position.x = i * L.period
    group.add(piece)
    for (const t of tile.torches) torchX.push(i * L.period + t.x)
  }
  const water = new ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPeriod: { value: L.period },
      uOffset: { value: L.period / 2 },
      uDeep: { value: new Vector3(0.04, 0.12, 0.13) },
      uMid: { value: new Vector3(0.09, 0.24, 0.24) },
      uFoam: { value: new Vector3(0.42, 0.62, 0.56) },
      uGlow: { value: new Vector3(1.0, 0.55, 0.2) },
    },
    vertexShader: WATER_VERT,
    fragmentShader: WATER_FRAG,
  })
  const [z0, z1] = L.waterZ
  const span = L.period * (L.reach * 2 + 1)
  const plane = new Mesh(new PlaneGeometry(span, z1 - z0 - 0.16, 1, 1), water)
  plane.rotation.x = -Math.PI / 2
  plane.position.set(L.period / 2, L.waterY, (z0 + 0.16 + z1) / 2)
  group.add(plane)
  const t = tile.torches[0]
  return { group, water, torchX, torchY: t.y, torchZ: t.z }
}
