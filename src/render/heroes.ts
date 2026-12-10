import type { Group } from 'three'
import type { GameState, Hero } from '../sim/types'
import { PLOTS } from './buildings'
import { RENDER } from './config'
import { makeFigure, type Figure } from './figures'

export interface HeroActor {
  figure: Figure
  key: string
  phase: number
}

export function stepHeroes(host: Group, actors: Map<string, HeroActor>, state: GameState, dt: number): void {
  const tavern = PLOTS.find((item) => item.id === 'tavern') ?? PLOTS[0]
  const gate = PLOTS.find((item) => item.id === 'gate') ?? PLOTS[PLOTS.length - 1]
  const seen = new Set<string>()
  for (const hero of state.heroes) {
    if (hero.status === 'dead' || hero.status === 'retired') continue
    seen.add(hero.id)
    const key = `${hero.species}:${hero.weapon ?? ''}:${hero.armour ?? ''}:${hero.helm ?? ''}:${hero.offhand ?? ''}:${hero.classId}`
    let actor = actors.get(hero.id)
    if (!actor || actor.key !== key) {
      if (actor) host.remove(actor.figure.root)
      const figure = makeFigure({
        species: hero.species,
        seed: hero.seed,
        weapon: hero.weapon,
        armour: hero.armour,
        helm: hero.helm,
        offhand: hero.offhand,
        classId: hero.classId,
      })
      host.add(figure.root)
      actor = { figure, key, phase: hero.seed }
      actors.set(hero.id, actor)
    }
    const spot = placeHero(hero, state, tavern, gate)
    actor.figure.root.visible = !spot.hidden
    actor.figure.root.position.set(spot.x, spot.y, spot.z)
    actor.figure.root.rotation.y = spot.face
    actor.phase += dt * (spot.moving ? RENDER.hero.walkRate : RENDER.hero.idleRate)
    actor.figure.setStep(actor.phase, spot.moving)
    actor.figure.setCarry(spot.carry)
  }
  for (const [id, actor] of actors) {
    if (seen.has(id)) continue
    host.remove(actor.figure.root)
    actors.delete(id)
  }
}

function placeHero(
  hero: Hero,
  state: GameState,
  tavern: { x: number; w: number },
  gate: { x: number; w: number },
): { x: number; y: number; z: number; face: number; moving: boolean; carry: boolean; hidden: boolean } {
  const party = state.parties.find((item) => item.heroIds.includes(hero.id))
  const index = party ? Math.max(0, party.heroIds.indexOf(hero.id)) : state.heroes.indexOf(hero)
  const spec = RENDER.hero
  const homeX = tavern.x + spec.homeX + (index % 4) * spec.homeSpread
  const homeZ = spec.homeZ + (index % 2) * spec.homeZStep
  const gateX = gate.x + gate.w * 0.5
  if (!party || hero.status !== 'away') {
    return { x: homeX, y: 0, z: homeZ, face: spec.faceIdle, moving: false, carry: false, hidden: false }
  }
  const going = party.phase !== 'returning'
  const along = party.phase === 'marching' ? party.travelled : party.phase === 'returning' ? 1 - party.travelled : 1
  const x = homeX + (gateX - homeX) * along + index * spec.lineGap
  const z = homeZ + (spec.gateZ - homeZ) * along
  let y = 0
  if (party.phase === 'marching' && party.travelled > spec.marchDrop) {
    y = -((party.travelled - spec.marchDrop) / spec.returnDrop) * spec.dropDepth
  }
  if (party.phase === 'returning' && party.travelled < spec.returnDrop) {
    y = -(1 - party.travelled / spec.returnDrop) * spec.dropDepth
  }
  const carry = party.phase === 'returning' && (party.gold > 0 || party.loot.length > 0)
  return {
    x,
    y,
    z,
    face: going ? Math.PI / 2 : -Math.PI / 2,
    moving: party.phase !== 'delving',
    carry,
    hidden: party.phase === 'delving',
  }
}
