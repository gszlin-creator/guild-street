import type { Group } from 'three'
import { PLOTS, CANAL } from '../buildings'
import { RENDER } from '../config'
import { streetBounds } from '../edges'
import { Mason, tiles as t } from './art'
import { banks, bridgeLift, brook, lane, levelAt } from './route'

let cached: Group | undefined
export function terraces() {
  if (cached) return cached.clone()
  const m = new Mason()
  const {left,right} = streetBounds()
  const y = (x:number) => levelAt(x)+RENDER.kesh.pavingY
  // Inlaid stone courses follow the road. Leave the crossings clear.
  for (let x=left;x<right-.36;x+=.36) {
    if ((x>CANAL.x0-.75 && x<CANAL.x1+.38) || Math.abs(x-brook)<1.95) continue
    const b=x+.35
    for (const side of [-1,1]) {
      const z=lane(x)+side*RENDER.terraces.width/2
      const end=lane(b)+side*RENDER.terraces.width/2
      m.quad(t.stone,[x,y(x)+.033,z],[b,y(b)+.033,end],[b,y(b)+.033,end+.13],[x,y(x)+.033,z+.13],side === 1 ? .74 : .93)
    }
  }

  // The guild terrace overlooks the west fountain. A wide fan of stairs
  // descends to the plaza with carved cheeks and paired brass lamps.
  const g=PLOTS.find(p=>p.id==='guild')!
  const cx=g.x+g.w/2, base=y(cx), h=RENDER.terraces.guildRise
  m.box(t.masonry,g.x-.62,base-.09,.56,g.w+1.02,h+.07,5.78)
  m.box(t.stone,g.x-.68,base+h-.09,.66,g.w+1.14,.11,5.93)
  for (let j=0;j<7;j++) {
    const w=2.7+j*.23, rise=h*(7-j)/7
    m.box(t.masonry,cx-w/2,base,.94+j*.33,w,rise,.36)
    m.box(t.stone,cx-w/2-.035,base+rise-.045,1+j*.33,w+.07,.06,.4)
    if (j%3===0) for (const side of [-1,1]) {
      const x=cx+side*(w/2+.17), z=.89+j*.33
      m.box(t.masonry,x-.17,base,z,.34,rise+.34,.4)
      m.box(t.stone,x-.21,base+rise+.32,z+.04,.42,.09,.48)
      if (j===0) {
        m.box(t.beam,x-.05,base+rise+.4,z-.12,.1,.66,.1)
        m.box(t.dormer,x-.17,base+rise+1,z,.34,.46,.34)
        m.box(t.slate,x-.22,base+rise+1.45,z+.04,.44,.1,.42)
      }
    }
  }

  // A narrower timber crossing takes the descending road out of Market.
  const floor=y(brook)
  for (const x of banks) {
    for (let j=0;j<24;j++) {
      const z = -5.8+j*1.05
      m.box(t.masonry,x-.1,floor-1.4,z,.2,1.39,1.05)
      if (Math.abs(z-.53-lane(x)) < 2.2) continue
      m.box(t.stone,x-.16,floor-.03,z,.32,.19,1.03)
      if (j%3===0) m.box(t.masonry,x-.15,floor+.14,z,.3,.35,.31)
    }
  }
  for (let j=0;j<18;j++) {
    const x=brook-1.62+j*.18, z=lane(x+.09), top=floor+bridgeLift(x+.09)
    m.box(t.beam,x,top-.18,z+1.65,.179,.19,3.3)
    for (const side of [-1,1]) {
      const edge=z+side*1.49
      m.box(t.masonry,x,top-.38,edge+.08,.19,.39,.19)
      if (j%4===0 || j===17) {
        m.box(t.beam,x,top-.15,edge+.08,.16,.79,.17)
        m.box(t.stone,x-.025,top+.61,edge+.1,.21,.07,.21)
        if (j===0 || j===17) {
          m.box(t.dormer,x-.045,top+.68,edge+.12,.25,.34,.25)
          m.box(t.slate,x-.075,top+1,edge+.15,.31,.08,.31)
        }
      }
      m.box(t.beam,x,top+.47,edge+.05,.195,.085,.11)
    }
  }
  cached = m.finish()
  return cached.clone()
}
