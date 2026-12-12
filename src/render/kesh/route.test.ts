import { pitRect, plotCentre } from '../layout'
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

it('takes walkers down a deep lane, out to the mill and back around the shrine', () => {
  const walk = (x: number) => {
    const p = { x, y: 0, z: RENDER.yard.laneZ }
    placeWalker(p)
    expect(p.z).toBeCloseTo(lane(x))
    return p.z
  }
  const inn = walk(plotCentre('tavern'))
  const apothecary = walk(plotCentre('alchemist'))
  expect(inn-apothecary).toBeGreaterThan(4)
  expect(walk(plotCentre('shrine'))-walk(plotCentre('market'))).toBeGreaterThan(7)
  const last = plotCentre('gate')
  for (let x=0;x<last;x+=.1) expect(Math.abs(walk(x+.1)-walk(x))).toBeLessThan(.36)
})

it('keeps plots level and puts walkable stone steps between them', () => {
  for (const plot of PLOTS) expect(levelAt(plot.x)).toBe(levelAt(plot.x+plot.w))
  for (const id of ['tavern','forge','shrine']) {
    const index = PLOTS.findIndex(p=>p.id===id)
    const start = PLOTS[index].x+PLOTS[index].w
    const end = PLOTS[index+1].x
    let last = levelAt(start), count = 0
    for (let x=start;x<end;x+=.01) {
      const p = {x,y:0,z:RENDER.yard.laneZ}
      placeWalker(p)
      expect(p.y).toBeCloseTo(levelAt(x)+.018)
      if (levelAt(x)===last) continue
      expect(last-levelAt(x)).toBeGreaterThan(.1)
      expect(last-levelAt(x)).toBeLessThan(.17)
      last = levelAt(x)
      count++
    }
    expect(count).toBeGreaterThanOrEqual(5)
  }
})
