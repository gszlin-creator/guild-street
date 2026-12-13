// Four hand-keyed steps, shared by portraits and street sprites.
export function kinAtlas() {
  const sheet = document.createElement('canvas')
  sheet.width = 128
  sheet.height = 96
  const c = sheet.getContext('2d')!
  const ink = '#23192b', gold = '#e6a84d', light = '#ffde8a'
  for (let row=0; row<3; row++) for (let frame=0; frame<4; frame++) {
    const elf = row===0, dwarf = row===1
    const step = [2,0,-2,0][frame]
    const coat = ['#226352','#954126','#4f365c'][row]
    const trim = ['#77bf8b','#de8140','#b64e49'][row]
    const face = ['#edaa74','#e18f5e','#b84630'][row]
    const hair = ['#fbd991','#ac4924','#e56330'][row]
    c.setTransform(1,0,0,1,frame*32,row*32)
    function box(x:number,y:number,w:number,h:number,color:string) {
      c.fillStyle=color
      c.fillRect(x,y,w,h)
    }
    function panel(x:number,y:number,w:number,h:number,color:string) {
      box(x-1,y-1,w+2,h+2,ink)
      box(x,y,w,h,color)
    }
    for (const leg of [-1,1]) {
      const x=14+leg*(3+step)
      panel(x,25,4,4,'#683931')
      box(x,28,5,2,ink)
      box(x+2,27,2,1,gold)
    }
    c.translate(0,step ? 1 : 0)
    if (row===2) {
      panel(4,21,10,4,face)
      panel(2,17,4,6,trim)
      box(2,15,2,4,gold)
      for(let i=0;i<4;i++) box(5+i*2,19,1,3,gold)
    }
    panel(dwarf?6:8,15,dwarf?19:15,10,coat)
    box(10,17,11,6,trim)
    box(10,21,12,2,'#55302c')
    box(17,21,3,2,gold)
    panel(9-step,17,4,6,coat)
    box(10-step,21,3,2,face)
    panel(9,5,14,10,hair)
    panel(12,8,12,8,face)
    box(13,9,10,3,elf?'#ffcd91':trim)
    if(elf) {
      panel(8,6,5,11,'#ad683d')
      for(let i=0;i<8;i++) {
        box(5+i,6+i,2,3,ink)
        box(6+i,7+i,2,2,face)
      }
      box(10,5,13,2,light)
      box(13,7,5,2,hair)
      box(11,14,2,2,gold)
      box(8,16,13,2,'#397c64')
    } else if(dwarf) {
      panel(7,5,17,5,'#65526a')
      box(9,4,12,3,'#938597')
      box(7,8,18,2,gold)
      box(17,4,3,5,light)
      panel(12,14,12,5,hair)
      box(14,18,8,3,hair)
      for(const x of [13,16,20]) box(x,15,1,4,trim)
      box(16,20,4,1,gold)
    } else {
      for(const x of [9,18]) for(let i=0;i<6;i++) box(x+i,1+i,1+i/2|0,3,i<3?light:gold)
      panel(21,12,7,4,face)
      box(26,13,1,1,ink)
      box(23,16,2,2,light)
      box(9,8,4,7,'#883238')
    }
    for(const x of [16,22]) {
      box(x,10,2,3,ink)
      box(x,10,1,1,row===2?light:'#fff3d9')
    }
  }
  return sheet
}
