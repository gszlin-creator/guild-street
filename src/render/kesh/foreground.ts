import { brook, levelAt, lane } from './route'
import { CANAL, PLOTS } from '../buildings'
import { RENDER } from '../config'
import { Mason, tiles as t } from './art'
import { Mesh, Group } from 'three'

let cached: Group | undefined

// A second row of inhabited roofs behind the shops, in front of the far skyline.
function upperTown(m: Mason, x: number, z: number, w: number, h: number, i: number) {
  const peak = x+w*.48
  const wall = i%3===1 ? t.masonry : t.bay
  m.box(wall,x,-2.2,z,w,h+2.2,2.48)
  m.box(t.beam,x-.08,h-.14,z+.16,w+.16,.16,2.8)
  const top = h+1.26+(i%3)*.28
  m.quad(wall,[x,h,z],[x+w,h,z],[peak,top,z],[peak,top,z])
  for (const edge of [x-.16,x+w+.16]) {
    m.quad(t.slate,[edge,h-.08,z+.32],[edge,h-.08,z-2.8],[peak,top,z-2.8],[peak,top,z+.32])
  }
  m.box(t.masonry,x+.42,h,z-1,.36,top-h+.38,.37)
  m.box(t.stone,x+.37,top+.36,z-.95,.46,.12,.47)
  m.box(t.dormer,peak-.39,h-.08,z+.07,.78,.89,.13)
  if (i%2===0) {
    m.box(t.beam,x-.09,h-1.65,z+.61,w+.18,.16,.74)
    for (let j=0;j<9;j++) m.box(t.beam,x+.08+j*(w-.2)/8,h-1.55,z+.58,.064,.49,.085)
    m.box(t.beam,x-.08,h-1.1,z+.62,w+.16,.074,.14)
  }
  for (let j=0;j<3;j++) {
    const a=x+(j+.45)*w/3
    m.front(t.dormer,a-.23,h-1.46,z+.028,.56,1.05)
    if ((i+j)%3===1) m.front(t.amber,a-.045,h-1.2,z+.05,.17,.31,.46)
  }
}

function garland(m:Mason,x:number,z:number,y:number,w:number,fall:number) {
  const point = (i:number): [number,number,number] => {
    const u=i/14
    return [x+w*u,y+fall*u-2.36*u*(1-u),z+1.32*u]
  }
  for (let i=0;i<14;i++) {
    const [a,b,c]=point(i), [d,e,f]=point(i+1)
    m.quad(t.beam,[a,b,c],[d,e,f],[d,e+.032,f],[a,b+.032,c])
    if (i%4===2) {
      m.box(t.beam,a-.026,b-.13,c,.052,.14,.052)
      m.box(t.amber,a-.082,b-.37,c+.079,.164,.24,.16)
      m.box(t.slate,a-.11,b-.14,c+.108,.22,.06,.22)
    } else if (i%2===1) {
      m.quad(i%3 ? t.pennant : t.awning,[a,b,c],[a+.23,b,c+.03],[a+.13,b-.32,c],[a+.13,b-.32,c])
    }
  }
}

/** The near side of the street. Leave the pedestrian lanes and river view open. */
export function foreground() {
  if (cached) return cached.clone()
  const m = new Mason()
  const back = new Mason()
  const last = PLOTS[PLOTS.length-1]
  for (let i=0;i<21;i++) {
    const x=-12+i*3.34
    if (x > last.x+7) break
    const z=-7.24-(i*5%4)*.83
    upperTown(back,x,z,3.22,(i*7%5)*.68+2.25+levelAt(x),i)
  }
  for (const plot of PLOTS) {
    const x=plot.x, y=levelAt(x)+3.86
    const z=lane(x)-3.74
    if (plot.id==='guild' || plot.id==='market' || plot.id==='alchemist') {
      garland(back,x-1.84,z,y,plot.w+2.68,-.54)
      for (const a of [x-1.84,x+plot.w+.84]) {
        const h = a<x ? y : y-.54
        back.box(t.beam,a-.05,levelAt(a),z+(a<x ? 0 : 1.32),.1,h-levelAt(a)+.14,.1)
      }
    }
  }
  const mid = (CANAL.x0+CANAL.x1)/2
  const { half } = RENDER.kesh.basin
  for (let j = -2;j*2.52<PLOTS[PLOTS.length-1].x+4;j++) {
    const x = j * 2.52
    if (x+2.52 > mid-half && x < mid+half) continue
    if (Math.abs(x+1.26-brook)<2.65) continue
    const z = Math.max(lane(x),lane(x+1.26),lane(x+2.52))+2.83
    m.box(t.masonry,x,.06,z,2.51,.51,.38)
    m.box(t.stone,x,.54,z+.04,2.51,.13,.46)
    m.box(t.masonry,x,.1,z+.06,.4,.86,.51)
    m.box(t.stone,x-.04,.94,z+.1,.48,.12,.58)
    if (j%2 === 0) {
      m.box(t.beam,x+.14,1,z-.09,.115,.68,.12)
      m.box(t.dormer,x+.045,1.62,z,.31,.41,.31)
      m.box(t.slate,x,2,z+.05,.41,.1,.41)
    }
  }
  // Staggered roofs, chimney stacks and stalls give the camera a near parallax layer.
  for (const plot of PLOTS) {
    const x = plot.x + plot.w*.83
    if (x-1.7 < mid+half && x+1.7 > mid-half) continue
    if (Math.abs(x+1.55-brook)<2.72) continue
    const z = Math.max(lane(x),lane(x+1.55),lane(x+3.1)) + 4.64
    const w = 3.1
    const y = plot.id === 'guild' ? 2.24 : 2.05
    m.box(t.bay,x,.04,z+1.05,w,y-.04,1.96)
    m.quad(t.slate,[x-.12,y,z+1.29],[x+w+.12,y,z+1.29],[x+w+.12,y+1.16,z],[x-.12,y+1.16,z])
    m.quad(t.slate,[x+w+.12,y,z-1.15],[x-.12,y,z-1.15],[x-.12,y+1.16,z],[x+w+.12,y+1.16,z])
    m.box(t.beam,x-.14,y+1.1,z+.08,w+.28,.14,.16)
    m.box(t.masonry,x+w-.78,y,z+.41,.42,1.79,.53)
    m.box(t.stone,x+w-.84,y+1.76,z+.47,.54,.12,.65)
    m.box(t.beam,x-1.54,.08,z+.12,1.38,1.04,1.24)
    m.quad(t.awning,[x-1.65,1.07,z+.19],[x,1.07,z+.19],[x,1.5,z-1.2],[x-1.65,1.5,z-1.2])
  }
  const near = m.finish()
  near.traverse(o => {
    if (!(o instanceof Mesh)) return
    const p = o.geometry.getAttribute('position')
    for (let i=0;i<p.count;i++) p.setY(i,p.getY(i)+levelAt(p.getX(i)))
    o.geometry.computeVertexNormals()
  })
  cached = new Group()
  cached.add(near,back.finish(false))
  return cached.clone()
}
