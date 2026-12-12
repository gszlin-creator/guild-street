// Light through the left town gate: the road out of the city. Soft additive shafts slant in from
// beyond the wall and pool on the cobbles inside, warm by day and cool and faint by night, with a
// slow shimmer. Out-of-city quests will start here later (docs/HANDOFF.md).
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, DoubleSide, Group, Mesh, MeshBasicMaterial } from 'three'
import { U } from './blocks'
import { RENDER } from './config'
import { streetBounds } from './edges'

export interface GateLight {
  group: Group
  step(seconds: number, night: boolean): void
}

/**
 * A grid quad from four corners (bilinear), with alpha per grid vertex from `alpha(u, v)`.
 * u runs a->b (and d->c), v runs a->d.
 */
function gradientQuad(a: number[], b: number[], c: number[], d: number[], nu: number, nv: number, alpha: (u: number, v: number) => number): BufferGeometry {
  const pos: number[] = []
  const col: number[] = []
  const idx: number[] = []
  for (let j = 0; j <= nv; j++) {
    const v = j / nv
    for (let i = 0; i <= nu; i++) {
      const u = i / nu
      for (let k = 0; k < 3; k++) {
        const top = a[k] + (b[k] - a[k]) * u
        const bot = d[k] + (c[k] - d[k]) * u
        pos.push(top + (bot - top) * v)
      }
      const al = alpha(u, v)
      col.push(1, 1, 1, al)
    }
  }
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const p = j * (nu + 1) + i
      idx.push(p, p + 1, p + nu + 2, p, p + nu + 2, p + nu + 1)
    }
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3))
  g.setAttribute('color', new BufferAttribute(new Float32Array(col), 4))
  g.setIndex(idx)
  return g
}

/** Separate rays within a sheet: bright streaks with dimmer gaps. */
const streak = (v: number, s: number): number => 0.35 + 0.65 * Math.pow(Math.sin(v * Math.PI * 3 + s * 1.7), 2)
const smooth = (t: number): number => t * t * (3 - 2 * t)
/** 0 at both ends, 1 in the middle band. */
const band = (t: number, edge: number): number => smooth(Math.min(1, Math.min(t, 1 - t) / edge))

export function createGateLight(): GateLight {
  const spec = RENDER.gateLight
  const edges = RENDER.edges
  const group = new Group()
  const { left } = streetBounds()
  // The painted arch opens toward +Z. Build the rays in local space and
  // rotate the old +X light direction to follow the paving through it.
  group.position.set(left + spec.x, 0, spec.z)
  group.rotation.y = -Math.PI / 2
  const wall = -.36
  const z0 = -spec.halfWidth
  const z1 = spec.halfWidth
  const top = edges.gateHeight * U * 0.85
  const material = new MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide, color: new Color(spec.day) })
  // Shafts: slanted sheets at several depths through the opening, bright at the gate, fading out.
  for (let s = 0; s < spec.sheets; s++) {
    const z = z0 + ((s + 0.5) / spec.sheets) * (z1 - z0)
    const ends = (s + 0.5) / spec.sheets
    const fade = band(ends, 0.3)
    const a = [wall, top, z]
    const b = [spec.reach, 0.02, z]
    const c = [spec.reach * 0.35, 0.02, z]
    const d = [wall, 0.15, z]
    const geo = gradientQuad(a, b, c, d, 10, 12, (u, v) => spec.sheetAlpha * fade * band(u, .17) * Math.pow(1 - u, 1.4) * band(v, 0.35) * streak(v, s))
    group.add(new Mesh(geo, material))
  }
  // The pool of light on the cobbles inside the gate.
  const pool = gradientQuad(
    [wall, 0.12, z0], [spec.reach, 0.12, z0], [spec.reach, 0.12, z1], [wall, 0.12, z1],
    10, 6, (u, v) => spec.poolAlpha * Math.pow(1 - u, 1.2) * band(u, .17) * band(v, .48),
  )
  group.add(new Mesh(pool, material))
  for (const m of group.children) (m as Mesh).renderOrder = 5
  const day = new Color(spec.day)
  const night = new Color(spec.night)
  return {
    group,
    step(seconds, isNight) {
      const shimmer = 1 + spec.shimmer * Math.sin(seconds * 0.7) * Math.sin(seconds * 0.23 + 1.3)
      material.color.copy(isNight ? night : day).multiplyScalar((isNight ? spec.nightGain : 1) * shimmer)
    },
  }
}
