import type { SeasonId } from '../data/weather'
import { put, type Stamp } from './blocks'
import { PLOTS, STREET_END } from './buildings'
import { U } from './blocks'
import { hash } from './hash'
import { RENDER } from './config'

/** Slab, curb, gutter, and cobbles. Block units, same as the procedural buildings. */
export function groundStamps(wet: boolean, snowy: boolean, season: SeasonId): Stamp[] {
  const stamps: Stamp[] = []
  const gate = PLOTS.find((plot) => plot.id === 'gate')
  const cols = Math.ceil(STREET_END / U) + 8
  const tone = RENDER.ground
  put(stamps, -120, -0.9, -80, cols + 280, 0.9, 520, tone.slab, { roughness: tone.slabRough, metalness: 0 })
  put(stamps, -20, 0, 108, cols + 40, 2.6, 2.2, tone.curb, { roughness: tone.curbRough })
  put(stamps, -20, 0.04, 104, cols + 40, 0.4, 2.4, tone.gutter, { roughness: tone.gutterRough })
  for (let x = -8; x < cols; x += 2.7) {
    for (let z = 12; z < 108; z += 2.7) {
      const worldX = x * U
      if (gate && worldX > gate.x + 0.3 && worldX < gate.x + gate.w - 0.2 && z > 18 && z < 40) continue
      const n = hash(Math.round(x), Math.round(z))
      const color = snowy ? tone.snow : wet ? tone.wet : n > 0.5 ? tone.cobbleA : tone.cobbleB
      put(stamps, x, 0, z, 2.35, 0.62, 2.35, color, {
        roughness: wet ? tone.wetRough : tone.cobbleRough,
        metalness: wet ? tone.wetMetal : tone.cobbleMetal,
      })
    }
  }
  const tuft = season === 'autumn' ? tone.tuftAutumn : season === 'spring' ? tone.tuftSpring : season === 'summer' ? tone.tuftSummer : tone.tuftWinter
  for (let i = 0; i < 6; i++) {
    const x = Math.floor(hash(i, 3) * cols)
    put(stamps, x, 1, 12, 1, 1, 1, tuft, { roughness: 1 })
  }
  return stamps
}
