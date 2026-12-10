import { BoxGeometry, Group, Mesh, MeshBasicMaterial } from 'three'
import type { ClassId } from '../data/classes'
import type { ItemId } from '../data/items'
import type { SpeciesId } from '../data/species'
import { material } from './blocks'
import { RENDER } from './config'
import { HERO_VOX, gearFor, instantiate, instantiateRig, modelState, requestModel } from './modelFiles'

/** Chibi scale. The head is about 40% of the figure. */
const U = 0.13
const BOX = new BoxGeometry(1, 1, 1)

export interface FigureSpec {
  species: SpeciesId
  seed: number
  weapon: ItemId | null
  armour: ItemId | null
  helm?: ItemId | null
  offhand?: ItemId | null
  classId: ClassId
  town?: boolean
}

/** A short action layered over the walk or idle. `t` runs 0 to 1 through the move. */
export type PoseKind = 'none' | 'attack' | 'hit' | 'block' | 'cheer'

export interface Figure {
  root: Group
  setStep(phase: number, moving: boolean): void
  setCarry(on: boolean): void
  /** Call after setStep. Overrides the arms (and leans the body) for an action. */
  setPose(kind: PoseKind, t: number): void
  /** Pulses glowing kit (tier 4 ruby, tier 5 pearl). `seconds` is any running clock. */
  setGlow(seconds: number): void
}

function ease(t: number): number {
  return t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t)
}

/** Arm angles (radians about x; negative is forward and up) for each pose at time t. */
export function poseAngles(kind: PoseKind, t: number): { armR: number; armL: number; lean: number; lift: number; twist: number } {
  const u = Math.min(1, Math.max(0, t))
  if (kind === 'attack') {
    // Wind up overhead, a fast chop, then settle back.
    if (u < 0.4) {
      const k = ease(u / 0.4)
      return { armR: -2.7 * k, armL: -0.4 * k, lean: -0.12 * k, lift: 0, twist: 0.25 * k }
    }
    if (u < 0.55) {
      const k = ease((u - 0.4) / 0.15)
      return { armR: -2.7 + 2.2 * k, armL: -0.4 + 0.2 * k, lean: -0.12 + 0.34 * k, lift: 0, twist: 0.25 - 0.45 * k }
    }
    const k = ease((u - 0.55) / 0.45)
    return { armR: -0.5 * (1 - k), armL: -0.2 * (1 - k), lean: 0.22 * (1 - k), lift: 0, twist: -0.2 * (1 - k) }
  }
  if (kind === 'hit') {
    const k = Math.sin(u * Math.PI)
    return { armR: 0.5 * k, armL: 0.5 * k, lean: -0.35 * k, lift: 0, twist: Math.sin(u * Math.PI * 3) * 0.12 * k }
  }
  if (kind === 'block') {
    const k = Math.sin(Math.min(1, u * 1.3) * Math.PI * 0.5)
    return { armR: -0.3 * k, armL: -1.45 * k, lean: 0.08 * k, lift: 0, twist: -0.2 * k }
  }
  if (kind === 'cheer') {
    const wave = Math.sin(u * Math.PI * 4)
    const k = Math.sin(u * Math.PI)
    return { armR: (-2.6 + wave * 0.3) * k, armL: (-2.6 - wave * 0.3) * k, lean: -0.05 * k, lift: Math.abs(Math.sin(u * Math.PI * 2)) * 0.12, twist: 0 }
  }
  return { armR: 0, armL: 0, lean: 0, lift: 0, twist: 0 }
}

function add(
  parent: Group,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  color: number,
  extra: { emissive?: number; intensity?: number; roughness?: number; metalness?: number } = {},
): Mesh {
  const mesh = new Mesh(BOX, material({ color, roughness: extra.roughness ?? 0.72, metalness: extra.metalness ?? 0.02, emissive: extra.emissive, intensity: extra.intensity }))
  mesh.scale.set(w * U, h * U, d * U)
  mesh.position.set((x + w / 2) * U, (y + h / 2) * U, (z + d / 2) * U)
  mesh.castShadow = !extra.emissive
  parent.add(mesh)
  return mesh
}

function pivot(parent: Group, x: number, y: number, z: number): Group {
  const group = new Group()
  group.position.set(x * U, y * U, z * U)
  parent.add(group)
  return group
}

function tunic(classId: ClassId, species: SpeciesId): number {
  if (species === 'goblin') return 0x6a4630
  if (classId === 'striker') return 0x8a3d32
  if (classId === 'warden') return 0x2c3d62
  return 0x3d5a40
}

function bladeKind(weapon: ItemId | null): 'knife' | 'sword' | null {
  if (weapon === 'blade' || weapon === 'crownblade') return 'sword'
  if (weapon === 'knife' || weapon === 'chipped') return 'knife'
  return null
}

export function makeFigure(spec: FigureSpec): Figure {
  const root = new Group()
  const bob = new Group()
  root.add(bob)
  const skin = skinOf(spec.species, spec.seed)
  const cloth = spec.town ? 0x6a5344 : tunic(spec.classId, spec.species)
  const wide = spec.species === 'burrowkin' || spec.species === 'stonebound'
  const bodyW = wide ? 4.2 : 3.4
  const bodyX = -bodyW / 2

  const hipL = pivot(bob, bodyX + 0.7, 3.2, 0)
  const hipR = pivot(bob, bodyX + bodyW - 1.5, 3.2, 0)
  add(hipL, -0.55, -3.1, -0.55, 1.1, 3.1, 1.1, 0x3a2a22)
  add(hipR, -0.55, -3.1, -0.55, 1.1, 3.1, 1.1, 0x3a2a22)
  add(hipL, -0.65, -3.5, -0.7, 1.3, 0.7, 1.6, 0x241810)
  add(hipR, -0.65, -3.5, -0.7, 1.3, 0.7, 1.6, 0x241810)

  add(bob, bodyX, 3, -1.1, bodyW, 3.2, 2.2, cloth)
  add(bob, bodyX + 0.3, 3.1, 1.05, bodyW - 0.6, 1.6, 0.25, shade(cloth))

  const armL = pivot(bob, bodyX, 5.6, 0)
  const armR = pivot(bob, bodyX + bodyW, 5.6, 0)
  add(armL, -1.15, -2.6, -0.55, 1.15, 2.6, 1.1, skin)
  add(armR, 0, -2.6, -0.55, 1.15, 2.6, 1.1, skin)

  const headW = bodyW + 2.2
  const headX = -headW / 2
  add(bob, headX, 6.3, -1.7, headW, 4.6, 3.4, skin)
  face(bob, spec.species, headX, headW, skin)
  speciesBits(bob, spec.species, headX, headW, skin)

  const headGear = pivot(bob, 0, 10.6, 0)
  const back = pivot(bob, 0, 5.2, -1.3)
  if (!spec.town) attachGear(spec, headGear, armL, armR, back, cloth)
  else if (spec.species === 'goblin') hood(headGear)

  const chest = new Group()
  back.add(chest)
  add(chest, -0.8, 0, -1.1, 1.6, 1.5, 1.3, 0x6a4a2c)
  add(chest, -0.7, 1.3, -0.9, 1.4, 0.3, 1, 0xc4a15a, { metalness: 0.45, roughness: 0.4 })
  chest.visible = false

  root.scale.setScalar(RENDER.figure.procScale)
  const proc = new Group()
  proc.name = 'proc'
  while (bob.children.length) proc.add(bob.children[0])
  bob.add(proc)
  let joints: Record<string, Group> = {}
  mountAuthored(spec, bob, proc, root, (found) => {
    joints = found
  })
  return {
    root,
    setStep(phase, moving) {
      const swing = moving ? Math.sin(phase) : Math.sin(phase * 0.35) * 0.2
      hipL.rotation.x = swing * 0.7
      hipR.rotation.x = -swing * 0.7
      armL.rotation.x = -swing * 0.5
      armR.rotation.x = swing * 0.5
      if (joints.legL) joints.legL.rotation.x = swing * 0.6
      if (joints.legR) joints.legR.rotation.x = -swing * 0.6
      if (joints.armL) joints.armL.rotation.x = -swing * 0.55
      if (joints.armR) joints.armR.rotation.x = swing * 0.55
      if (joints.head) joints.head.rotation.z = moving ? Math.sin(phase * 0.5) * 0.05 : Math.sin(phase * 0.2) * 0.08
      bob.position.y = Math.abs(swing) * 0.04
    },
    setCarry(on) {
      chest.visible = on
    },
    setPose(kind, t) {
      if (kind === 'none') {
        bob.rotation.set(0, 0, 0)
        return
      }
      const pose = poseAngles(kind, t)
      const rightArm = joints.armR ?? armR
      const leftArm = joints.armL ?? armL
      rightArm.rotation.x = pose.armR
      leftArm.rotation.x = pose.armL
      bob.rotation.x = pose.lean
      bob.rotation.y = pose.twist
      bob.position.y += pose.lift
    },
    setGlow(seconds) {
      const glow = 1 + Math.sin(seconds * 2.4) * 0.35
      bob.traverse((node) => {
        if (node instanceof Mesh && node.material instanceof MeshBasicMaterial && node.userData.kitGlow) node.material.color.setScalar(glow)
      })
    },
  }
}

function mountAuthored(spec: FigureSpec, bob: Group, proc: Group, root: Group, onRig: (joints: Record<string, Group>) => void): void {
  const file = HERO_VOX[spec.species]
  if (!file) return
  const apply = () => {
    if (modelState(file) === 'idle') requestModel(file)
    if (modelState(file) === 'loading') return false
    if (modelState(file) === 'missing') return true
    const pieces = spec.town ? [] : gearFor(spec)
    for (const piece of pieces) {
      if (modelState(piece.file) === 'idle') requestModel(piece.file)
      if (modelState(piece.file) === 'loading') return false
    }
    const body = instantiateRig(file, outfit(spec))
    if (!body) return true
    proc.visible = false
    root.scale.setScalar(1)
    const previous = bob.getObjectByName('authored')
    if (previous) bob.remove(previous)
    const scale = RENDER.figure.authoredHeight / body.size[1]
    const group = body.base
    group.scale.setScalar(scale)
    group.position.set(-body.size[0] * scale * 0.5, 0, -body.size[2] * scale * 0.5)
    group.name = 'authored'
    const parts = body.meta.parts ?? {}
    for (const piece of pieces) {
      const gear = instantiate(piece.file)
      const socket = body.meta.sockets?.[piece.socket]
      if (!gear || !socket) continue
      gear.group.traverse((node) => {
        if (node instanceof Mesh && node.material instanceof MeshBasicMaterial) node.userData.kitGlow = true
      })
      const origin = gear.meta.origin ?? [0, 0, 0]
      const rotation = gear.meta.rotation ?? [0, 0, 0]
      gear.group.position.set(-origin[0], -origin[2], -origin[1])
      // Gear rides on whichever part holds its socket, so a knife swings with the arm.
      const owner = Object.entries(parts).find(([, part]) => {
        const b = part.box
        return socket[0] >= b[0] && socket[1] >= b[1] && socket[2] >= b[2] && socket[0] < b[3] && socket[1] < b[4] && socket[2] < b[5]
      })
      const joint = owner ? body.joints[owner[0]] : undefined
      const pivotAt = owner ? owner[1].pivot : [0, 0, 0]
      const pivot = new Group()
      pivot.position.set(socket[0] - pivotAt[0], socket[2] - pivotAt[2], socket[1] - pivotAt[1])
      pivot.rotation.set(rotation[0], rotation[1], rotation[2])
      pivot.add(gear.group)
      ;(joint ?? group).add(pivot)
    }
    onRig(body.joints)
    bob.add(group)
    return true
  }
  if (!apply()) {
    const onReady = () => {
      if (apply()) window.removeEventListener('guild-models', onReady)
    }
    window.addEventListener('guild-models', onReady)
  }
}

/** Palette 18 is the tunic and 19 the leather on every hero file. Villagers vary by seed; hirelings wear their class. */
/** Villagers share one file per species, so each gets its clothes repainted from a seeded pick. Heroes keep their kit colours. */
function outfit(spec: FigureSpec): Record<number, number> {
  if (!spec.town) return {}
  const look = RENDER.outfits
  const pick = look.town[spec.seed % look.town.length]
  const slots: readonly number[] = look.clothSlots[spec.species]
  const out: Record<number, number> = {}
  slots.forEach((slot, index) => { out[slot] = pick[index] })
  return out
}

function shade(color: number): number {
  const r = Math.max(0, ((color >> 16) & 255) - 28)
  const g = Math.max(0, ((color >> 8) & 255) - 24)
  const b = Math.max(0, (color & 255) - 20)
  return (r << 16) | (g << 8) | b
}

function skinOf(species: SpeciesId, seed: number): number {
  if (species === 'goblin') return 0x6ea84a + (seed % 3) * 0x041000
  if (species === 'burrowkin') return 0x8a6244
  if (species === 'corvi') return 0x2c2e36
  if (species === 'mirefolk') return 0x6e9a48
  if (species === 'stonebound') return 0x8d9198
  return 0xd2a07a + (seed % 4) * 0x040200
}

function face(bob: Group, species: SpeciesId, headX: number, headW: number, skin: number): void {
  const eye = species === 'corvi' ? 0xf0c24a : 0x1a140e
  const y = 8.15
  const z = 1.55
  add(bob, headX + headW * 0.22, y, z, 0.7, 0.7, 0.25, eye)
  add(bob, headX + headW * 0.62, y, z, 0.7, 0.7, 0.25, eye)
  add(bob, headX + headW * 0.32, y + 0.35, z + 0.12, 0.22, 0.22, 0.12, 0xf4efe4)
  add(bob, headX + headW * 0.72, y + 0.35, z + 0.12, 0.22, 0.22, 0.12, 0xf4efe4)
  add(bob, headX + headW * 0.38, y - 0.7, z, headW * 0.24, 0.22, 0.18, shade(skin))
}

function speciesBits(bob: Group, species: SpeciesId, headX: number, headW: number, skin: number): void {
  if (species === 'goblin') {
    const earL = add(bob, headX - 1.3, 7.6, 0.2, 1.5, 2.2, 0.45, skin)
    const earR = add(bob, headX + headW - 0.2, 7.6, 0.2, 1.5, 2.2, 0.45, skin)
    earL.rotation.z = 0.7
    earR.rotation.z = -0.7
  } else if (species === 'human') {
    add(bob, headX + 0.3, 10.2, -1.5, headW - 0.6, 1.3, 3, 0x3a2418)
  } else if (species === 'burrowkin') {
    add(bob, headX + 0.4, 8.4, -0.4, headW - 0.8, 1.1, 1.2, 0xf2eadc)
    add(bob, headX - 0.4, 8.6, 0.1, 1.1, 1.2, 1, skin)
    add(bob, headX + headW - 0.7, 8.6, 0.1, 1.1, 1.2, 1, skin)
    add(bob, headX + headW * 0.35, 7.5, 1.5, 1.6, 0.7, 1.1, 0x4a3428)
  } else if (species === 'corvi') {
    add(bob, headX + headW * 0.35, 7.6, 1.6, 1.3, 0.7, 1.6, 0xe0a050)
    add(bob, headX - 0.6, 6.4, -0.6, 0.5, 2.4, 2.4, 0x1c1e26)
    add(bob, headX + headW, 6.4, -0.6, 0.5, 2.4, 2.4, 0x1c1e26)
  } else if (species === 'mirefolk') {
    add(bob, headX + 0.5, 7.2, 1.2, headW - 1, 1.2, 0.4, 0xc6d49a)
  } else {
    add(bob, headX + 1, 7.4, 0.4, 1.1, 0.5, 0.4, 0x9ae0c8, { emissive: 0x7dffe0, intensity: 0.5 })
    add(bob, headX + 1, 6.6, -1.4, 1.2, 1.1, 0.4, 0x4a6a40)
  }
}

function hood(head: Group): void {
  add(head, -3.1, -1.2, -2, 6.2, 1.5, 4.2, 0x5a3a28, { roughness: 0.75 })
  add(head, -3.3, -2.6, -2.1, 0.7, 2.2, 3.6, 0x4a301c)
  add(head, 2.6, -2.6, -2.1, 0.7, 2.2, 3.6, 0x4a301c)
  add(head, -2.6, -3.4, -2, 5.2, 2.4, 0.35, 0x5a3a28, { roughness: 0.8 })
}

function attachGear(spec: FigureSpec, head: Group, armL: Group, armR: Group, back: Group, cloth: number): void {
  const wantsHood = spec.species === 'goblin' || spec.armour === 'leathers' || spec.classId === 'scout'
  if (wantsHood && spec.armour !== 'mail') hood(head)
  if (spec.armour === 'mail') {
    add(head, -2.6, -1.1, -1.8, 5.2, 1.5, 3.8, 0x2a2e34)
    add(head, -2.4, -0.9, -1.6, 4.8, 1.3, 3.4, 0xb0b6be, { metalness: 0.65, roughness: 0.28 })
    add(armL, -2.4, -4.2, -0.7, 0.35, 2.6, 1.8, 0x1a1c20)
    add(armL, -2.2, -4, -0.5, 2.2, 2.4, 0.45, 0x9aa2ac, { metalness: 0.55, roughness: 0.32 })
  }
  const blade = bladeKind(spec.weapon)
  if (blade) {
    const len = blade === 'sword' ? 4.2 : 2.6
    add(armR, 0.15, -3.4, -0.15, 0.7, 0.7, 0.5, 0x241810)
    add(armR, 0.3, -3.3 - len, -0.05, 0.28, len, 0.18, 0x1a1c20)
    add(armR, 0.38, -3.2 - len, 0.02, 0.16, len - 0.2, 0.1, spec.weapon === 'crownblade' ? 0xf0e2b0 : 0xe4e8ee, {
      metalness: 0.75,
      roughness: 0.2,
      emissive: spec.weapon === 'crownblade' ? 0xc4a15a : 0x000000,
      intensity: 0.35,
    })
  }
  if (spec.classId === 'scout' || spec.armour) {
    add(back, -0.9, -0.4, -1.3, 0.3, 2.2, 1.3, 0x241810)
    add(back, -0.7, -0.2, -1.1, 1.6, 2, 1.1, 0x6a4630, { roughness: 0.8 })
  }
  if (spec.armour || spec.species === 'goblin') {
    add(back, -1.6, 0.4, 0.15, 3.2, 3.2, 0.2, 0x241810)
    add(back, -1.45, 0.55, 0.28, 2.9, 2.9, 0.18, cloth, { roughness: 0.82 })
  }
}
