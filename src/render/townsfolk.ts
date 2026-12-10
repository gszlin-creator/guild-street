import type { Group } from 'three'
import { STREET_END } from './buildings'
import { RENDER } from './config'
import { makeFigure, type Figure } from './figures'

export interface Town {
  figure: Figure
  x: number
  z: number
  dir: number
  phase: number
}

const SPECIES = ['human', 'burrowkin', 'mirefolk', 'corvi', 'goblin', 'stonebound'] as const

/** One villager of the six; built on demand so a heavy sculpted body never stalls the first frame. */
function makeTown(index: number): Town {
  const spec = RENDER.town
  const kind = SPECIES[index]
  const figure = makeFigure({ species: kind, seed: index + 2, weapon: null, armour: null, classId: 'scout', town: true })
  return {
    figure,
    x: spec.origin + index * spec.spacing,
    z: spec.z + (index % 2) * spec.zStep,
    dir: index % 2 === 0 ? 1 : -1,
    phase: index,
  }
}

/** Townsfolk start empty and join one per frame in stepTownsfolk (sculpted bodies cost ~0.1-0.8 s each). */
export function createTownsfolk(): Town[] {
  return []
}

export function stepTownsfolk(towns: Town[], dt: number, parent: Group): void {
  if (towns.length < SPECIES.length) {
    const town = makeTown(towns.length)
    towns.push(town)
    parent.add(town.figure.root)
  }
  const spec = RENDER.town
  const limit = STREET_END - spec.endPad
  for (const town of towns) {
    town.x += town.dir * dt * spec.speed
    if (town.x < spec.minX || town.x > limit) town.dir *= -1
    town.phase += dt * spec.step
    town.figure.root.position.set(town.x, 0, town.z)
    town.figure.root.rotation.y = town.dir > 0 ? Math.PI / 2 : -Math.PI / 2
    town.figure.setStep(town.phase, true)
    town.figure.setCarry(false)
  }
}
