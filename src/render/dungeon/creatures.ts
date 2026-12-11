import { Group, type Mesh } from 'three'
import type { MonsterId } from '../../data/monsters'
import { capsule, eyeBead, eyeSlit, ellipsoid, hash3, rbox, sculpt, smin, type Field, type V3 } from '../sculpt'

/**
 * Cellars and Chapel monsters in the character design language (docs/ART-STYLE.md):
 * sculpted from soft shapes with the shared kit, no outlines, creatures first (no human
 * faces on animals or blobs). Local units match the heroes: a goblin is about 0.9 tall.
 * Each builder returns a body (faces +z) with named joints the panel animates.
 */

export interface Creature {
  /** Static parts and joint groups, centred on the creature's footprint. */
  body: Group
  joints: Record<string, Group>
  /** Full size: width (x), depth along the facing direction (z) and height. */
  size: [number, number, number]
}

export type Shape = [number, number]

/** Smooth union of coloured shapes: the blend distance k, and the colour of whichever shape is nearest. */
export function union(k: number, ...shapes: Shape[]): Shape {
  let d = shapes[0][0]
  let best = shapes[0]
  for (let i = 1; i < shapes.length; i++) {
    d = smin(d, shapes[i][0], k)
    if (shapes[i][0] < best[0]) best = shapes[i]
  }
  return [d, best[1]]
}

export const sh = (d: number, c: number): Shape => [d, c]

/** A mesh hung from a joint at `pivot`: the mesh keeps its own coordinates, the joint turns about the pivot. */
export function hang(parent: Group, mesh: Mesh, pivot: V3): Group {
  const joint = new Group()
  joint.position.set(pivot[0], pivot[1], pivot[2])
  mesh.position.set(-pivot[0], -pivot[1], -pivot[2])
  joint.add(mesh)
  parent.add(joint)
  return joint
}

function tint(base: number, f: number): number {
  const r = Math.min(255, Math.round(((base >> 16) & 255) * f))
  const g = Math.min(255, Math.round(((base >> 8) & 255) * f))
  const b = Math.min(255, Math.round((base & 255) * f))
  return (r << 16) | (g << 8) | b
}

// --------------------------------------------------------------------------- bilge rat

const RAT = { fur: 0xb08a66, furDark: 0x8a664c, belly: 0xdcc09a, pink: 0xe29a98, pinkDark: 0xc07a7c, tooth: 0xf0e2b8, nose: 0xd06a74 }

function ratFur(p: V3, lowToo = true): number {
  const grain = hash3(Math.round(p[0] * 60), Math.round(p[1] * 60), Math.round(p[2] * 60))
  if (lowToo && p[1] < 0.12) return RAT.belly
  return grain > 0.78 ? RAT.furDark : RAT.fur
}

function rat(): Creature {
  const body = new Group()
  const joints: Record<string, Group> = {}

  const trunk: Field = (p) => {
    const main = ellipsoid(p, [0, 0.2, 0.0], [0.17, 0.15, 0.3])
    const haunch = ellipsoid(p, [0, 0.19, -0.12], [0.2, 0.17, 0.2])
    // Four stubby legs merged into the body, paws pink.
    const legs: Shape[] = []
    for (const sx of [-1, 1]) {
      legs.push(sh(rbox(p, [sx * 0.11, 0.05, 0.18], [0.04, 0.05, 0.05], 0.025), RAT.pink))
      legs.push(sh(rbox(p, [sx * 0.13, 0.05, -0.15], [0.05, 0.05, 0.07], 0.03), RAT.pink))
    }
    const [d, c] = union(0.05, sh(main, ratFur(p)), sh(haunch, ratFur(p)), ...legs)
    // Scruffy ridge down the back.
    const ridge = capsule(p, [0, 0.33, 0.2], [0, 0.34, -0.2], 0.02, 0.03)[0]
    return [Math.min(d, ridge), ridge < d ? RAT.furDark : c]
  }
  body.add(sculpt('rat:trunk', trunk, [-0.3, 0, -0.4], [0.3, 0.45, 0.4]))

  const head: Field = (p) => {
    const skull = ellipsoid(p, [0, 0.26, 0.36], [0.12, 0.11, 0.13])
    const snout = capsule(p, [0, 0.24, 0.42], [0, 0.21, 0.59], 0.075, 0.03)[0]
    const nose = ellipsoid(p, [0, 0.215, 0.6], [0.03, 0.025, 0.025])
    const teeth = Math.min(rbox(p, [-0.012, 0.165, 0.565], [0.011, 0.028, 0.008], 0.005), rbox(p, [0.012, 0.165, 0.565], [0.011, 0.028, 0.008], 0.005))
    const earL = ellipsoid(p, [-0.1, 0.37, 0.31], [0.06, 0.07, 0.02])
    const earR = ellipsoid(p, [0.1, 0.37, 0.31], [0.06, 0.07, 0.02])
    const [d0, c0] = union(0.04, sh(skull, ratFur(p, false)), sh(snout, ratFur(p, false)))
    const parts: Shape[] = [
      sh(d0, c0),
      sh(nose, RAT.nose),
      sh(teeth, RAT.tooth),
      sh(earL, p[0] > -0.1 ? RAT.pinkDark : RAT.pink),
      sh(earR, p[0] < 0.1 ? RAT.pinkDark : RAT.pink),
    ]
    const [d, cu] = union(0.012, ...parts)
    let c = cu
    // Bead eyes on the front slope of the skull, bigger than life.
    if (d < 0.012 && p[2] > 0.43 && Math.abs(p[0]) < 0.13) {
      for (const side of [-1, 1]) {
        const e = eyeBead(p[0] - side * 0.065, p[1] - 0.285, side, 2.6)
        if (e !== null) c = e
      }
    }
    return [d, c]
  }
  joints.head = hang(body, sculpt('rat:head', head, [-0.2, 0.1, 0.2], [0.2, 0.5, 0.68]), [0, 0.22, 0.28])

  const tail: Field = (p) => {
    const a = capsule(p, [0, 0.2, -0.28], [0, 0.1, -0.5], 0.04, 0.026)
    const b = capsule(p, [0, 0.1, -0.5], [0.06, 0.05, -0.7], 0.026, 0.018)
    const c = capsule(p, [0.06, 0.05, -0.7], [0.15, 0.16, -0.78], 0.018, 0.012)
    const [d] = union(0.03, sh(a[0], 0), sh(b[0], 0), sh(c[0], 0))
    return [d, p[2] < -0.74 ? RAT.pinkDark : RAT.pink]
  }
  joints.tail = hang(body, sculpt('rat:tail', tail, [-0.1, 0, -0.9], [0.3, 0.3, -0.2]), [0, 0.2, -0.28])
  // Centre the footprint along z: snout at +0.62, tail tip at -0.78.
  body.position.z = 0.08
  return { body, joints, size: [0.4, 1.0, 0.45] }
}

// --------------------------------------------------------------------------- cask slime

const SLIME = { base: 0x8adc6c, deep: 0x4a9a50, shine: 0xd0f8a8, wood: 0xa8743c, woodDark: 0x6e4a26, iron: 0x7e8288 }

function slime(): Creature {
  const body = new Group()
  const goo: Field = (p) => {
    const mass = ellipsoid(p, [0, 0.27, 0], [0.4, 0.27, 0.4])
    const dome = ellipsoid(p, [0.06, 0.4, -0.03], [0.24, 0.2, 0.24])
    const skirt = ellipsoid(p, [0, 0.06, 0], [0.47, 0.08, 0.47])
    const colour = (q: V3): number => {
      if (q[1] < 0.1) return SLIME.deep
      const spot = hash3(Math.round(q[0] * 24), Math.round(q[1] * 24), Math.round(q[2] * 24))
      if (q[1] > 0.5 && spot > 0.5) return SLIME.shine
      if (q[1] > 0.38 && spot > 0.85) return SLIME.shine
      return spot < 0.12 ? SLIME.deep : SLIME.base
    }
    let [d, c] = union(0.08, sh(mass, colour(p)), sh(dome, colour(p)), sh(skirt, SLIME.deep))
    // Cask hoop, half sunk in the slime, and the staves it swallowed.
    const hoop = Math.hypot(Math.hypot(p[0], p[2]) - 0.425, p[1] - 0.3) - 0.024
    const staveA = capsule(p, [-0.17, 0.36, -0.1], [-0.3, 0.78, -0.16], 0.03, 0.03)[0]
    const staveB = capsule(p, [0.2, 0.4, -0.05], [0.3, 0.72, 0.02], 0.03, 0.03)[0]
    const staveC = capsule(p, [0.02, 0.42, -0.2], [0.02, 0.62, -0.32], 0.028, 0.028)[0]
    const wood = Math.min(staveA, staveB, staveC)
    if (hoop < d) {
      d = hoop
      c = SLIME.iron
    }
    if (wood < d) {
      d = wood
      c = p[1] > 0.64 ? SLIME.woodDark : SLIME.wood
    }
    // Two glossy eyes on the front, set wide.
    if (d < 0.012 && p[2] > 0.2) {
      for (const side of [-1, 1]) {
        const e = eyeBead(p[0] - side * 0.13, p[1] - 0.33, side, 3.2)
        if (e !== null) c = e
      }
    }
    return [d, c]
  }
  body.add(sculpt('slime:goo', goo, [-0.52, 0, -0.52], [0.52, 0.85, 0.52]))
  return { body, joints: {}, size: [0.94, 0.94, 0.85] }
}

// --------------------------------------------------------------------------- shared helpers for the chapel set

/** Paint a pair of eyes onto a surface voxel: `fn` is one of the kit's eye functions, centred at (±spread, cy). */
export function eyesAt(p: V3, d: number, c: number, cy: number, spread: number, zMin: number, fn: (ex: number, ey: number, side: number) => number | null): number {
  if (d > 0.014 || p[2] < zMin) return c
  for (const side of [-1, 1]) {
    const e = fn(p[0] - side * spread, p[1] - cy, side)
    if (e !== null) return e
  }
  return c
}

export const speckle = (p: V3, scale = 36): number => hash3(Math.round(p[0] * scale), Math.round(p[1] * scale), Math.round(p[2] * scale))

// --------------------------------------------------------------------------- barnacle acolyte

const ACO = { robe: 0x4e7474, hem: 0x3a5858, trim: 0x86b0a8, barn: 0xe6dcc0, hood: 0x3a5c5c, dark: 0x101c1c, brass: 0xd0a040, brassDark: 0x8a6a28, skin: 0x9cb8a8, glow: 0xffc050 }

function acolyte(): Creature {
  const body = new Group()
  const joints: Record<string, Group> = {}
  const trunk: Field = (p) => {
    const robe = ellipsoid(p, [0, 0.5, -0.02], [0.27, 0.5, 0.24])
    const hem = ellipsoid(p, [0, 0.1, 0], [0.35, 0.12, 0.3])
    const hump = ellipsoid(p, [0, 0.8, -0.14], [0.2, 0.2, 0.16])
    const barns = [[-0.14, 0.9, -0.2], [0.1, 0.84, -0.26], [0.2, 0.2, 0.1], [-0.25, 0.14, -0.1], [0.0, 0.18, -0.3]]
    const bumps: Shape[] = barns.map((b) => sh(ellipsoid(p, [b[0], b[1], b[2]], [0.05, 0.045, 0.05]), ACO.barn))
    const [d, c] = union(0.06, sh(robe, p[2] > 0.1 && Math.abs(p[0]) < 0.07 ? ACO.trim : ACO.robe), sh(hem, ACO.hem), sh(hump, ACO.robe), ...bumps)
    return [d, speckle(p) > 0.86 && (p[1] < 0.2 || p[1] > 0.7) ? ACO.barn : c]
  }
  body.add(sculpt('acolyte:trunk', trunk, [-0.5, 0, -0.45], [0.5, 1.0, 0.45]))

  const head: Field = (p) => {
    const hood = ellipsoid(p, [0, 0.98, 0.0], [0.18, 0.2, 0.18])
    const tip = ellipsoid(p, [0, 1.14, -0.07], [0.07, 0.11, 0.07])
    const [d, c0] = union(0.05, sh(hood, ACO.hood), sh(tip, ACO.hood))
    // The hood's opening: a dark hollow with two glowing slit eyes.
    const hollow = ellipsoid(p, [0, 0.97, 0.12], [0.12, 0.11, 0.08])
    let c = hollow < 0.01 && p[2] > 0.08 ? ACO.dark : c0
    c = eyesAt(p, d, c, 0.99, 0.055, 0.11, (ex, ey, side) => eyeSlit(ex, ey, side, ACO.glow, ACO.dark, 1.5))
    return [d, c]
  }
  joints.head = hang(body, sculpt('acolyte:head', head, [-0.3, 0.7, -0.3], [0.3, 1.3, 0.3]), [0, 0.9, 0])

  const armR: Field = (p) => {
    const arm = capsule(p, [0.27, 0.8, 0], [0.3, 0.52, 0.2], 0.065, 0.05)[0]
    const hand = ellipsoid(p, [0.3, 0.5, 0.22], [0.055, 0.05, 0.055])
    const chain = capsule(p, [0.3, 0.5, 0.22], [0.32, 0.26, 0.28], 0.012, 0.012)[0]
    const censer = ellipsoid(p, [0.32, 0.2, 0.28], [0.08, 0.075, 0.08])
    const [d, c] = union(0.03, sh(arm, ACO.robe), sh(hand, ACO.skin), sh(chain, ACO.brassDark), sh(censer, p[1] > 0.22 ? ACO.brass : ACO.brassDark))
    return [d, c]
  }
  joints.armR = hang(body, sculpt('acolyte:armR', armR, [0.1, 0.05, -0.1], [0.5, 0.95, 0.5]), [0.27, 0.8, 0])
  const armL: Field = (p) => {
    const arm = capsule(p, [-0.27, 0.8, 0], [-0.3, 0.45, 0.1], 0.065, 0.05)[0]
    const hand = ellipsoid(p, [-0.3, 0.42, 0.11], [0.055, 0.05, 0.055])
    const [d, c] = union(0.03, sh(arm, ACO.robe), sh(hand, ACO.skin))
    return [d, c]
  }
  joints.armL = hang(body, sculpt('acolyte:armL', armL, [-0.5, 0.25, -0.1], [-0.1, 0.95, 0.3]), [-0.27, 0.8, 0])
  body.position.z = 0
  return { body, joints, size: [0.7, 0.65, 1.15] }
}

// --------------------------------------------------------------------------- candle wisp

const CAN = { wax: 0xf0e4c4, waxDark: 0xc8b890, drip: 0xe4d6b0, flame: 0xffd860, flameCore: 0xfff2b0, wick: 0x3a2a20, glow: 0xffa030, lid: 0x8a6a3c }

function candlewisp(): Creature {
  const body = new Group()
  const field: Field = (p) => {
    const cols = [
      { c: [0, 0.3, 0] as V3, h: [0.1, 0.3, 0.1] as V3 },
      { c: [-0.16, 0.22, 0.08] as V3, h: [0.08, 0.22, 0.08] as V3 },
      { c: [0.15, 0.18, -0.06] as V3, h: [0.08, 0.18, 0.08] as V3 },
    ]
    const shapes: Shape[] = cols.map((q) => sh(rbox(p, q.c, q.h, 0.045), speckle(p, 28) > 0.82 ? CAN.waxDark : CAN.wax))
    shapes.push(sh(ellipsoid(p, [0, 0.05, 0], [0.32, 0.07, 0.3]), CAN.drip))
    shapes.push(sh(capsule(p, [-0.1, 0.55, 0.09], [-0.12, 0.2, 0.12], 0.025, 0.03)[0], CAN.drip))
    shapes.push(sh(capsule(p, [0.08, 0.5, 0.0], [0.1, 0.15, 0.1], 0.02, 0.03)[0], CAN.drip))
    for (const q of cols) {
      const top = q.c[1] + q.h[1]
      shapes.push(sh(capsule(p, [q.c[0], top, q.c[2]], [q.c[0], top + 0.05, q.c[2]], 0.01, 0.008)[0], CAN.wick))
      shapes.push(sh(ellipsoid(p, [q.c[0], top + 0.1, q.c[2]], [0.045, 0.09, 0.045]), p[1] > top + 0.1 ? CAN.flameCore : CAN.flame))
    }
    const [d, c0] = union(0.05, ...shapes)
    const c = eyesAt(p, d, c0, 0.38, 0.045, 0.08, (ex, ey, side) => eyeSlit(ex, ey, side, CAN.glow, CAN.lid, 1.6))
    return [d, c]
  }
  body.add(sculpt('candlewisp:all', field, [-0.4, 0, -0.38], [0.4, 0.85, 0.4]))
  return { body, joints: {}, size: [0.7, 0.7, 0.8] }
}

// --------------------------------------------------------------------------- pew crab

const CRAB = { shell: 0xd8643c, shellDark: 0xa8442c, belly: 0xf0b890, wood: 0x946238, woodDark: 0x6a4228, barn: 0xe6dcc0, claw: 0xe87848 }

function pewcrab(): Creature {
  const body = new Group()
  const joints: Record<string, Group> = {}
  const main: Field = (p) => {
    const shapes: Shape[] = []
    shapes.push(sh(ellipsoid(p, [0, 0.14, 0.02], [0.25, 0.1, 0.19]), p[1] < 0.1 ? CRAB.belly : CRAB.shell))
    // A pew plank and its backrest, grown onto its back.
    shapes.push(sh(rbox(p, [0, 0.26, -0.02], [0.33, 0.05, 0.2], 0.025), speckle(p, 30) > 0.8 ? CRAB.woodDark : CRAB.wood))
    shapes.push(sh(rbox(p, [0, 0.4, -0.17], [0.31, 0.15, 0.035], 0.02), speckle(p, 30) > 0.78 ? CRAB.woodDark : CRAB.wood))
    shapes.push(sh(ellipsoid(p, [0.2, 0.43, -0.17], [0.05, 0.04, 0.04]), CRAB.barn))
    shapes.push(sh(ellipsoid(p, [-0.12, 0.34, -0.12], [0.04, 0.035, 0.04]), CRAB.barn))
    for (const side of [-1, 1]) {
      for (const z of [-0.1, 0.02, 0.12]) {
        const a = capsule(p, [side * 0.2, 0.14, z], [side * 0.38, 0.22, z + 0.02], 0.028, 0.024)[0]
        const b = capsule(p, [side * 0.38, 0.22, z + 0.02], [side * 0.46, 0.01, z + 0.04], 0.024, 0.016)[0]
        shapes.push(sh(Math.min(a, b), CRAB.shellDark))
      }
      // Eye stalks with bead eyes on the tips.
      shapes.push(sh(capsule(p, [side * 0.07, 0.2, 0.15], [side * 0.08, 0.34, 0.2], 0.02, 0.018)[0], CRAB.shell))
      shapes.push(sh(ellipsoid(p, [side * 0.08, 0.36, 0.21], [0.045, 0.045, 0.045]), CRAB.shell))
    }
    const [d, c0] = union(0.03, ...shapes)
    let c = c0
    if (d < 0.014 && p[2] > 0.22 && p[1] > 0.3) {
      for (const side of [-1, 1]) {
        const e = eyeBead(p[0] - side * 0.08, p[1] - 0.365, side, 2.2)
        if (e !== null) c = e
      }
    }
    return [d, c]
  }
  body.add(sculpt('pewcrab:main', main, [-0.55, -0.02, -0.35], [0.55, 0.62, 0.38]))
  const claws: Field = (p) => {
    const shapes: Shape[] = []
    for (const side of [-1, 1]) {
      shapes.push(sh(capsule(p, [side * 0.2, 0.15, 0.14], [side * 0.22, 0.16, 0.34], 0.04, 0.035)[0], CRAB.shellDark))
      shapes.push(sh(ellipsoid(p, [side * 0.22, 0.17, 0.42], [0.1, 0.07, 0.11]), CRAB.claw))
      shapes.push(sh(rbox(p, [side * 0.18, 0.17, 0.53], [0.03, 0.035, 0.06], 0.015), CRAB.belly))
    }
    const [d, c] = union(0.025, ...shapes)
    return [d, c]
  }
  joints.head = hang(body, sculpt('pewcrab:claws', claws, [-0.4, 0.05, 0.05], [0.4, 0.3, 0.65]), [0, 0.14, 0.14])
  body.position.z = -0.06
  return { body, joints, size: [0.95, 0.85, 0.5] }
}

// --------------------------------------------------------------------------- bell mimic

const BELL = { bronze: 0xc8923c, dark: 0x8a5e28, rim: 0xe0b058, tongue: 0xd8606a, tooth: 0xf0e4c0, glow: 0xb8e060, lid: 0x6a4a20 }

function bellmimic(): Creature {
  const body = new Group()
  const joints: Record<string, Group> = {}
  const base: Field = (p) => {
    const shapes: Shape[] = []
    const ring = Math.hypot(Math.hypot(p[0], p[2]) - 0.36, p[1] - 0.12) - 0.075
    shapes.push(sh(ring, BELL.rim))
    for (const [x, z] of [[-0.26, 0.24], [0.26, 0.24], [-0.26, -0.24], [0.26, -0.24]]) shapes.push(sh(rbox(p, [x, 0.04, z], [0.06, 0.05, 0.06], 0.03), BELL.dark))
    // Teeth around the rim, and the clapper out as a tongue.
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2
      shapes.push(sh(ellipsoid(p, [Math.cos(a) * 0.3, 0.2, Math.sin(a) * 0.3], [0.03, 0.06, 0.03]), BELL.tooth))
    }
    shapes.push(sh(capsule(p, [0, 0.3, 0.08], [0, 0.16, 0.34], 0.05, 0.045)[0], BELL.tongue))
    const [d, c] = union(0.02, ...shapes)
    return [d, c]
  }
  body.add(sculpt('bellmimic:base', base, [-0.5, -0.02, -0.5], [0.5, 0.5, 0.55]))
  const dome: Field = (p) => {
    const bell = ellipsoid(p, [0, 0.34, 0], [0.34, 0.3, 0.34])
    const d0 = Math.max(bell, 0.14 - p[1])
    const crown = capsule(p, [0, 0.62, 0], [0, 0.7, 0], 0.07, 0.05)[0]
    const [d, c0] = union(0.04, sh(d0, p[1] < 0.2 ? BELL.rim : speckle(p, 26) > 0.82 ? BELL.dark : BELL.bronze), sh(crown, BELL.dark))
    const c = eyesAt(p, d, c0, 0.4, 0.1, 0.2, (ex, ey, side) => eyeSlit(ex, ey, side, BELL.glow, BELL.lid, 2))
    return [d, c]
  }
  joints.lid = hang(body, sculpt('bellmimic:dome', dome, [-0.45, 0.1, -0.45], [0.45, 0.8, 0.45]), [0, 0.12, -0.34])
  body.position.z = 0
  return { body, joints, size: [0.85, 0.8, 0.75] }
}

// --------------------------------------------------------------------------- the drowned abbess

const ABB = { robe: 0x3e6272, hem: 0x2c4858, stripe: 0x6c9aa4, wimple: 0xdadfca, veil: 0x4a7482, dark: 0x0c181c, kelp: 0x4e8040, kelpDark: 0x35602e, coral: 0xe4907a, brass: 0xd8a844, skin: 0xa8c4b8, glow: 0xa8f0e0, barn: 0xe6dcc0 }

function abbess(): Creature {
  const body = new Group()
  const joints: Record<string, Group> = {}
  const trunk: Field = (p) => {
    const shapes: Shape[] = []
    shapes.push(sh(ellipsoid(p, [0, 0.95, 0], [0.4, 0.95, 0.32]), p[2] > 0.15 && Math.abs(p[0]) < 0.1 ? ABB.stripe : ABB.robe))
    shapes.push(sh(ellipsoid(p, [0, 0.14, 0], [0.62, 0.16, 0.55]), ABB.hem))
    shapes.push(sh(ellipsoid(p, [0, 1.5, 0], [0.38, 0.14, 0.27]), ABB.robe))
    // Folded left arm across the chest.
    shapes.push(sh(capsule(p, [-0.36, 1.5, 0], [-0.14, 1.2, 0.27], 0.09, 0.07)[0], ABB.robe))
    shapes.push(sh(ellipsoid(p, [-0.1, 1.17, 0.3], [0.07, 0.06, 0.07]), ABB.skin))
    // Kelp trailing from the shoulders and the hem.
    for (const [x, z] of [[-0.3, -0.2], [0.25, -0.24], [-0.5, 0.2], [0.52, 0.15], [0.0, -0.4]]) {
      shapes.push(sh(capsule(p, [x, 1.4, z], [x * 1.1, 0.35, z], 0.04, 0.025)[0], speckle(p, 20) > 0.5 ? ABB.kelp : ABB.kelpDark))
    }
    for (const b of [[0.3, 0.3, 0.4], [-0.45, 0.2, 0.3], [0.1, 1.6, -0.22], [-0.25, 0.28, -0.45]]) shapes.push(sh(ellipsoid(p, [b[0], b[1], b[2]], [0.07, 0.06, 0.07]), ABB.barn))
    const [d, c] = union(0.08, ...shapes)
    return [d, c]
  }
  body.add(sculpt('abbess:trunk', trunk, [-0.75, 0, -0.65], [0.75, 1.75, 0.65]))
  const head: Field = (p) => {
    const wimple = ellipsoid(p, [0, 1.8, 0.02], [0.2, 0.25, 0.2])
    const veil = ellipsoid(p, [0, 1.98, -0.02], [0.23, 0.08, 0.22])
    const back = ellipsoid(p, [0, 1.7, -0.1], [0.22, 0.3, 0.16])
    const spikes: Shape[] = [-0.1, 0, 0.1].map((x, i) => sh(capsule(p, [x, 2.0, 0], [x * 1.4, 2.12 + (i === 1 ? 0.05 : 0), -0.02], 0.025, 0.01)[0], ABB.coral))
    const [d, c0] = union(0.05, sh(wimple, ABB.wimple), sh(veil, ABB.veil), sh(back, ABB.veil), ...spikes)
    const hollow = ellipsoid(p, [0, 1.79, 0.15], [0.13, 0.14, 0.09])
    let c = hollow < 0.01 && p[2] > 0.1 ? ABB.dark : c0
    c = eyesAt(p, d, c, 1.81, 0.06, 0.13, (ex, ey, side) => eyeSlit(ex, ey, side, ABB.glow, ABB.dark, 1.8))
    return [d, c]
  }
  joints.head = hang(body, sculpt('abbess:head', head, [-0.4, 1.4, -0.4], [0.4, 2.3, 0.4]), [0, 1.62, 0])
  const armR: Field = (p) => {
    const arm = capsule(p, [0.38, 1.5, 0], [0.5, 1.16, 0.25], 0.09, 0.065)[0]
    const hand = ellipsoid(p, [0.52, 1.12, 0.28], [0.07, 0.06, 0.07])
    const handle = capsule(p, [0.52, 1.12, 0.28], [0.52, 1.0, 0.3], 0.015, 0.015)[0]
    const bell = Math.max(ellipsoid(p, [0.52, 0.95, 0.3], [0.11, 0.1, 0.11]), 0.88 - p[1])
    const [d, c] = union(0.03, sh(arm, ABB.robe), sh(hand, ABB.skin), sh(handle, ABB.brass), sh(bell, ABB.brass))
    return [d, c]
  }
  joints.armR = hang(body, sculpt('abbess:armR', armR, [0.2, 0.8, -0.1], [0.8, 1.65, 0.6]), [0.38, 1.5, 0])
  body.position.z = 0
  return { body, joints, size: [1.3, 1.1, 2.15] }
}

// --------------------------------------------------------------------------- drowned smuggler

const SMU = { coat: 0x4a5a6e, coatDark: 0x364458, skin: 0x9cc0b4, skinDark: 0x7ca094, kelp: 0x4e8040, sack: 0xb89a62, sackDark: 0x8a7040, belt: 0x6a4a28, brass: 0xd0a040, iron: 0x80868e, glow: 0xffc860, dark: 0x101820, barn: 0xe6dcc0 }

function smuggler(): Creature {
  const body = new Group()
  const joints: Record<string, Group> = {}
  const trunk: Field = (p) => {
    const shapes: Shape[] = []
    shapes.push(sh(ellipsoid(p, [0, 0.55, 0], [0.26, 0.4, 0.22]), speckle(p, 30) > 0.84 ? SMU.coatDark : SMU.coat))
    shapes.push(sh(ellipsoid(p, [0, 0.2, 0], [0.3, 0.2, 0.25]), SMU.coatDark))
    shapes.push(sh(rbox(p, [0, 0.42, 0], [0.27, 0.04, 0.23], 0.02), SMU.belt))
    shapes.push(sh(rbox(p, [0, 0.42, 0.22], [0.04, 0.035, 0.012], 0.01), SMU.brass))
    // The cargo he never delivered, strapped to his back.
    shapes.push(sh(rbox(p, [0, 0.72, -0.28], [0.2, 0.22, 0.13], 0.07), speckle(p, 24) > 0.8 ? SMU.sackDark : SMU.sack))
    shapes.push(sh(ellipsoid(p, [0.12, 0.2, -0.04], [0.06, 0.05, 0.06]), SMU.barn))
    // Boots: two squat pads.
    shapes.push(sh(rbox(p, [-0.12, 0.04, 0.05], [0.09, 0.05, 0.12], 0.03), SMU.coatDark))
    shapes.push(sh(rbox(p, [0.12, 0.04, 0.05], [0.09, 0.05, 0.12], 0.03), SMU.coatDark))
    const [d, c] = union(0.05, ...shapes)
    return [d, c]
  }
  body.add(sculpt('smuggler:trunk', trunk, [-0.45, -0.02, -0.5], [0.45, 1.0, 0.45]))
  const head: Field = (p) => {
    const shapes: Shape[] = [sh(ellipsoid(p, [0, 0.9, 0.04], [0.17, 0.17, 0.16]), SMU.skin), sh(ellipsoid(p, [0, 0.79, 0.07], [0.12, 0.07, 0.12]), SMU.skinDark)]
    for (const x of [-0.1, -0.03, 0.05, 0.11]) shapes.push(sh(capsule(p, [x, 1.0, -0.05], [x * 1.5, 0.72, -0.14], 0.03, 0.015)[0], SMU.kelp))
    const [d, c0] = union(0.04, ...shapes)
    let c = c0
    if (d < 0.014 && p[2] > 0.1 && p[1] > 0.82 && p[1] < 0.98) {
      const hollow = ellipsoid(p, [0, 0.91, 0.13], [0.14, 0.06, 0.05])
      if (hollow < 0.02) c = SMU.dark
    }
    c = eyesAt(p, d, c, 0.92, 0.06, 0.12, (ex, ey, side) => eyeSlit(ex, ey, side, SMU.glow, SMU.dark, 1.4))
    return [d, c]
  }
  joints.head = hang(body, sculpt('smuggler:head', head, [-0.3, 0.6, -0.3], [0.3, 1.15, 0.3]), [0, 0.78, 0])
  const armR: Field = (p) => {
    const arm = capsule(p, [0.27, 0.72, 0], [0.32, 0.5, 0.22], 0.065, 0.05)[0]
    const hand = ellipsoid(p, [0.32, 0.48, 0.24], [0.055, 0.05, 0.055])
    const pole = capsule(p, [0.32, 0.1, 0.24], [0.32, 1.05, 0.24], 0.018, 0.018)[0]
    const hook = capsule(p, [0.32, 1.05, 0.24], [0.2, 1.1, 0.24], 0.018, 0.014)[0]
    const [d, c] = union(0.03, sh(arm, SMU.coat), sh(hand, SMU.skin), sh(pole, SMU.belt), sh(hook, SMU.iron))
    return [d, c]
  }
  joints.armR = hang(body, sculpt('smuggler:armR', armR, [0.1, 0.0, 0.05], [0.5, 1.2, 0.45]), [0.27, 0.72, 0])
  const armL: Field = (p) => {
    const arm = capsule(p, [-0.27, 0.72, 0], [-0.3, 0.4, 0.06], 0.065, 0.05)[0]
    const hand = ellipsoid(p, [-0.3, 0.37, 0.07], [0.055, 0.05, 0.055])
    const [d, c] = union(0.03, sh(arm, SMU.coat), sh(hand, SMU.skin))
    return [d, c]
  }
  joints.armL = hang(body, sculpt('smuggler:armL', armL, [-0.5, 0.2, -0.1], [-0.1, 0.85, 0.25]), [-0.27, 0.72, 0])
  return { body, joints, size: [0.75, 0.8, 1.1] }
}

// --------------------------------------------------------------------------- sump eel

const EEL = { back: 0x44646a, backDark: 0x2e4850, belly: 0xc8d4a8, fin: 0x6a8a7a, iron: 0x6a6e76, glow: 0xffd070, dark: 0x101c20, tooth: 0xf0e8cc, mouth: 0xd8606a }

function eel(): Creature {
  const body = new Group()
  const joints: Record<string, Group> = {}
  const trunk: Field = (p) => {
    // A drain grate it rises from, and the S-curve of its body.
    const grate = Math.hypot(Math.hypot(p[0], p[2]) - 0.3, p[1] - 0.03) - 0.04
    const bars = Math.min(rbox(p, [0, 0.03, 0], [0.3, 0.025, 0.02], 0.01), rbox(p, [0, 0.03, 0], [0.02, 0.025, 0.3], 0.01))
    const pts: V3[] = [[0, 0.02, -0.1], [-0.12, 0.3, -0.05], [0.1, 0.62, -0.02], [-0.04, 0.9, 0.04], [0, 1.1, 0.1]]
    const rs = [0.15, 0.13, 0.11, 0.095, 0.085]
    let seg = 1
    for (let i = 0; i < pts.length - 1; i++) seg = Math.min(seg, capsule(p, pts[i], pts[i + 1], rs[i], rs[i + 1])[0])
    const fin = capsule(p, [-0.04, 0.5, -0.12], [0.08, 0.95, -0.1], 0.02, 0.015, [1, 1, 0.4])[0]
    const [d, c0] = union(0.05, sh(seg, p[2] > 0.0 && p[1] < 0.95 ? EEL.belly : speckle(p, 26) > 0.8 ? EEL.backDark : EEL.back), sh(fin, EEL.fin))
    const metal = Math.min(grate, bars)
    return metal < d ? [metal, EEL.iron] : [d, c0]
  }
  body.add(sculpt('eel:trunk', trunk, [-0.4, -0.02, -0.4], [0.4, 1.25, 0.4]))
  const head: Field = (p) => {
    const skull = ellipsoid(p, [0, 1.12, 0.14], [0.11, 0.1, 0.17])
    const jaw = ellipsoid(p, [0, 1.04, 0.2], [0.08, 0.04, 0.15])
    const [d, c0] = union(0.03, sh(skull, EEL.back), sh(jaw, EEL.belly))
    let c = c0
    // Open mouth line and teeth along the front.
    if (d < 0.014 && p[2] > 0.2 && Math.abs(p[1] - 1.075) < 0.012) c = EEL.mouth
    else if (d < 0.014 && p[2] > 0.25 && Math.abs(p[1] - 1.075) < 0.035 && speckle(p, 40) > 0.5) c = EEL.tooth
    c = eyesAt(p, d, c, 1.15, 0.08, 0.12, (ex, ey, side) => eyeSlit(ex, ey, side, EEL.glow, EEL.dark, 1.2))
    return [d, c]
  }
  joints.head = hang(body, sculpt('eel:head', head, [-0.25, 0.9, -0.1], [0.25, 1.3, 0.5]), [0, 1.0, 0.05])
  body.position.z = 0
  return { body, joints, size: [0.6, 0.6, 1.3] }
}

// --------------------------------------------------------------------------- lamp wisp

const LAMP = { iron: 0x4c5260, ironLight: 0x7a8294, glass: 0xc8e4e0, flame: 0xffb840, core: 0xfff0a8, dark: 0x201810 }

function wisp(): Creature {
  const body = new Group()
  const field: Field = (p) => {
    const shapes: Shape[] = []
    // Cage: base plate, cap, and four corner bars around a big flame.
    shapes.push(sh(rbox(p, [0, 0.0, 0], [0.17, 0.03, 0.17], 0.015), LAMP.iron))
    shapes.push(sh(rbox(p, [0, 0.62, 0], [0.19, 0.04, 0.19], 0.02), LAMP.iron))
    shapes.push(sh(ellipsoid(p, [0, 0.73, 0], [0.12, 0.07, 0.12]), LAMP.ironLight))
    shapes.push(sh(Math.hypot(Math.hypot(p[0], p[1] - 0.84), p[2]) - 0.1 < 0 && p[1] > 0.8 ? -0.01 : 1, LAMP.ironLight))
    for (const [x, z] of [[-0.16, -0.16], [0.16, -0.16], [-0.16, 0.16], [0.16, 0.16]]) shapes.push(sh(capsule(p, [x, 0.0, z], [x, 0.62, z], 0.022, 0.022)[0], LAMP.iron))
    const flame = ellipsoid(p, [0, 0.33, 0], [0.14, 0.26, 0.14])
    const core = ellipsoid(p, [0, 0.28, 0.01], [0.08, 0.15, 0.08])
    shapes.push(sh(flame, LAMP.flame), sh(core, LAMP.core))
    // The wisp trailing under it.
    shapes.push(sh(ellipsoid(p, [0, -0.1, -0.02], [0.09, 0.14, 0.09]), LAMP.flame))
    shapes.push(sh(ellipsoid(p, [0.02, -0.28, -0.04], [0.05, 0.1, 0.05]), LAMP.flame))
    const [d, c0] = union(0.03, ...shapes)
    let c = c0
    if (d < 0.014 && p[2] > 0.1 && p[1] > 0.1 && p[1] < 0.5) {
      for (const side of [-1, 1]) {
        const e = eyeBead(p[0] - side * 0.06, p[1] - 0.36, side, 2.3)
        if (e !== null) c = e
      }
    }
    return [d, c]
  }
  body.add(sculpt('wisp:all', field, [-0.3, -0.45, -0.3], [0.3, 0.95, 0.3]))
  return { body, joints: {}, size: [0.55, 0.55, 0.9] }
}

// --------------------------------------------------------------------------- crate mimic

const CRATE = { wood: 0xa87c46, woodDark: 0x6e4c28, band: 0xd04830, nail: 0xc8c0b0, tongue: 0xd8606a, tooth: 0xf0e8cc, glow: 0xf0c050, dark: 0x181008, rope: 0xd8c898 }

function mimic(): Creature {
  const body = new Group()
  const joints: Record<string, Group> = {}
  const base: Field = (p) => {
    const shapes: Shape[] = []
    const hollow = rbox(p, [0, 0.3, 0], [0.31, 0.2, 0.31], 0.02)
    const outer = rbox(p, [0, 0.22, 0], [0.38, 0.22, 0.38], 0.04)
    // Open-topped crate: planks with the inside dark.
    const shell = Math.max(outer, -hollow - 0.0)
    shapes.push(sh(shell, speckle(p, 24) > 0.8 ? CRATE.woodDark : CRATE.wood))
    shapes.push(sh(rbox(p, [0, 0.05, 0], [0.34, 0.04, 0.34], 0.02), CRATE.woodDark))
    for (const [x, z] of [[-0.3, 0.3], [0.3, 0.3], [-0.3, -0.3], [0.3, -0.3]]) shapes.push(sh(rbox(p, [x, 0.04, z], [0.07, 0.05, 0.07], 0.03), CRATE.woodDark))
    for (let i = 0; i < 6; i++) {
      const x = -0.25 + i * 0.1
      shapes.push(sh(ellipsoid(p, [x, 0.39, 0.3], [0.035, 0.07, 0.03]), CRATE.tooth))
    }
    shapes.push(sh(capsule(p, [0, 0.3, 0.1], [0, 0.18, 0.5], 0.06, 0.05)[0], CRATE.tongue))
    // Warning band, stamped across the front.
    const band = Math.abs(p[1] - 0.2) < 0.04 && p[2] > 0.3 ? -0.01 : 1
    const [d, c0] = union(0.015, ...shapes)
    const c = band < 0 && d < 0.02 ? CRATE.band : d < 0.014 && speckle(p, 50) > 0.97 ? CRATE.nail : c0
    return [d, c]
  }
  body.add(sculpt('mimic:base', base, [-0.5, -0.02, -0.45], [0.5, 0.55, 0.65]))
  const lid: Field = (p) => {
    const slab = rbox(p, [0, 0.46, 0], [0.4, 0.05, 0.4], 0.025)
    const rib = Math.min(rbox(p, [-0.2, 0.52, 0], [0.04, 0.03, 0.4], 0.015), rbox(p, [0.2, 0.52, 0], [0.04, 0.03, 0.4], 0.015))
    const rope = capsule(p, [-0.1, 0.56, 0.1], [0.1, 0.56, 0.1], 0.025, 0.025)[0]
    const [d, c0] = union(0.015, sh(slab, speckle(p, 24) > 0.8 ? CRATE.woodDark : CRATE.wood), sh(rib, CRATE.woodDark), sh(rope, CRATE.rope))
    let c = c0
    // Slit eyes glaring from the lid's front edge.
    c = eyesAt(p, d, c, 0.47, 0.13, 0.36, (ex, ey, side) => eyeSlit(ex, ey, side, CRATE.glow, CRATE.dark, 1.9))
    return [d, c]
  }
  joints.lid = hang(body, sculpt('mimic:lid', lid, [-0.5, 0.3, -0.5], [0.5, 0.7, 0.5]), [0, 0.42, -0.4])
  return { body, joints, size: [0.8, 0.8, 0.65] }
}

// --------------------------------------------------------------------------- the cellar king

const KING = { fur: 0x86665a, furDark: 0x624a42, belly: 0xd4b496, pink: 0xe29a98, rust: 0xa65c2c, gold: 0xe0b040, tooth: 0xf0e4be, glow: 0xff7a40, dark: 0x1c1010, nose: 0xd06a74 }

function king(): Creature {
  const body = new Group()
  const joints: Record<string, Group> = {}
  const trunk: Field = (p) => {
    const shapes: Shape[] = []
    shapes.push(sh(ellipsoid(p, [0, 0.8, -0.05], [0.62, 0.7, 0.5]), p[2] > 0.2 && p[1] < 1.0 ? KING.belly : speckle(p, 30) > 0.84 ? KING.furDark : KING.fur))
    shapes.push(sh(ellipsoid(p, [-0.45, 0.2, 0.2], [0.2, 0.18, 0.3]), KING.fur))
    shapes.push(sh(ellipsoid(p, [0.45, 0.2, 0.2], [0.2, 0.18, 0.3]), KING.fur))
    for (const side of [-1, 1]) shapes.push(sh(rbox(p, [side * 0.45, 0.04, 0.4], [0.1, 0.05, 0.12], 0.04), KING.pink))
    shapes.push(sh(capsule(p, [-0.1, 0.1, -0.45], [-0.3, 0.05, -0.9], 0.07, 0.05)[0], KING.pink))
    shapes.push(sh(capsule(p, [-0.3, 0.05, -0.9], [-0.1, 0.12, -1.25], 0.05, 0.03)[0], KING.pink))
    const [d, c] = union(0.1, ...shapes)
    return [d, c]
  }
  body.add(sculpt('king:trunk', trunk, [-0.85, -0.02, -1.35], [0.85, 1.55, 0.7]))
  const head: Field = (p) => {
    const skull = ellipsoid(p, [0, 1.55, 0.22], [0.3, 0.27, 0.29])
    const snout = capsule(p, [0, 1.48, 0.4], [0, 1.4, 0.72], 0.17, 0.07)[0]
    const nose = ellipsoid(p, [0, 1.42, 0.76], [0.06, 0.05, 0.05])
    const teeth = Math.min(rbox(p, [-0.03, 1.3, 0.7], [0.022, 0.07, 0.016], 0.01), rbox(p, [0.03, 1.3, 0.7], [0.022, 0.07, 0.016], 0.01))
    const earL = ellipsoid(p, [-0.26, 1.78, 0.14], [0.13, 0.15, 0.04])
    const earR = ellipsoid(p, [0.26, 1.78, 0.14], [0.13, 0.15, 0.04])
    // Rusted crown, jammed down over the ears.
    const band = Math.max(Math.abs(Math.hypot(p[0], p[2] - 0.16) - 0.27) - 0.035, Math.abs(p[1] - 1.82) - 0.05)
    let spikes = 1
    for (let i = 0; i < 5; i++) {
      const a = Math.PI * (0.1 + i * 0.2)
      spikes = Math.min(spikes, capsule(p, [Math.cos(a) * 0.27, 1.86, 0.16 - Math.sin(a) * 0.27 + 0.0], [Math.cos(a) * 0.27, 2.02, 0.16 - Math.sin(a) * 0.27], 0.035, 0.012)[0])
    }
    const crown = Math.min(band, spikes)
    const [d, c0] = union(0.07, sh(skull, KING.fur), sh(snout, KING.fur), sh(nose, KING.nose), sh(teeth, KING.tooth), sh(earL, KING.pink), sh(earR, KING.pink))
    const out: [number, number] = crown < d ? [crown, speckle(p, 30) > 0.8 ? KING.gold : KING.rust] : [d, c0]
    const c = eyesAt(p, out[0], out[1], 1.62, 0.13, 0.34, (ex, ey, side) => eyeSlit(ex, ey, side, KING.glow, KING.dark, 2.2))
    return [out[0], c]
  }
  joints.head = hang(body, sculpt('king:head', head, [-0.45, 1.15, -0.2], [0.45, 2.15, 0.95]), [0, 1.45, 0.2])
  const armR: Field = (p) => {
    const arm = capsule(p, [0.55, 1.1, 0.1], [0.62, 0.65, 0.5], 0.14, 0.1)[0]
    const hand = ellipsoid(p, [0.62, 0.6, 0.55], [0.11, 0.09, 0.1])
    const claws = Math.min(capsule(p, [0.58, 0.55, 0.62], [0.55, 0.5, 0.74], 0.025, 0.01)[0], capsule(p, [0.66, 0.55, 0.62], [0.68, 0.5, 0.74], 0.025, 0.01)[0])
    const [d, c] = union(0.04, sh(arm, KING.fur), sh(hand, KING.pink), sh(claws, KING.tooth))
    return [d, c]
  }
  joints.armR = hang(body, sculpt('king:armR', armR, [0.35, 0.3, -0.1], [0.9, 1.3, 0.9]), [0.55, 1.1, 0.1])
  const armL: Field = (p) => {
    const arm = capsule(p, [-0.55, 1.1, 0.1], [-0.62, 0.65, 0.5], 0.14, 0.1)[0]
    const hand = ellipsoid(p, [-0.62, 0.6, 0.55], [0.11, 0.09, 0.1])
    const [d, c] = union(0.04, sh(arm, KING.fur), sh(hand, KING.pink))
    return [d, c]
  }
  body.add(sculpt('king:armL', armL, [-0.9, 0.3, -0.1], [-0.35, 1.3, 0.9]))
  body.position.z = 0.3
  return { body, joints, size: [1.7, 2.0, 2.1] }
}

// --------------------------------------------------------------------------- gate warden

const WAR = { iron: 0x6e7684, ironDark: 0x3c424e, ironLight: 0x9aa4b4, rust: 0xa6622e, rag: 0x7a3a34, hollow: 0x0e1218, glow: 0x80e8ff, wood: 0x6a4a2a, blade: 0xb8c4d0 }

function warden(): Creature {
  const body = new Group()
  const joints: Record<string, Group> = {}
  const trunk: Field = (p) => {
    const shapes: Shape[] = []
    const plate = (c: number) => (speckle(p, 28) > 0.86 ? WAR.rust : c)
    shapes.push(sh(ellipsoid(p, [0, 1.15, 0], [0.38, 0.42, 0.28]), plate(WAR.iron)))
    shapes.push(sh(ellipsoid(p, [0, 0.72, 0], [0.22, 0.14, 0.18]), WAR.hollow))
    shapes.push(sh(rbox(p, [0, 0.62, 0], [0.3, 0.07, 0.24], 0.04), WAR.ironDark))
    shapes.push(sh(rbox(p, [0, 0.35, 0.1], [0.22, 0.28, 0.02], 0.02), WAR.rag))
    for (const side of [-1, 1]) {
      shapes.push(sh(ellipsoid(p, [side * 0.46, 1.48, 0], [0.19, 0.14, 0.2]), plate(WAR.ironLight)))
      shapes.push(sh(capsule(p, [side * 0.16, 0.55, 0], [side * 0.17, 0.12, 0.02], 0.1, 0.09)[0], plate(WAR.ironDark)))
      shapes.push(sh(rbox(p, [side * 0.17, 0.05, 0.08], [0.1, 0.05, 0.16], 0.04), plate(WAR.iron)))
    }
    const [d, c] = union(0.04, ...shapes)
    return [d, c]
  }
  body.add(sculpt('warden:trunk', trunk, [-0.75, -0.02, -0.4], [0.75, 1.75, 0.45]))
  const head: Field = (p) => {
    const helm = rbox(p, [0, 1.78, 0.02], [0.17, 0.2, 0.17], 0.09)
    const crest = capsule(p, [0, 1.96, 0.1], [0, 2.02, -0.2], 0.03, 0.02, [1, 1, 1])[0]
    const [d, c0] = union(0.04, sh(helm, speckle(p, 30) > 0.88 ? WAR.rust : WAR.iron), sh(crest, WAR.rag))
    // A visor slot with two cold points of light in the empty helm.
    let c = Math.abs(p[1] - 1.8) < 0.035 && p[2] > 0.14 && Math.abs(p[0]) < 0.15 ? WAR.hollow : c0
    c = eyesAt(p, d, c, 1.8, 0.065, 0.14, (ex, ey, side) => eyeSlit(ex, ey + 0.004, side, WAR.glow, WAR.hollow, 1.5))
    return [d, c]
  }
  joints.head = hang(body, sculpt('warden:head', head, [-0.35, 1.45, -0.35], [0.35, 2.15, 0.35]), [0, 1.62, 0])
  const armR: Field = (p) => {
    const arm = capsule(p, [0.48, 1.45, 0], [0.5, 1.0, 0.25], 0.09, 0.075)[0]
    const gaunt = ellipsoid(p, [0.5, 0.95, 0.28], [0.08, 0.07, 0.08])
    const shaft = capsule(p, [0.5, 0.2, 0.28], [0.5, 2.1, 0.28], 0.025, 0.025)[0]
    const axe = rbox(p, [0.5, 1.9, 0.38], [0.025, 0.14, 0.12], 0.015)
    const point = capsule(p, [0.5, 2.05, 0.28], [0.5, 2.25, 0.28], 0.03, 0.005)[0]
    const [d, c] = union(0.03, sh(arm, WAR.iron), sh(gaunt, WAR.ironDark), sh(shaft, WAR.wood), sh(axe, WAR.blade), sh(point, WAR.blade))
    return [d, c]
  }
  joints.armR = hang(body, sculpt('warden:armR', armR, [0.3, 0.1, -0.1], [0.75, 2.4, 0.6]), [0.48, 1.45, 0])
  const armL: Field = (p) => {
    const arm = capsule(p, [-0.48, 1.45, 0], [-0.52, 0.95, 0.1], 0.09, 0.075)[0]
    const gaunt = ellipsoid(p, [-0.52, 0.9, 0.12], [0.08, 0.07, 0.08])
    const [d, c] = union(0.03, sh(arm, WAR.iron), sh(gaunt, WAR.ironDark))
    return [d, c]
  }
  body.add(sculpt('warden:armL', armL, [-0.8, 0.7, -0.15], [-0.25, 1.65, 0.35]))
  return { body, joints, size: [1.2, 0.8, 2.0] }
}

const BUILDERS: Partial<Record<MonsterId, () => Creature>> = { rat, slime, acolyte, candlewisp, pewcrab, bellmimic, abbess, smuggler, eel, wisp, mimic, king, warden }

/** Monsters rebuilt in the new design language. Others still load their old voxel model. */
import { buildCreature3, hasSculpt3 } from './creatures3'

export function hasSculpt(id: MonsterId): boolean {
  return hasSculpt3(id) || id in BUILDERS
}

export function buildCreature(id: MonsterId): Creature | null {
  return buildCreature3(id) ?? BUILDERS[id]?.() ?? null
}

export { tint }
