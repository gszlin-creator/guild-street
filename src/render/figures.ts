import { BoxGeometry, Group, Mesh } from 'three'
import type { ClassId } from '../data/classes'
import type { ItemId } from '../data/items'
import type { SpeciesId } from '../data/species'
import { material } from './blocks'

/** Heroes are a little finer than the buildings, about 18 blocks tall. */
const U = 0.09
const BOX = new BoxGeometry(1, 1, 1)

export interface FigureSpec {
  species: SpeciesId
  seed: number
  weapon: ItemId | null
  armour: ItemId | null
  classId: ClassId
  town?: boolean
}

export interface Figure {
  root: Group
  setStep(phase: number, moving: boolean): void
  setCarry(on: boolean): void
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
  const mesh = new Mesh(BOX, material({ color, roughness: extra.roughness ?? 0.78, metalness: extra.metalness ?? 0.02, emissive: extra.emissive, intensity: extra.intensity }))
  mesh.scale.set(w * U, h * U, d * U)
  mesh.position.set((x + w / 2) * U, (y + h / 2) * U, (z + d / 2) * U)
  parent.add(mesh)
  return mesh
}

function pivot(parent: Group, x: number, y: number, z: number): Group {
  const group = new Group()
  group.position.set(x * U, y * U, z * U)
  parent.add(group)
  return group
}

function tunic(classId: ClassId): number {
  if (classId === 'striker') return 0x8a3d32
  if (classId === 'warden') return 0x2c3a55
  return 0x6a4630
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
  const cloth = spec.town ? 0x5c4636 : tunic(spec.classId)
  const wide = spec.species === 'burrowkin' || spec.species === 'stonebound' || spec.species === 'mirefolk'
  const bodyW = wide ? 7 : 5
  const bodyX = wide ? -3.5 : -2.5

  const hipL = pivot(bob, bodyX + 1, 7, 0)
  const hipR = pivot(bob, bodyX + bodyW - 2, 7, 0)
  add(hipL, -1, -6, -1, 2, 6, 2, 0x3a2a22)
  add(hipR, -1, -6, -1, 2, 6, 2, 0x3a2a22)
  add(hipL, -1, -7, -1, 2, 2, 3, 0x2a211c)
  add(hipR, -1, -7, -1, 2, 2, 3, 0x2a211c)

  add(bob, bodyX, 6, -1.5, bodyW, 6, 3, cloth)
  if (spec.armour === 'mail') {
    add(bob, bodyX - 0.2, 6.2, -1.7, bodyW + 0.4, 5, 3.4, 0x8d939c, { metalness: 0.55, roughness: 0.32 })
  }
  if (spec.armour === 'leathers') {
    add(bob, bodyX, 7, -1.8, bodyW, 4, 1, 0x6a4630, { roughness: 0.7 })
  }

  const armL = pivot(bob, bodyX, 11, 0)
  const armR = pivot(bob, bodyX + bodyW, 11, 0)
  add(armL, -2, -5, -1, 2, 5, 2, skin)
  add(armR, 0, -5, -1, 2, 5, 2, skin)

  const headY = spec.species === 'stonebound' ? 11 : 12
  add(bob, bodyX, headY, -2, bodyW, spec.species === 'mirefolk' ? 5 : 5, 4, skin)
  speciesBits(bob, spec.species, bodyX, bodyW, skin)

  const headGear = pivot(bob, bodyX + bodyW / 2, headY + 5, 0)
  const back = pivot(bob, 0, 9, -2)
  if (!spec.town) attachGear(spec, headGear, armL, armR, back, cloth)

  const chest = new Group()
  back.add(chest)
  add(chest, -1.2, 0, -1.5, 2.4, 2.2, 2, 0x6a4a2c)
  add(chest, -1, 1.6, -1.2, 2, 0.6, 1.6, 0xc4a15a, { metalness: 0.4, roughness: 0.4 })
  chest.visible = false

  return {
    root,
    setStep(phase, moving) {
      const swing = moving ? Math.sin(phase) : Math.sin(phase * 0.4) * 0.22
      hipL.rotation.x = swing * 0.75
      hipR.rotation.x = -swing * 0.75
      armL.rotation.x = -swing * 0.55
      armR.rotation.x = swing * 0.55
      bob.position.y = Math.abs(swing) * 0.045
    },
    setCarry(on) {
      chest.visible = on
    },
  }
}

function skinOf(species: SpeciesId, seed: number): number {
  const shift = (seed % 5) * 0x040200
  if (species === 'goblin') return 0x6a9a42 + (seed % 3) * 0x040800
  if (species === 'burrowkin') return 0x8a6244
  if (species === 'corvi') return 0x2a2c34
  if (species === 'mirefolk') return 0x6e9a48 + (seed % 2) * 0x081000
  if (species === 'stonebound') return 0x8a8e96
  return 0xd2a07a + shift
}

function speciesBits(bob: Group, species: SpeciesId, bodyX: number, bodyW: number, skin: number): void {
  if (species === 'goblin') {
    const earL = add(bob, bodyX - 2, 14, -1, 2, 2, 1, skin)
    const earR = add(bob, bodyX + bodyW, 14, -1, 2, 2, 1, skin)
    earL.rotation.z = 0.5
    earR.rotation.z = -0.5
    add(bob, bodyX + 1, 14, 1.6, 1, 1, 1, 0x1c140c)
    add(bob, bodyX + bodyW - 2, 14, 1.6, 1, 1, 1, 0x1c140c)
    add(bob, bodyX + 1.2, 14.4, 2.3, 0.4, 0.4, 0.3, 0xf2e2b0)
    add(bob, bodyX + bodyW - 1.8, 14.4, 2.3, 0.4, 0.4, 0.3, 0xf2e2b0)
  } else if (species === 'human') {
    add(bob, bodyX, 16, -2, bodyW, 2, 4, 0x3a2418)
    add(bob, bodyX + 1, 14, 2, 1, 1, 1, 0x2a2018)
    add(bob, bodyX + bodyW - 2, 14, 2, 1, 1, 1, 0x2a2018)
  } else if (species === 'burrowkin') {
    add(bob, bodyX, 14, -1, bodyW, 2, 2, 0xf2eadc)
    add(bob, bodyX - 1, 15, -1, 2, 2, 2, skin)
    add(bob, bodyX + bodyW - 1, 15, -1, 2, 2, 2, skin)
    add(bob, bodyX + 2, 13, 2, 3, 1, 2, 0x4a3428)
  } else if (species === 'corvi') {
    add(bob, bodyX + 1.5, 13, 2, 2, 1, 3, 0xe0a050)
    add(bob, bodyX - 1, 8, -1, 1, 5, 4, 0x1c1e26)
    add(bob, bodyX + bodyW, 8, -1, 1, 5, 4, 0x1c1e26)
    add(bob, bodyX + 1, 15, 1, 1, 1, 1, 0xffe08a, { emissive: 0xffd080, intensity: 0.4 })
  } else if (species === 'mirefolk') {
    add(bob, bodyX, 15, 1, 2, 2, 2, 0xc8e070, { emissive: 0xffe080, intensity: 0.45, roughness: 0.3 })
    add(bob, bodyX + bodyW - 2, 15, 1, 2, 2, 2, 0xc8e070, { emissive: 0xffe080, intensity: 0.45, roughness: 0.3 })
    add(bob, bodyX + 1, 8, 1.2, bodyW - 2, 2, 1, 0xc6d49a)
  } else {
    add(bob, bodyX + 1, 13, 1, 2, 1, 1, 0x9ae0c8, { emissive: 0x7dffe0, intensity: 0.6 })
    add(bob, bodyX + 1, 10, -1, 2, 2, 1, 0x4a6a40)
  }
}

function attachGear(spec: FigureSpec, head: Group, armL: Group, armR: Group, back: Group, cloth: number): void {
  if (spec.armour === 'leathers') {
    add(head, -2.6, -1, -2.2, 5.2, 2, 4.4, 0x5a3a28, { roughness: 0.75 })
    add(head, -2.8, -3, -2.4, 1, 3, 4, 0x5a3a28)
    add(head, 1.8, -3, -2.4, 1, 3, 4, 0x5a3a28)
  }
  if (spec.armour === 'mail') {
    add(head, -2.4, -1, -2.2, 4.8, 2.2, 4.2, 0x9aa0a8, { metalness: 0.6, roughness: 0.28 })
    add(head, -2.6, -2.2, 1.2, 5.2, 1.2, 1, 0x6a7078, { metalness: 0.5, roughness: 0.3 })
    add(armL, -3.2, -7, -0.4, 3, 4, 1, 0x8d939c, { roughness: 0.35, metalness: 0.55 })
    add(armL, -2.6, -6.4, 0.4, 1.8, 2.6, 0.4, 0xc4a15a, { metalness: 0.45, roughness: 0.35 })
  }
  const blade = bladeKind(spec.weapon)
  if (blade) {
    const len = blade === 'sword' ? 7 : 4
    add(armR, -0.4, -6.2, -0.4, 1, 1.4, 1, 0x6a4630)
    add(armR, -0.3, -6.2 - len, -0.2, 0.7, len, 0.5, spec.weapon === 'crownblade' ? 0xf0e2b0 : 0xd5d8de, {
      metalness: 0.7,
      roughness: 0.22,
      emissive: spec.weapon === 'crownblade' ? 0xc4a15a : 0x000000,
      intensity: 0.4,
    })
  }
  if (spec.classId === 'scout' || spec.armour) {
    add(back, -1.5, -1, -1.6, 3, 4, 1.6, 0x6a4630, { roughness: 0.8 })
  }
  if (spec.armour) {
    add(back, -2.2, 1, 0.2, 4.4, 5, 0.4, cloth, { roughness: 0.85 })
  }
}
