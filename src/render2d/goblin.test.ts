import { describe, expect, it } from 'vitest'
import { poseGoblin } from './goblin'

describe('squat goblin', () => {
  it('swings the near arm against the far leg', () => {
    const pose = poseGoblin(Math.PI / 2, 'walk', true)
    const arm = pose.find((bone) => bone.part === 'armNear')
    const leg = pose.find((bone) => bone.part === 'legFar')
    expect(arm).toBeTruthy()
    expect(leg).toBeTruthy()
    expect((arm?.rot ?? 0) * (leg?.rot ?? 0)).toBeLessThan(0)
  })

  it('grins when it swings', () => {
    const idle = poseGoblin(0.2, 'idle', true).some((bone) => bone.part === 'head')
    const attack = poseGoblin(0.4, 'attack', true).some((bone) => bone.part === 'headGrin')
    expect(idle).toBe(true)
    expect(attack).toBe(true)
  })
})