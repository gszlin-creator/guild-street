import type { GameState, Hero } from '../sim/types'
import { PLOTS } from '../render/buildings'
import { RENDER } from '../render/config'

export interface Spot {
  x: number
  y: number
  faceRight: boolean
  moving: boolean
  hidden: boolean
}

/** Same places the 3D heroes stand, in street units. */
export function heroSpot(hero: Hero, state: GameState): Spot {
  const tavern = PLOTS.find((item) => item.id === 'tavern') ?? PLOTS[0]
  const gate = PLOTS.find((item) => item.id === 'gate') ?? PLOTS[PLOTS.length - 1]
  const party = state.parties.find((item) => item.heroIds.includes(hero.id))
  const index = party ? Math.max(0, party.heroIds.indexOf(hero.id)) : state.heroes.indexOf(hero)
  const spec = RENDER.hero
  const homeX = tavern.x + spec.homeX + (index % 4) * spec.homeSpread
  const gateX = gate.x + gate.w * 0.5
  if (!party || hero.status !== 'away') {
    return { x: homeX, y: 0, faceRight: true, moving: false, hidden: false }
  }
  const going = party.phase !== 'returning'
  const along = party.phase === 'marching' ? party.travelled : party.phase === 'returning' ? 1 - party.travelled : 1
  const x = homeX + (gateX - homeX) * along + index * spec.lineGap
  let y = 0
  if (party.phase === 'marching' && party.travelled > spec.marchDrop) {
    y = -((party.travelled - spec.marchDrop) / spec.returnDrop) * spec.dropDepth
  }
  if (party.phase === 'returning' && party.travelled < spec.returnDrop) {
    y = -(1 - party.travelled / spec.returnDrop) * spec.dropDepth
  }
  return {
    x,
    y,
    faceRight: going,
    moving: party.phase !== 'delving',
    hidden: party.phase === 'delving',
  }
}
