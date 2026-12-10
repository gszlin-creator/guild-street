import { Group, type Mesh } from 'three'
import type { MonsterId } from '../../data/monsters'
import { capsule, eyeBead, ellipsoid, hash3, rbox, sculpt, smin, type Field, type V3 } from '../sculpt'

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

type Shape = [number, number]

/** Smooth union of coloured shapes: the blend distance k, and the colour of whichever shape is nearest. */
function union(k: number, ...shapes: Shape[]): Shape {
  let d = shapes[0][0]
  let best = shapes[0]
  for (let i = 1; i < shapes.length; i++) {
    d = smin(d, shapes[i][0], k)
    if (shapes[i][0] < best[0]) best = shapes[i]
  }
  return [d, best[1]]
}

const sh = (d: number, c: number): Shape => [d, c]

/** A mesh hung from a joint at `pivot`: the mesh keeps its own coordinates, the joint turns about the pivot. */
function hang(parent: Group, mesh: Mesh, pivot: V3): Group {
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

const BUILDERS: Partial<Record<MonsterId, () => Creature>> = { rat, slime }

/** Monsters rebuilt in the new design language. Others still load their old voxel model. */
export function hasSculpt(id: MonsterId): boolean {
  return id in BUILDERS
}

export function buildCreature(id: MonsterId): Creature | null {
  return BUILDERS[id]?.() ?? null
}

export { tint }
