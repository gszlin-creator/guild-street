import type { SpeciesId } from '../data/species'
import { PAL } from './palette'
import { bake, box, shade, type RGB, type Voxel } from './voxel'

const cache = new Map<string, HTMLCanvasElement>()

function tone(c: RGB, seed: number): RGB {
  const shift = (seed % 7) - 3
  return [c[0] + shift * 3, c[1] + shift * 2, c[2] + shift]
}

function head(species: SpeciesId, seed: number): Voxel[] {
  const v: Voxel[] = []
  if (species === 'goblin') {
    const skin = tone(PAL.goblin, seed)
    box(v, 2, 4, 1, 6, 5, 4, skin)
    box(v, 0, 6, 2, 2, 2, 2, skin)
    box(v, 8, 6, 2, 2, 2, 2, skin)
    box(v, 3, 6, 4, 1, 1, 1, PAL.amber, true)
    box(v, 6, 6, 4, 1, 1, 1, PAL.amber, true)
    box(v, 2, 7, 3, 6, 1, 1, shade(skin, 0.75))
  } else if (species === 'burrowkin') {
    box(v, 2, 4, 1, 6, 5, 4, PAL.badger)
    box(v, 2, 6, 3, 6, 2, 2, PAL.badgerDark)
    box(v, 1, 7, 2, 2, 2, 2, PAL.badgerDark)
    box(v, 7, 7, 2, 2, 2, 2, PAL.badgerDark)
    box(v, 4, 5, 4, 2, 1, 1, PAL.badgerDark)
    box(v, 3, 6, 4, 1, 1, 1, PAL.amber, true)
    box(v, 6, 6, 4, 1, 1, 1, PAL.amber, true)
  } else if (species === 'corvi') {
    box(v, 2, 4, 1, 6, 5, 4, PAL.crow)
    box(v, 4, 5, 4, 2, 1, 2, PAL.beak)
    box(v, 3, 6, 4, 1, 1, 1, PAL.amber, true)
    box(v, 6, 7, 2, 2, 2, 1, PAL.crow)
  } else if (species === 'mirefolk') {
    const skin = tone(PAL.frog, seed)
    box(v, 2, 3, 1, 6, 5, 4, skin)
    box(v, 2, 4, 3, 6, 2, 1, PAL.belly)
    box(v, 2, 8, 3, 2, 2, 2, shade(skin, 1.1))
    box(v, 6, 8, 3, 2, 2, 2, shade(skin, 1.1))
    box(v, 2, 9, 4, 1, 1, 1, PAL.amber, true)
    box(v, 7, 9, 4, 1, 1, 1, PAL.amber, true)
  } else if (species === 'stonebound') {
    box(v, 1, 3, 1, 8, 6, 5, PAL.stoneSkin)
    box(v, 3, 5, 4, 1, 1, 1, [140, 210, 180], true)
    box(v, 6, 5, 4, 1, 1, 1, [140, 210, 180], true)
    box(v, 4, 3, 3, 2, 2, 1, PAL.moss)
  } else {
    const skin = tone(PAL.human, seed)
    box(v, 2, 4, 1, 6, 5, 4, skin)
    box(v, 2, 8, 1, 6, 2, 4, PAL.hair)
    box(v, 3, 6, 4, 1, 1, 1, [40, 70, 60], true)
    box(v, 6, 6, 4, 1, 1, 1, [40, 70, 60], true)
  }
  return v
}

function bust(species: SpeciesId, seed: number): Voxel[] {
  const v = head(species, seed)
  const cloth = species === 'corvi' ? PAL.crow : species === 'stonebound' ? PAL.stoneDark : PAL.cloth
  box(v, 2, 0, 1, 6, 4, 3, cloth)
  return v
}

function body(species: SpeciesId, seed: number): Voxel[] {
  const v: Voxel[] = []
  box(v, 1, 0, 1, 8, 2, 5, [92, 64, 42])
  box(v, 3, 2, 2, 2, 5, 2, PAL.pants)
  box(v, 6, 2, 2, 2, 5, 2, PAL.pants)
  box(v, 3, 2, 2, 2, 2, 3, PAL.boot)
  box(v, 6, 2, 2, 2, 2, 3, PAL.boot)
  const tunic = species === 'goblin' ? [70, 86, 58] as RGB : species === 'mirefolk' ? PAL.frog : PAL.cloth
  box(v, 2, 7, 1, 7, 6, 3, tunic)
  box(v, 2, 7, 2, 7, 1, 2, PAL.timberDark)
  if (species === 'goblin') box(v, 7, 8, 1, 2, 3, 2, PAL.bandage)
  const skull = head(species, seed)
  for (const voxel of skull) v.push({ ...voxel, y: voxel.y + 8 })
  box(v, 1, 9, 3, 1, 3, 1, tunic)
  box(v, 0, 8, 4, 1, 1, 3, PAL.iron)
  box(v, 9, 8, 3, 2, 3, 2, PAL.timberDark)
  box(v, 9, 9, 4, 2, 1, 1, PAL.window, true)
  box(v, 8, 12, 1, 3, 4, 2, PAL.timber)
  return v
}

export function portrait(species: SpeciesId, seed: number, full: boolean): HTMLCanvasElement {
  const key = `${species}:${seed % 17}:${full ? 'f' : 'b'}`
  const hit = cache.get(key)
  if (hit) return hit
  const baked = bake(full ? body(species, seed) : bust(species, seed), full ? 6 : 5)
  cache.set(key, baked.canvas)
  return baked.canvas
}

export function walker(species: SpeciesId, frame: number): Voxel[] {
  const v: Voxel[] = []
  const skin =
    species === 'goblin'
      ? PAL.goblin
      : species === 'burrowkin'
        ? PAL.badger
        : species === 'corvi'
          ? PAL.crow
          : species === 'mirefolk'
            ? PAL.frog
            : species === 'stonebound'
              ? PAL.stoneSkin
              : PAL.human
  const leg = frame % 2 === 0 ? 0 : 1
  box(v, 1, 0, 1, 1, 2 + leg, 1, PAL.pants)
  box(v, 3, 0, 1, 1, 3 - leg, 1, PAL.pants)
  box(v, 1, 3, 1, 3, 3, 2, species === 'goblin' ? shade(PAL.goblin, 0.7) : PAL.cloth)
  box(v, 1, 6, 1, 3, 3, 2, skin)
  if (species === 'goblin') {
    box(v, 0, 7, 1, 1, 1, 1, skin)
    box(v, 4, 7, 1, 1, 1, 1, skin)
  }
  if (species === 'corvi') box(v, 2, 6, 2, 1, 1, 2, PAL.beak)
  box(v, 2, 7, 2, 1, 1, 1, PAL.amber, true)
  return v
}

export const WALKER_SPECIES: SpeciesId[] = ['goblin', 'human', 'burrowkin', 'corvi', 'mirefolk', 'stonebound']
