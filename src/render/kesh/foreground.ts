import { brook, levelAt, lane } from './route'
import { CANAL, PLOTS } from '../buildings'
import { RENDER } from '../config'
import { cutout, facade, Mason, tiles as t } from './art'
import { Mesh, Group } from 'three'

let cached: Group | undefined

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
  const layers=new Group()
  const cargo=cutout('crates',1.17)
  cargo.position.set(CANAL.x0-1.53,.09+RENDER.quay.height,.67)
  layers.add(cargo)
  const last = PLOTS[PLOTS.length-1]
  for (let i=0;i<21;i++) {
    const x=-12+i*3.34
    if (x > last.x+7) break
    const z=-7.24-(i*5%4)*.83
    const roof=facade(i%3===0?'red':i%3===1?'homes':'blue',4.85+(i*7%5)*.61).root
    roof.position.set(x,levelAt(x)+RENDER.kesh.pavingY,z)
    layers.add(roof)
  }
  for (const [i,plot] of PLOTS.entries()) {
    const x=plot.x, y=levelAt(x)+3.86
    if (plot.id==='tavern' || plot.id==='forge') {
      // Fill both oblique sightlines with a second row behind the working yard.
      const inn=plot.id==='tavern'
      const rear=inn ? .12 : -3.12
      for (const side of [-1,1]) {
        const at=x+plot.w/2+side*(inn?2.58:2.1)
        const home=facade(side<0?'blue':'red',side<0?5.45:4.9).root
        home.position.set(at,levelAt(at)+RENDER.kesh.pavingY,rear+side*.42)
        layers.add(home)
      }
      const tree=cutout('tree',3.18)
      const at=inn ? x+.12 : x+plot.w-.06
      tree.position.set(at,levelAt(at)+RENDER.kesh.pavingY,rear+1.65)
      layers.add(tree)
    }
    if (plot.id==='tavern') {
      const edge=x+plot.w, next=PLOTS[i+1].x
      const loft=facade('homes',5.34).root
      loft.position.set(edge+.28,levelAt(next)+RENDER.kesh.pavingY,-3.36)
      const tree=cutout('tree',3.68)
      tree.position.set(edge-.18,levelAt(edge)+RENDER.kesh.pavingY,.72)
      const stock=cutout('crates',1.42)
      stock.position.set(next+.23,levelAt(next)+RENDER.kesh.pavingY,-.45)
      layers.add(loft,tree,stock)
    }
    if (plot.id==='shrine') {
      // Keep the garden on the upper landing and the roof behind both doors.
      const edge=x+plot.w, lower=PLOTS[i+1].x
      const base=levelAt(edge)+RENDER.kesh.pavingY
      const roof=facade('blue',4.62).root
      roof.position.set((edge+lower)/2,levelAt(lower)+RENDER.kesh.pavingY,lane(lower)-7.1)
      const tree=cutout('tree',3.25)
      tree.position.set(edge,base,3.01)
      const flowers=cutout('flowers',.92)
      flowers.position.set(edge-.18,base+.29,3.66)
      back.box(t.masonry,edge-.82,base,3.78,1.04,.26,.5)
      back.box(t.stone,edge-.86,base+.26,3.81,1.12,.075,.56)
      layers.add(roof,tree,flowers)
    }
    const z=lane(x)-3.74
    if (plot.id==='guild' || plot.id==='market' || plot.id==='alchemist') {
      const end=plot.id==='alchemist' ? CANAL.x0-1.62 : x+plot.w+.84
      garland(back,x-1.84,z,y,end-x+1.84,-.54)
      for (const a of [x-1.84,end]) {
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
      m.box(t.amber,x+.045,1.62,z,.31,.41,.31)
      m.box(t.slate,x,2,z+.05,.41,.1,.41)
    }
  }
  const nearRoof=facade('blue',3.5).root
  nearRoof.position.set(-1.32,levelAt(-1.32)+RENDER.kesh.pavingY,9.98)
  layers.add(nearRoof)
  // Staggered roofs, chimney stacks and stalls give the camera a near parallax layer.
  for (const plot of PLOTS) {
    const x = plot.x + plot.w*.83
    if (x-1.7 < mid+half && x+1.7 > mid-half) continue
    if (Math.abs(x+1.55-brook)<2.72) continue
    const z = Math.max(lane(x),lane(x+1.55),lane(x+3.1)) + 4.64
    const roof=facade(plot.id==='market'||plot.id==='tavern'?'red':'blue',3.52).root
    roof.position.set(x+1.52,levelAt(x+1.52)+RENDER.kesh.pavingY,z+.66)
    layers.add(roof)
  }
  const near = m.finish()
  near.traverse(o => {
    if (!(o instanceof Mesh)) return
    const p = o.geometry.getAttribute('position')
    for (let i=0;i<p.count;i++) p.setY(i,p.getY(i)+levelAt(p.getX(i)))
    o.geometry.computeVertexNormals()
  })
  cached = new Group()
  cached.add(near,back.finish(false),layers)
  return cached.clone()
}
