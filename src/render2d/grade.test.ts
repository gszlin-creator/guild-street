import { describe, expect, it } from 'vitest'
import { gradeFor } from './grade'

describe('2d grade', () => {
  it('keeps the lamps brighter at night than at noon', () => {
    const noon = gradeFor(12, 'clear')
    const night = gradeFor(21, 'clear')
    expect(night.glow).toBeGreaterThan(noon.glow)
    expect(night.gradeAlpha).toBeGreaterThan(noon.gradeAlpha)
  })

  it('washes the dusk painting out in the daytime', () => {
    expect(gradeFor(12, 'clear').cityWash).toBeGreaterThan(gradeFor(21, 'clear').cityWash)
  })
})
