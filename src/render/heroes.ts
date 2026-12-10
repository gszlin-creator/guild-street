import type { Group } from 'three'
import type { GameState, Hero } from '../sim/types'
import { PLOTS } from './buildings'
import { RENDER } from './config'
import { figureStyle, makeFigure, type Figure, type PoseKind } from './figures'

export interface HeroActor {
  figure: Figure
  key: string
  phase: number
  /** Milliseconds since this actor was made; drives poses and glow. */
  clock: number
  wasAway: boolean
  cheerUntil: number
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
      actor = { figure, key, phase: hero.seed, clock: 0, wasAway: hero.status === 'away', cheerUntil: 0 }
      actors.set(hero.id, actor)
    }
    const spot = placeHero(hero, state, tavern, gate)
    actor.figure.root.visible = !spot.hidden
    actor.figure.root.position.set(spot.x, spot.y, spot.z)
    actor.figure.root.rotation.y = spot.face
    actor.phase += dt * (spot.moving ? RENDER.hero.walkRate : RENDER.hero.idleRate)
    actor.figure.setStep(actor.phase, spot.moving)
    actor.figure.setCarry(spot.carry)
    actor.clock += dt
    const away = hero.status === 'away'
    if (actor.wasAway && !away) actor.cheerUntil = actor.clock + RENDER.hero.cheerMs
    actor.wasAway = away
    actor.figure.setPose(...homePose(actor, hero.seed, spot.moving))
    actor.figure.setGlow(actor.clock / 1000)
  }
  for (const [id, actor] of actors) {
    if (seen.has(id)) continue
    host.remove(actor.figure.root)
    actors.delete(id)
  }
}

/** At home, heroes cheer when they get back and now and then practise a swing. */
function homePose(actor: HeroActor, seed: number, moving: boolean): [PoseKind, number] {
  if (moving) return ['none', 0]
  const spec = RENDER.hero
  if (actor.clock < actor.cheerUntil) return ['cheer', 1 - (actor.cheerUntil - actor.clock) / spec.cheerMs]
  const cycle = (actor.clock + (seed % 997) * 13) % spec.spar.everyMs
  if (cycle < spec.spar.swingMs) return ['attack', cycle / spec.spar.swingMs]
  return ['none', 0]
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
  // Four to a row, zigzagging front and back; each further row starts the zigzag the other way
  // and half a place along, so a fifth hero does not stand inside the first.
  const row = Math.floor(index / 4)
  const spread = figureStyle() === 'sculpt' ? spec.homeSpreadSculpt : spec.homeSpread
  const homeX = tavern.x + spec.homeX + ((index % 4) + (row % 2) * 0.5) * spread
  const homeZ = spec.homeZ + ((index + row) % 2) * spec.homeZStep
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
