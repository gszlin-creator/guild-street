import type { FieldId, Post } from '../data/frontier'
import { el } from './dom'

function panel(kind:string) {
  const root=el('div','miniature '+kind)
  const canvas=el('canvas')
  canvas.width=160
  canvas.height=64
  root.append(canvas)
  const c=canvas.getContext('2d')!
  function rect(x:number,y:number,w:number,h:number,color:string) {
    c.fillStyle=color
    c.fillRect(Math.round(x),Math.round(y),w,h)
  }
  return {root,rect,c}
}
const dark='#211925', gold='#f0ad55', cream='#ffe8a2'
const dyes={guild:'#99623e',market:'#b34439',forge:'#d26231',tavern:'#a75132',alchemist:'#46ae89',shrine:'#8884c6',gate:'#51679c',west:'#46846d'}
export function room(post:Post,level:number) {
  const {root,rect:r,c}=panel('room')
  const accent=dyes[post]
  r(0,0,160,64,dark)
  for(let y=0;y<7;y++) for(let x=-1;x<12;x++) {
    r(x*15+y%2*7,y*6,14,5,['#3b2c36','#45303a','#382735'][(x+3*y+4)%3])
  }
  for(let i=0;i<6;i++) {
    r(0,41+i*4,160,3,i%2?'#694035':'#553433')
    for(let x=0;x<6;x++) r(x*33+i%2*15,41+i*4,1,4,dark)
  }
  for(const x of [4,43,113,150]) {
    r(x,0,6,45,'#301e25'); r(x,0,1,43,'#99573b')
    r(x-2,38,10,6,'#50353a')
    r(x,4,6,2,gold)
  }
  for(const x of [17,124]) {
    r(x-2,7,22,26,dark)
    r(x,9,18,22,post==='west'?'#a5bd95':'#ec9855')
    for(let i=0;i<3;i++) r(x+4+i*5,9,1,22,'#713c30')
    r(x,20,18,2,'#713c30')
    r(x-4,31,26,2,'#ad6644')
  }
  for(let i=0;i<level;i++) {
    const x=80+(i===0?0:i===1?-22:22)
    r(x-7,1,14,23,accent); r(x-5,1,1,21,gold);r(x+4,1,1,21,gold)
    for(let j=0;j<5;j++) r(x-6+j,24+j,12-2*j,1,accent)
    r(x-1,8,2,10,cream); r(x-3,11,6,3,cream)
  }
  r(0,0,160,4,'#4d2e2c')
  for(let i=0;i<level+2;i++) {
    const x=12+i*6
    r(x,36-i%2*3,5,7+i%2*3,accent);r(x+1,35-i%2*3,2,1,cream)
  }
  for(const x of [10,100]) {
    r(x,43,49,11,'#412325'); r(x-1,42,51,3,'#a65935'); r(x,42,48,1,gold)
    for(let i=0;i<4;i++) r(x+3+i*12,46,7,7,'#703931')
  }
  if(post==='forge') {
    r(111,23,26,19,dark)
    for(let i=0;i<10;i++) {const h=4+(i*7)%12;r(114+i*2,42-h,2,h,i%2?gold:'#d54329')}
    r(115,39,18,3,cream)
  } else if(post==='gate'||post==='west') {
    for(const x of [111,122,133]) {r(x,17,2,25,'#905238');r(x-1,14,4,7,'#99a6b7');r(x,12,2,4,cream)}
    r(108,28,31,3,dark)
  } else if(post==='guild') {
    r(106,28,28,14,cream)
    for(let i=0;i<6;i++) r(110+i*4,32+(i*3)%6,4,2,'#9e6451')
  } else if(post==='tavern') {
    r(110,27,19,15,'#93482d')
    for(const y of [29,38]) r(109,y,21,2,dark)
    r(118,32,3,3,gold)
  } else for(let i=0;i<5;i++) {
    const x=104+i*9,y=33+i%3*2
    r(x,y,6,42-y,post==='shrine'?cream:accent)
    r(x+2,y-4,2,4,post==='shrine'?gold:'#609e91')
    r(x+1,y+1,2,3,cream)
  }
  const glow=c.createRadialGradient(113,34,2,113,34,53)
  glow.addColorStop(0,'#ffb73947');glow.addColorStop(1,'#ff891100')
  c.fillStyle=glow;c.fillRect(0,0,160,64)
  return root
}

// Body colour, ears, wings and antlers are keyed to the actual encounter.
const beasts:Record<FieldId,[string,number,number]> = {
  hare:['#dbaf89',13,10],rook:['#423959',12,13],slug:['#71a596',21,7],
  boar:['#884130',23,13],wasp:['#efa02d',13,8],wolf:['#57556b',22,11],
  ram:['#efe1bd',20,15],moth:['#b397e0',9,13],grub:['#c58755',23,9],stag:['#97392c',25,16],
}
export function grass(index:number,id:FieldId) {
  const {root,rect:r}=panel('pasture')
  r(0,0,160,64,['#7eb9c3','#db9c72','#9399bf','#68557a'][index])
  r(115,10,12,10,cream);r(117,8,8,14,cream)
  for(let i=0;i<160;i+=2) {
    r(i,24+5*Math.cos(i/17),2,22,'#587680')
    r(i,29+4*Math.sin(i/13),2,16,'#44665d')
  }
  r(0,35,160,29,'#91964d');r(0,43,160,13,'#c09a60')
  for(let i=0;i<100;i++) {
    const x=i*71%160,y=i*13%22
    r(x,36+y,3,1,y<7?'#ced56b':'#a57a52')
    r(x,57+i%7,2,4,'#4c633a')
    if(i%4===0) r(x,56+i%7,2,2,index===0?'#ffffbd':'#e48149')
  }
  for(let i=0;i<7;i++) {
    const x=6+i*23
    if(index===1) {r(x,33,19,3,'#588a93');r(x,31,5,7,'#d9b76c')}
    if(index===2) {r(x,27,3,12,dark);r(x,31,23,2,'#6a4536')}
    if(index===3) {r(x,27-i%3*3,7,12+i%3*3,'#434052');r(x,27-i%3*3,2,10,'#777184')}
  }
  const [color,w,h]=beasts[id]
  const flying=['wasp','rook','moth'].includes(id)
  const foe=el('canvas',flying?'foe flying':'foe')
  foe.width=40;foe.height=40
  const c=foe.getContext('2d')!
  function box(x:number,y:number,a:number,b:number,t:string) {c.fillStyle=t;c.fillRect(x,y,a,b)}
  const top=32-h
  if(flying) for(const x of [4,22]) {
    box(x,top-7,12,14,dark);box(x+1,top-6,10,10,id==='rook'?'#585274':'#ffddad')
    box(x+3,top-4,4,5,color)
  }
  if(!flying&&id!=='slug'&&id!=='grub') for(const x of [12,8+w-3])box(x,31,3,6,dark)
  box(9,top,w,h,dark);box(10,top+1,w-2,h-3,color);box(13,top+1,w-7,1,cream)
  box(6,top-3,10,10,dark);box(7,top-2,8,7,color)
  box(8,top,3,3,dark);box(8,top,1,1,gold)
  if(id==='hare'||id==='wolf') for(const x of [7,13])box(x,top-(id==='hare'?12:7),3,id==='hare'?10:5,color)
  if(id==='stag') for(const x of [8,15]) {box(x,2,2,12,gold);box(x-4,6,5,2,cream);box(x-4,3,2,4,gold)}
  if(id==='ram') {box(12,top-6,9,9,gold);box(15,top-4,4,5,dark)}
  if(id==='rook'||id==='boar') box(3,top+3,5,3,cream)
  if(id==='wasp'||id==='grub') for(let i=5;i<w;i+=5)box(9+i,top,2,h,dark)
  if(id==='slug') for(const x of [7,13])box(x,top-8,1,6,dark)
  // Silhouette and face details need to survive the small dock and journal scale.
  if(id==='hare') {
    box(10,top-11,1,8,'#eb9080')
    box(14,top-11,1,8,'#eb9080')
    box(20,top+2,4,4,cream)
    box(13,top+3,7,6,'#f7c79e')
    box(15,34,6,3,color)
  }
  if(id==='wolf'||id==='boar'||id==='stag') {
    box(3,top+2,7,4,color)
    box(2,top+2,3,2,dark)
    box(6,top+5,5,1,cream)
    box(8+w,top-1,5,4,color)
    box(11+w,top-3,3,3,color)
  }
  if(id==='boar') {box(4,top,2,5,cream);box(13,top-5,10,3,dark)}
  if(id==='wolf') {box(15,top+4,7,4,'#aaa3ae');box(11+w,top-4,3,2,cream)}
  if(id==='stag') for(let i=0;i<3;i++) box(17+i*5,top+4+i%2*3,2,2,cream)
  if(id==='slug'||id==='grub') box(6,32,w+4,2,'#d7bc79')
  if(id==='moth') for(const x of [5,26]) {
    box(x,top+5,7,6,'#bd7199')
    box(x+2,top-4,4,5,'#532c53')
    box(x+3,top-3,2,2,gold)
  }
  root.append(foe,el('i','strike'))
  return root
}
