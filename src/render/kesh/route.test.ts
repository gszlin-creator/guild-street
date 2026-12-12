import { pitRect } from '../layout'
import { expect, it } from 'vitest'
import { CANAL, PLOTS } from '../buildings'
import { RENDER } from '../config'
import { bend, bridgeLift, brook, lane, levelAt, placeWalker } from './route'

it('winds in both directions and descends towards the cellar', () => {
  const samples = Array.from({length:420},(_,i)=>i/10)
  expect(Math.max(...samples.map(bend))-Math.min(...samples.map(bend))).toBeGreaterThan(2)
  for (const x of samples) {
    expect(levelAt(x+.1)).toBeLessThanOrEqual(levelAt(x))
    expect(Math.abs(bend(x+.1)-bend(x))).toBeLessThan(.13)
  }
  expect(levelAt(2)-levelAt(PLOTS[PLOTS.length-1].x+2)).toBeGreaterThan(2)
})

it('keeps traffic between both pairs of parapets', () => {
  for (const mid of [(CANAL.x0+CANAL.x1)/2,brook]) {
    for (const z of [4.13,4.75,5.75]) {
      const p = {x:mid,y:0,z}
      placeWalker(p)
      expect(Math.abs(p.z-lane(mid))).toBeLessThan(.65)
      expect(p.y).toBeCloseTo(levelAt(mid)+bridgeLift(mid)+.018)
    }
  }
  expect(bridgeLift(brook)).toBeGreaterThan(0)
  expect(lane(CANAL.x0)).toBe(RENDER.yard.laneZ)
})

it('leaves the cellar stair open beside the last bend', () => {
  const pit = pitRect()
  for (let x=pit.x0;x<=pit.x1;x+=.05) {
    expect(lane(x)-RENDER.terraces.width/2).toBeGreaterThan(pit.z1)
  }
})
