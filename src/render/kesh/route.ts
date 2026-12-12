import { CANAL, PLOTS } from '../buildings'
import { RENDER } from '../config'
import { plotCentre } from '../layout'

const mill = (CANAL.x0 + CANAL.x1) / 2
const shrine = plotCentre('shrine')
const market = plotCentre('market')
const gate = plotCentre('gate')
const guild = plotCentre('guild')
const tavern = plotCentre('tavern')
export const brook = (PLOTS.find(p => p.id === 'shrine')!.x - (RENDER.terraces.crossing + .7) / 2)
export const banks = [brook - 1.32, brook + 1.32] as const

// Cubic easing keeps both ends tangent to the flat landings.
function ease(x: number, a: number, b: number) {
  const t = Math.max(0, Math.min(1, (x-a)/(b-a)))
  return t*t*(3-2*t)
}
export function levelAt(x: number) {
  return .88 * (1-ease(x,tavern+1,tavern+4.7))
    - .64 * ease(x,market-3.6,market-1.1)
    - .86 * ease(x,shrine+1,gate-1.62)
}

// The road folds back on itself in depth. The mill bridge, cellar trench,
// square and activity yards retain their original local coordinates.
const bends = [
  [-RENDER.edges.leftPad,0], [-3,-1.08], [guild+.6,1.26], [tavern+2,-.82],
  [mill-3,1.06], [mill-1.35,0], [mill+1.35,0],
  [plotCentre('forge')+.7,1.53], [market,-1.02], [brook+1.6,1.24],
  [shrine+.45,1.39], [gate,.78], [gate+1.55,.78], [gate+3,0],
]
export function bend(x: number) {
  for (let i=1;i<bends.length;i++) {
    const [b,z] = bends[i]
    if (x>b) continue
    const [a,y] = bends[i-1]
    return y+(z-y)*ease(x,a,b)
  }
  return 0
}
// Move whole districts in depth. Keep bridge abutments, activity stations
// and the cellar mouth on landings rather than shearing rigid models.
const forge = plotCentre('forge')
export function districtZ(x: number) {
  if ((x >= mill-1.52 && x <= forge+.68) || x >= gate-1.58) return 0
  return 3.65 * ease(x, guild+.9, tavern-.6)
    - 6.05 * ease(x, tavern+.78, tavern+5.05)
    + 2.4 * ease(x, tavern+6.26, mill-1.52)
    - 3.35 * ease(x, forge+.68, market-.76)
    + 4.05 * ease(x, market+.58, brook-1.68)
    + 3.1 * ease(x, brook+1.68, shrine-.24)
    - 3.8 * ease(x, shrine+.56, gate-1.58)
}

export function lane(x: number) { return RENDER.yard.laneZ + bend(x) + districtZ(x) }

export function bridgeLift(x: number) {
  const u = (x-brook)/1.62
  return Math.abs(u) < 1 ? .27*(1-u*u) : 0
}

export function placeWalker(p: {x:number; y:number; z:number}) {
  const x = p.x
  const nearBridge = Math.min(Math.abs(x-mill),Math.abs(x-brook)) < 1.65
  const onRoad = nearBridge && p.z>2.53 ? 1 : ease(p.z,3.46,4.1)
  p.z += districtZ(x) + bend(x)*onRoad
  // Draw traffic into single narrow channels between parapets.
  const neck = Math.max(1-ease(Math.abs(x-mill),1.26,2.35),1-ease(Math.abs(x-brook),1.63,2.5))
  p.z += (lane(x)-p.z)*neck*onRoad*.48
  if (nearBridge && onRoad) p.z = Math.max(lane(x)-.98,Math.min(lane(x)+.98,p.z))
  p.y += levelAt(x)+(bridgeLift(x)+.018)*onRoad
}
