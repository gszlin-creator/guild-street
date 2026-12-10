import { BufferGeometry, Color, Float32BufferAttribute, MathUtils, Mesh } from 'three'
import { RENDER } from './config'
import { addOutline, heroBody } from './rig'

// ---------------------------------------------------------------------------
// The character design language's sculpting kit (docs/ART-STYLE.md). Heroes, villagers and
// monsters are built from signed-distance shapes (soft-cornered boxes, tapered limbs, blended
// blobs) voxelised at RENDER.sculpt.res, with cavity shading baked into the vertex colours.
// A part is a Field: for a point in the part's local space, the distance to its surface
// (negative inside) and the colour there.
// ---------------------------------------------------------------------------

export type V3 = [number, number, number]
export type Field = (p: V3) => [number, number]

const len = (x: number, y: number, z: number): number => Math.hypot(x, y, z)

/** Ellipsoid centred on c with radii r. */
export function ellipsoid(p: V3, c: V3, r: V3): number {
  const k = len((p[0] - c[0]) / r[0], (p[1] - c[1]) / r[1], (p[2] - c[2]) / r[2])
  return (k - 1) * Math.min(r[0], r[1], r[2])
}

/** Box centred on c with half-size h and corner radius r: flat planes, bevelled edges. The base shape of the style. */
export function rbox(p: V3, c: V3, h: V3, r: number): number {
  const qx = Math.abs(p[0] - c[0]) - h[0] + r
  const qy = Math.abs(p[1] - c[1]) - h[1] + r
  const qz = Math.abs(p[2] - c[2]) - h[2] + r
  return len(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - r
}

/** Tapered capsule from a (radius ra) to b (radius rb), optionally squashed per axis. Returns [distance, t along a→b]. */
export function capsule(p: V3, a: V3, b: V3, ra: number, rb: number, squash: V3 = [1, 1, 1]): [number, number] {
  const px = (p[0] - a[0]) / squash[0], py = (p[1] - a[1]) / squash[1], pz = (p[2] - a[2]) / squash[2]
  const bx = (b[0] - a[0]) / squash[0], by = (b[1] - a[1]) / squash[1], bz = (b[2] - a[2]) / squash[2]
  const t = Math.max(0, Math.min(1, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz)))
  return [len(px - bx * t, py - by * t, pz - bz * t) - (ra + (rb - ra) * t), t]
}

/** Smooth union: blends two shapes over distance k (cheeks into skull, belly into chest). */
export function smin(a: number, b: number, k: number): number {
  const h = Math.max(k - Math.abs(a - b), 0) / k
  return Math.min(a, b) - h * h * k * 0.25
}

export function hash3(x: number, y: number, z: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453
  return s - Math.floor(s)
}

const FACES: [V3, number[][]][] = [
  [[1, 0, 0], [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]]],
  [[-1, 0, 0], [[0, 0, 1], [0, 1, 1], [0, 1, 0], [0, 0, 0]]],
  [[0, 1, 0], [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]]],
  [[0, -1, 0], [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]]],
  [[0, 0, 1], [[1, 0, 1], [1, 1, 1], [0, 1, 1], [0, 0, 1]]],
  [[0, 0, -1], [[0, 0, 0], [0, 1, 0], [1, 1, 0], [1, 0, 0]]],
]

const cache = new Map<string, BufferGeometry>()

/**
 * Voxelise a field inside the box min..max (local units) into a mesh with the shared hero
 * material. Geometry is cached by key, so give each distinct part a stable key.
 */
export function sculpt(key: string, field: Field, min: V3, max: V3, res: number = RENDER.sculpt.res): Mesh {
  const k = `${key}|${res}`
  let geo = cache.get(k)
  if (!geo) {
    geo = voxelise(field, min, max, res)
    cache.set(k, geo)
  }
  const mesh = new Mesh(geo, heroBody())
  mesh.castShadow = true
  mesh.receiveShadow = true
  if (RENDER.sculpt.outline) addOutline(mesh)
  return mesh
}

function voxelise(field: Field, min: V3, max: V3, res: number): BufferGeometry {
  const s = 1 / res
  const nx = Math.ceil((max[0] - min[0]) * res), ny = Math.ceil((max[1] - min[1]) * res), nz = Math.ceil((max[2] - min[2]) * res)
  const cells = new Map<number, number>()
  const id = (x: number, y: number, z: number): number => (x + 2) + (y + 2) * 1024 + (z + 2) * 1048576
  for (let x = 0; x < nx; x++) for (let y = 0; y < ny; y++) for (let z = 0; z < nz; z++) {
    const [d, c] = field([min[0] + (x + 0.5) * s, min[1] + (y + 0.5) * s, min[2] + (z + 0.5) * s])
    if (d <= 0) cells.set(id(x, y, z), c)
  }
  const { cavity, cavityMin, cavityMax, grain } = RENDER.sculpt
  const pos: number[] = [], nor: number[] = [], col: number[] = []
  const tmp = new Color()
  const order = [0, 1, 2, 0, 2, 3]
  for (const [key, hex] of cells) {
    const x = (key % 1024) - 2, y = (Math.floor(key / 1024) % 1024) - 2, z = Math.floor(key / 1048576) - 2
    if (FACES.every(([n]) => cells.has(id(x + n[0], y + n[1], z + n[2])))) continue
    // Cavity shading: voxels in creases (many filled neighbours) darken, ridges lighten a touch.
    let filled = 0
    for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) for (let c = -2; c <= 2; c++) if (cells.has(id(x + a, y + b, z + c))) filled++
    const cav = MathUtils.clamp(1.12 - (filled / 125) * cavity, cavityMin, cavityMax)
    tmp.setHex(hex).multiplyScalar(cav * (1 + (hash3(x, y, z) - 0.5) * grain))
    for (const [n, quad] of FACES) {
      if (cells.has(id(x + n[0], y + n[1], z + n[2]))) continue
      for (const i of order) {
        const q = quad[i]
        pos.push(min[0] + (x + q[0]) * s, min[1] + (y + q[1]) * s, min[2] + (z + q[2]) * s)
        nor.push(n[0], n[1], n[2])
        col.push(tmp.r, tmp.g, tmp.b)
      }
    }
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', new Float32BufferAttribute(pos, 3))
  geo.setAttribute('normal', new Float32BufferAttribute(nor, 3))
  geo.setAttribute('color', new Float32BufferAttribute(col, 3))
  return geo
}

/** A limb hanging down local y from a to b: a rounded-square section tapering from half-width ra to rb. */
export function limb(key: string, a: V3, b: V3, ra: number, rb: number, paint: (t: number, p: V3) => number, pad = 0.06): Mesh {
  const L = a[1] - b[1]
  const field: Field = (p) => {
    const t = MathUtils.clamp((a[1] - p[1]) / L, 0, 1)
    const hw = ra + (rb - ra) * t
    return [rbox(p, [0, (a[1] + b[1]) / 2, 0], [hw, L / 2 + hw * 0.4, hw * 0.95], hw * 0.55), paint(t, p)]
  }
  const lo: V3 = [Math.min(a[0], b[0]) - pad, Math.min(a[1], b[1]) - pad, Math.min(a[2], b[2]) - pad]
  const hi: V3 = [Math.max(a[0], b[0]) + pad, Math.max(a[1], b[1]) + pad, Math.max(a[2], b[2]) + pad]
  return sculpt(key, field, lo, hi)
}

/**
 * Eye language (docs/ART-STYLE.md). (ex, ey) is the point relative to the eye centre on a face looking down +z,
 * `side` is -1 or 1 so the glint mirrors, `k` scales the eye (1 = goblin-size head at res 100).
 * Each returns a colour, or null where the point is not part of the eye.
 */
/** Almond (humans, friendly races): cream almond tilted up at the outer corner, coloured iris, dark pupil, glint, lid crease. */
export function eyeAlmond(ex: number, ey: number, side: number, iris: number, crease: number, k = 1): number | null {
  const t = ey - side * ex * 0.25
  const h = 0.018 * k * Math.sqrt(Math.max(0, 1 - (ex / (0.029 * k)) ** 2))
  if (t > h && t < h + 0.008 * k && Math.abs(ex) < 0.027 * k) return crease
  if (Math.abs(t) > h) return null
  if (Math.hypot(ex - side * 0.006 * k, ey - 0.007 * k) < 0.005 * k) return 0xfff4d8
  if (Math.abs(ex) < 0.007 * k) return 0x3a1a0c
  if (Math.abs(ex) < 0.015 * k) return iris
  return 0xe6dab6
}

/** Slit (goblins, monsters): heavy upper lid over a glowing iris with a slit pupil and a small glint. */
export function eyeSlit(ex: number, ey: number, side: number, iris: number, lid: number, k = 1): number | null {
  if (ey > 0.003 * k && ey < 0.013 * k && Math.abs(ex) < 0.029 * k) return lid
  if (Math.hypot(ex / (0.026 * k), ey / (0.02 * k)) < 1 && ey <= 0.003 * k) {
    if (Math.hypot(ex - side * 0.011 * k, ey + 0.002 * k) < 0.005 * k) return 0xfff4d0
    return Math.abs(ex) < 0.005 * k ? 0x2a140a : iris
  }
  return null
}

/** Bead (tiny creatures): small dark-brown eye with one warm glint. */
export function eyeBead(ex: number, ey: number, side: number, k = 1): number | null {
  if (Math.hypot(ex - side * 0.005 * k, ey - 0.008 * k) < 0.0055 * k) return 0xfff4d8
  return Math.hypot(ex / (0.015 * k), ey / (0.019 * k)) < 1 ? 0x2a1a10 : null
}
