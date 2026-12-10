import { describe, expect, it } from 'vitest'
import { FLOOR_WAVES, MONSTERS } from '../../data/monsters'
import { BEAT, beatFor } from './script'

const delving = (floor: number, progress: number) => ({ phase: 'delving' as const, floor, progress, travelled: 0 })

describe('dungeon beat', () => {
  it('walks, fights, then loots each wave', () => {
    const waves = FLOOR_WAVES[1].length
    const span = 1 / waves
    expect(beatFor(delving(1, span * 0.1)).mode).toBe('walk')
    expect(beatFor(delving(1, span * 0.6)).mode).toBe('fight')
    expect(beatFor(delving(1, span * 0.95)).mode).toBe('loot')
    expect(beatFor(delving(1, span * 1.1)).waveIndex).toBe(1)
  })

  it('closes the gap while walking', () => {
    const start = beatFor(delving(2, 0))
    const later = beatFor(delving(2, (BEAT.walk / FLOOR_WAVES[2].length) * 0.99))
    expect(start.gap).toBeCloseTo(BEAT.waveLength)
    expect(later.gap).toBeLessThan(0.1)
    expect(later.scroll).toBeGreaterThan(start.scroll)
  })

  it('drops foes one at a time and all are down by the loot', () => {
    const span = 1 / FLOOR_WAVES[1].length
    const mid = beatFor(delving(1, span * 2 + span * 0.55))
    expect(mid.foes.length).toBe(3)
    expect(mid.foes[0].hp).toBeLessThan(mid.foes[2].hp)
    expect(mid.foes.filter((f) => f.engaged).length).toBe(1)
    const end = beatFor(delving(1, span * 2 + span * 0.95))
    expect(end.foes.every((f) => f.hp === 0 && f.fallen > 0)).toBe(true)
  })

  it('puts the king on floor five', () => {
    const beat = beatFor(delving(5, 0.8))
    expect(beat.boss).toBe(true)
    expect(beat.foes.map((f) => f.id)).toContain('king')
  })

  it('walks home facing the street', () => {
    const beat = beatFor({ phase: 'returning', floor: 3, progress: 0, travelled: 0.5 })
    expect(beat.homeward).toBe(true)
    expect(beat.foes).toEqual([])
  })

  it('fades in at the top of each floor', () => {
    expect(beatFor(delving(3, 0)).arrive).toBe(0)
    expect(beatFor(delving(3, 0.5)).arrive).toBe(1)
  })

  it('puts the Abbess at the bottom of the chapel', () => {
    const beat = beatFor(delving(14, 0.8))
    expect(beat.zone).toBe('chapel')
    expect(beat.boss).toBe(true)
    expect(beat.foes.map((f) => f.id)).toContain('abbess')
  })

  it('names every monster on some floor', () => {
    const used = new Set(Object.values(FLOOR_WAVES).flat(2))
    for (const id of Object.keys(MONSTERS)) expect(used.has(id as keyof typeof MONSTERS)).toBe(true)
  })
})
