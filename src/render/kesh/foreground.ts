import { brook, levelAt, bend } from './route'
import { CANAL, PLOTS } from '../buildings'
import { RENDER } from '../config'
import { Mason, tiles as t } from './art'
import { Mesh, type Group } from 'three'

let cached: Group | undefined

/** The near side of the street. Leave the pedestrian lanes and river view open. */
export function foreground() {
  if (cached) return cached.clone()
  const m = new Mason()
  const mid = (CANAL.x0+CANAL.x1)/2
  const { half } = RENDER.kesh.basin
  for (let j = -2;j*2.52<PLOTS[PLOTS.length-1].x+4;j++) {
    const x = j * 2.52
    if (x+2.52 > mid-half && x < mid+half) continue
    if (Math.abs(x+1.26-brook)<2.65) continue
    const z = 8.52 + bend(x)*.44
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
    const z = plot.id === 'guild' ? 10.75 : 11.35
    const w = 3.1
    const y = plot.id === 'guild' ? 1.87 : 1.54
    m.box(t.bay,x,.04,z+1.05,w,y-.04,1.96)
    m.quad(t.slate,[x-.12,y,z+1.29],[x+w+.12,y,z+1.29],[x+w+.12,y+1.16,z],[x-.12,y+1.16,z])
    m.quad(t.slate,[x+w+.12,y,z-1.15],[x-.12,y,z-1.15],[x-.12,y+1.16,z],[x+w+.12,y+1.16,z])
    m.box(t.beam,x-.14,y+1.1,z+.08,w+.28,.14,.16)
    m.box(t.masonry,x+w-.78,y,z+.41,.42,1.79,.53)
    m.box(t.stone,x+w-.84,y+1.76,z+.47,.54,.12,.65)
    m.box(t.beam,x-1.54,.08,z+.12,1.38,1.04,1.24)
    m.quad(t.awning,[x-1.65,1.07,z+.19],[x,1.07,z+.19],[x,1.5,z-1.2],[x-1.65,1.5,z-1.2])
  }
  cached = m.finish()
  cached.traverse(o => {
    if (!('geometry' in o) || !(o instanceof Mesh)) return
    const p = o.geometry.getAttribute('position')
    for (let i=0;i<p.count;i++) p.setY(i,p.getY(i)+levelAt(p.getX(i)))
    o.geometry.computeVertexNormals()
  })
  return cached.clone()
}
