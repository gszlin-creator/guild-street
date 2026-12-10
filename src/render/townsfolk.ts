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

export function createTownsfolk(): { towns: Town[]; roots: Group[] } {
  const towns: Town[] = []
  const roots: Group[] = []
  const spec = RENDER.town
  SPECIES.forEach((kind, index) => {
    const figure = makeFigure({ species: kind, seed: index + 2, weapon: null, armour: null, classId: 'scout', town: true })
    roots.push(figure.root)
    towns.push({
      figure,
      x: spec.origin + index * spec.spacing,
      z: spec.z + (index % 2) * spec.zStep,
      dir: index % 2 === 0 ? 1 : -1,
      phase: index,
    })
  })
  return { towns, roots }
}

export function stepTownsfolk(towns: Town[], dt: number): void {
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
