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
// Each riser is also a mesh seam. The tread above it ends exactly where
// the next one starts, so feet and paving agree even on a diagonal path.
const forge = plotCentre('forge')
const apothecary = plotCentre('alchemist')
export const steps = [
  { start:tavern+2.65, end:apothecary-2.81, count:6, drop:.88 },
  { start:forge+2.22, end:market-2.46, count:5, drop:.64 },
  { start:shrine+2.67, end:gate-2.38, count:7, drop:.86 },
].flatMap(({start,end,count,drop}) => Array.from({length:count},(_,i)=>({
  x:start+(end-start)*i/(count-1), rise:drop/count,
})))

export function levelAt(x: number) {
  let y = .88
  for (const step of steps) {
    if (x < step.x) break
    y -= step.rise
  }
  return y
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
export function districtZ(x: number) {
  if ((x >= mill-1.52 && x <= forge+.68) || x >= gate-1.58) return 0
  return 3.65 * ease(x, guild+.9, tavern-.6)
    - 6.05 * ease(x, tavern+.78, apothecary-.75)
    + 2.4 * ease(x, apothecary+.68, mill-1.52)
    - 3.35 * ease(x, forge+.68, market-.76)
    + 4.05 * ease(x, market+.58, brook-1.68)
    + 3.1 * ease(x, brook+1.68, shrine-.24)
    - 3.8 * ease(x, shrine+1.52, gate-2.25)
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

// A traveller's trip coordinate keeps increasing through the bend. Turn it
// into a curve tangent to the arch normal, after avoidance has chosen a lane.
export function throughGate(p: {x:number; z:number}, centre:number, inward:number) {
  const {approach, turn, z} = RENDER.gateLight
  const d = (p.x-centre)*inward
  if (d >= approach) return
  const u = Math.max(0,d/approach)
  const forward = Math.sin(turn)
  p.x = centre + inward*d*(forward+(1-forward)*u*(2-u))
  p.z = z + Math.cos(turn)*d*(1-u)*(1-u) + (p.z-z)*u*u*(3-2*u)
}
