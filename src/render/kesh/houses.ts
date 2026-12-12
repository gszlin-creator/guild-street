import type { BuildingId } from '../../data/buildings'
import { RENDER } from '../config'
import { Mason, tiles as t, type Tile } from './art'
import type { Group } from 'three'

const cache = new Map<string, Group>()
// Eave height, pitch rise and projection into the yard.
const profiles: Record<BuildingId, [number, number, number]> = {
  guild: [3.95, 1.92, 2.55], tavern: [3.52, 1.47, 2.4],
  alchemist: [3.26, 2.18, 2.14], forge: [2.92, 1.04, 2.2],
  market: [2.87, 1.2, 2.05], shrine: [4.32, 2.42, 2.25],
  gate: [3.32, .45, RENDER.stair.modelFront],
}

function gable(m: Mason, x: number, y: number, z: number, half: number, rise: number, depth: number) {
  const top = y + rise
  m.quad(t.bay,[x-half,y,z],[x+half,y,z],[x,top,z],[x,top,z])
  m.front(t.dormer,x-half*.32,y,z+.012,half*.64,rise*.59)
  for (const sign of [-1,1]) {
    const edge = x + sign*(half+.06)
    m.quad(t.slate,[edge,y-.05,z+.1],[edge,y-.05,z-depth],[x,top+.05,z-depth],[x,top+.05,z+.1])
    m.quad(t.beam,[edge,y-.13,z+.11],[x,top-.055,z+.11],[x,top+.06,z+.11],[edge,y-.035,z+.11])
  }
}

// Cut the lower floor away instead of painting windows across the shop.
function shop(m: Mason, id: BuildingId, width: number, h: number, z: number, sill: number) {
  const [page,u,v,w,d] = t[id]
  const opening = Math.min(h*.57, 2.04)
  const upper: Tile = [page,u,v,w,d*(h-opening)/(h-sill)]
  const glass = id === 'alchemist' ? t.jade : t.amber
  const back = z-1.22
  m.box(upper,.09,opening,z+.17,width-.18,h-opening,z+.81,t.bay)
  m.box(t.masonry,.14,sill,back,width-.28,opening-sill,back+.63)
  m.box(t.beam,.13,sill,z+.13,width-.26,.075,1.42)
  for (const edge of [.12,width-.36]) {
    m.box(t.bay,edge,sill,z+.05,.24,opening-sill,1.37)
    m.box(t.stone,edge-.04,sill,z+.15,.32,.34,.31)
  }
  // Backlit bottles, plates and small boxes sit on two shelves behind the counter.
  for (let row=0;row<2;row++) {
    const y = opening-.47-row*.49
    m.box(t.beam,.39,y,back+.34,width-.78,.07,.34)
    for (let i=0;i<11;i++) {
      const x = .48+i*(width-.99)/11
      const height = .11+((i*7+row*5)%6)*.043
      const tile = (i+row)%4===0 ? glass : (i%3===0 ? t.stone : t.dormer)
      m.box(tile,x,y+.07,back+.24,.14,height,.14)
      if (i%2) m.box(t.beam,x+.04,y+.07+height,back+.2,.06,.064,.06)
    }
  }
  const centre=width/2
  for (const x of [.38,centre+.47]) {
    const span=centre-.85
    m.box(t.bay,x,.3,z+.015,span,.55,.38)
    m.box(t.beam,x-.05,.82,z+.08,span+.1,.08,.48)
    m.box(t.stone,x+.17,.9,z,.18,.14,.19)
    m.box(glass,x+span-.25,.9,z-.06,.064,.18,.06)
  }
  if (id==='forge') {
    m.box(t.masonry,.42,.3,z+.17,1.22,1.2,.76)
    m.front(t.amber,.61,.65,z+.185,.84,.5)
    for (let i=0;i<5;i++) m.box(t.beam,.63+i*.18,.62,z+.21,.04,.54,.04)
  }
  m.box(t.beam,.02,opening-.08,z+.26,width-.04,.14,.32)
  for (const x of [.35,width-.35]) {
    m.box(t.beam,x-.032,opening-.4,z+.34,.064,.38,.065)
    m.box(glass,x-.095,opening-.58,z+.4,.19,.27,.19)
    m.box(t.slate,x-.15,opening-.31,z+.44,.3,.068,.28)
    m.box(t.beam,x-.11,opening-.61,z+.41,.22,.044,.2)
  }
}

function spire(m:Mason,x:number,y:number,z:number,r:number,h:number) {
  const peak:[number,number,number]=[x,y+h,z]
  const corners:[number,number,number][]=[[x-r,y,z+r],[x+r,y,z+r],[x+r,y,z-r],[x-r,y,z-r]]
  for (let i=0;i<4;i++) m.quad(t.slate,corners[i],corners[(i+1)%4],peak,peak,i%2 ? .72 : 1)
  m.box(t.beam,x-.04,y+h-.1,z+.04,.08,.42,.08)
  m.box(t.amber,x-.068,y+h+.24,z+.068,.136,.14,.136)
}

// Set the portcullis back from the stair behind a ring of carved stone.
function vault(m:Mason,w:number,h:number,z:number) {
  const x=w/2
  m.box(t.masonry,0,0,z-.86,w,h,z-.22)
  m.quad(t.slate,[-.08,h+.02,z-.85],[w+.08,h+.02,z-.85],[w+.08,h+.74,z-2.33],[-.08,h+.74,z-2.33])
  m.quad(t.slate,[-.08,h+.74,z-2.33],[w+.08,h+.74,z-2.33],[w+.08,h+.02,-.74],[-.08,h+.02,-.74])
  m.box(t.beam,-.1,h+.7,z-2.22,w+.2,.12,.2)
  m.front(t.masonry,x-1.36,0,z-.845,2.72,2.75,.032)
  m.box(t.masonry,0,2.63,z,w,h-2.63,.87)
  const point=(i:number,r:number,d:number):[number,number,number] => {
    const a=i*Math.PI/14
    return [x-r*Math.cos(a),1.14+r*Math.sin(a),d]
  }
  for (let i=0;i<14;i++) {
    const a=point(i,1.28,z), b=point(i+1,1.28,z)
    m.quad(t.masonry,a,b,[b[0],2.64,z],[a[0],2.64,z])
    m.quad(t.masonry,a,b,point(i+1,1.28,z-.86),point(i,1.28,z-.86),.33)
    m.quad(t.stone,point(i,1.28,z+.05),point(i+1,1.28,z+.05),point(i+1,1.57,z+.05),point(i,1.57,z+.05),i%2 ? .78 : 1)
  }
  for (const edge of [0,x+1.28]) {
    m.box(t.masonry,edge,0,z,x-1.28,2.63,.89)
    const mid=edge+(x-1.28)/2
    m.box(t.stone,edge-.04,1.03,z+.12,x-1.2,.17,.84)
    m.box(t.jade,mid-.09,1.32,z+.22,.18,.49,.2)
    m.box(t.slate,mid-.17,1.81,z+.29,.34,.11,.35)
    m.box(t.stone,edge-.06,h-.08,z+.15,x-1.16,.21,1.24)
    spire(m,mid,h+.13,z-.47,.63,.89)
  }
  for (let i=0;i<5;i++) m.box(t.beam,x-.82+i*.4,1.58,z-.61,.06,.86,.09)
  m.box(t.beam,x-1.08,1.63,z-.58,2.16,.09,.14)
  m.box(t.stone,x-1.29,h-.16,z+.08,2.58,.16,1.04)
  m.front(t.jade,x-.085,2.73,z+.12,.17,.29)
}

export function house(id: BuildingId, level: number, width: number) {
  const key = id + level
  const found = cache.get(key)
  if (found) return found.clone()
  const m = new Mason()
  const [base, rise, z] = profiles[id]
  const h = base + (level-1)*.27
  const x = width/2, ridge = z*.42
  const wall = id === 'gate' || id === 'shrine' ? t.masonry : t.bay
  const sill = id === 'gate' ? 0 : .26
  const open = id==='market' || id==='tavern' || id==='forge' || id==='alchemist'
  if (open) shop(m,id,width,h,z,sill)
  else if (id==='gate') vault(m,width,h,z)
  else m.box(t[id],.12,sill,z,width-.24,h-sill,z+.64,wall)
  if (sill) {
    m.box(t.masonry,.08,0,z+.04,width-.16,sill,z+.72)
    for (let i=0;i<3;i++) m.box(t.stone,x-1.02+i*.05,.08+i*.06,z+.5-i*.15,2.04-i*.1,.06,.5-i*.15)
  }
  // Projecting window bays and a lintel supporting the eaves.
  m.box(t.beam,.02,h-.09,z+.12,width-.04,.12,z+.83)
  if (id !== 'gate') {
    if (!open) for (const ratio of [.18,.61]) {
      m.box(wall,width-.1,.34,z-ratio*z,.19,h-.6,z*.33,wall)
    }
    m.quad(t.slate,[-.07,h,z+.24],[width+.07,h,z+.24],[width+.07,h+rise,ridge],[-.07,h+rise,ridge])
    m.quad(t.slate,[width+.07,h,-.88],[-.07,h,-.88],[-.07,h+rise,ridge],[width+.07,h+rise,ridge])
    for (const end of [.02,width-.02]) {
      m.quad(wall,[end,h,-.83],[end,h,z+.2],[end,h+rise,ridge],[end,h+rise,ridge])
    }
    m.box(t.beam,-.09,h+rise-.04,ridge+.08,width+.18,.12,.16)
    gable(m,x,h-.04,z+.23,width*(id==='guild' ? .28 : .17),rise*.93,z*.68)
    if (id==='tavern' || id==='guild') {
      for (const a of [.6,width-.6]) gable(m,a,h-.07,z+.21,.45,.73,1.03)
    }
    if (id==='alchemist') {
      m.box(t.bay,width-1.32,h-.53,ridge+.58,1.14,rise+.79,1.16)
      m.front(t.jade,width-.91,h+rise-.5,ridge+.59,.27,.44)
      spire(m,width-.75,h+rise+.26,ridge,.81,1.29)
    }
    if (id !== 'shrine') {
      const ch = id === 'forge' ? .84 : .36
      if (id==='forge') {
        m.box(t.masonry,.52,h+rise+.56,ridge+.16,.72,1.26,.72)
        m.box(t.stone,.41,h+rise+1.76,ridge+.27,.94,.17,.94)
        for (const a of [.55,.85]) m.front(t.amber,a,h+rise+1.42,ridge+.17,.14,.24)
      }
      m.box(t.masonry,.46,h,ridge+.22,ch,rise+.52,ch)
      m.box(t.stone,.4,h+rise+.46,ridge+.28,ch+.12,.15,ch+.12)
    }
    if (level >= 2 && id !== 'tavern' && id !== 'guild' && id !== 'alchemist') gable(m,width*.82,h-.04,z+.25,.49,.8,1.15)
    if (level >= 3 && id !== 'shrine' && id !== 'forge' && id !== 'market') {
      m.box(t.dormer,x-.39,h+rise-.42,ridge+.44,.78,1.12,.88)
      gable(m,x,h+rise+.7,ridge+.48,.53,.74,1.08)
    }
  }
  if (id==='shrine') {
    const top=h+rise
    m.box(t.masonry,x-.63,top-1.32,ridge+.63,1.26,2,1.26)
    m.box(t.stone,x-.71,top+.53,ridge+.71,1.42,.16,1.42)
    for (const a of [x-.49,x+.34]) {
      m.box(t.masonry,a,top+.67,ridge+.56,.15,.84,1.12)
      m.front(t.amber,a+.027,top-.12,ridge+.65,.092,.43)
    }
    m.box(t.amber,x-.18,top+.91,ridge+.17,.36,.46,.34)
    m.box(t.beam,x-.68,top+1.5,ridge+.68,1.36,.12,1.36)
    spire(m,x,top+1.62,ridge,.89,1.43)
  }
  if (id === 'guild') m.front(t.pennant,x-.55,h*.575,z+.12,1.1,h*.335)
  if (id === 'market' || id === 'tavern') {
    const w = id === 'market' ? width-.26 : width*.35
    const y = Math.min(h*.57,2.04)+.21
    const cloth = id === 'market' ? t.canopy : t.awning
    m.quad(cloth,[.12,y,z+.88],[w+.12,y,z+.88],[w+.12,y+.4,z],[.12,y+.4,z])
    m.front(cloth,.12,y-.14,z+.88,w,.14)
    if (id==='market') {
      for (let i=0;i<9;i++) {
        const a=.12+i*w/9
        m.quad(cloth,[a,y-.13,z+.89],[a+w/9,y-.13,z+.89],[a+w/18,y-.29,z+.89],[a+w/18,y-.29,z+.89])
      }
    }
    for (const edge of [.14,w+.03]) m.box(t.beam,edge,.08,z+.84,.065,y-.08,.07)
  }
  if (id !== 'gate') {
    // Deep eaves, upper storey braces and a little hanging ironwork.
    for (const a of [.23,width-.35]) {
      m.box(t.beam,a,h-.62,z+.23,.115,.56,.22)
      m.box(t.beam,a-.07,h-.26,z+.35,.24,.11,.35)
    }
    if (id==='guild' || id==='shrine') {
      for (const a of [.44,width-.74]) {
        m.box(t.stone,a-.09,0,z+.26,.48,.5,.45)
        m.box(t.masonry,a,.48,z+.2,.31,h-.51,.38)
        m.box(t.beam,a-.1,1.22,z+.55,.52,.08,.46)
        m.box(t.amber,a+.04,1.31,z+.49,.21,.38,.24)
        m.box(t.slate,a-.03,1.68,z+.54,.35,.09,.35)
      }
    }
  }
  const model = m.finish()
  cache.set(key,model)
  return model.clone()
}
