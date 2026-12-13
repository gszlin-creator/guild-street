import { points } from '../sim/training'
import { el } from './dom'
import type { GameState } from '../sim/types'
import type { Ui } from './views'

// Kept in the same low-resolution grid as the character cells.
export function pudding() {
  const c=el('canvas')
  c.width=48;c.height=48
  const ctx=c.getContext('2d')!
  const fur='#de904e',shadow='#ab5d35',milk='#ffdc93',ink='#211828',gold='#ffc054',hat='#35334b'
  const box=(x:number,y:number,w:number,h:number,color:string)=>{
    ctx.fillStyle=color
    ctx.fillRect(x,y,w,h)
  }
  function round(x:number,y:number,w:number,h:number,color:string) {
    box(x+2,y,w-4,h,color);box(x,y+2,w,h-4,color)
    box(x+1,y+1,w-2,h-2,color)
  }
  // The robe is mostly cat. Leave the paws short enough to clear the bell.
  const light='#f5ae60', brim='#55536c'
  round(10,26,32,19,ink)
  round(8,30,36,12,ink)
  round(11,26,30,19,shadow)
  round(9,30,34,11,shadow)
  round(10,28,32,13,fur)
  round(13,29,24,11,light)
  for(const x of [12,31]) {
    round(x,42,9,5,ink)
    round(x+1,42,7,4,fur)
    box(x+2,43,4,1,light)
  }
  for(let i=0;i<3;i++){
    box(11+i,33+i*3,5,1,shadow)
    box(36-i,33+i*3,5,1,shadow)
  }
  box(20,39,10,1,fur)
  for(const x of [7,35]) {
    round(x,25,9,8,ink)
    round(x+1,26,7,6,fur)
    box(x+2,26,4,2,light)
    box(x+3,30,1,2,shadow)
  }
  box(18,25,16,2,ink)
  round(23,26,6,6,ink)
  box(24,27,4,3,gold)
  box(24,27,2,1,milk)
  box(26,29,1,2,shadow)
  // Ginger ruff, dark forehead bars and a distinctly unimpressed gaze.
  round(12,13,28,13,ink)
  round(13,14,26,11,light)
  round(15,16,22,9,milk)
  box(18,14,16,4,light)
  for(const x of [21,25,29]) box(x,14,2,x===25?4:3,shadow)
  for(const x of [14,35]) for(const y of [18,21]) box(x,y,3,1,fur)
  for(const x of [19,29]) {
    box(x,18,4,2,ink)
    box(x===19?18:32,17,2,1,ink)
    box(x+1,19,1,1,gold)
  }
  box(24,20,4,1,'#a44d40')
  box(25,21,2,1,ink)
  box(23,22,2,1,shadow)
  box(27,22,2,1,shadow)
  for(let y=0;y<13;y++){
    const x=20-Math.floor(y*.6)
    box(x,y,4+y*2,1,ink)
    if(y)box(x+1,y,2+y*2,1,hat)
    if(y>2)box(x+2,y,2,1,brim)
  }
  box(15,10,22,2,'#655048')
  box(25,10,3,2,gold)
  round(5,12,41,4,ink)
  box(8,12,35,2,hat)
  box(9,13,17,1,brim)
  box(25,5,1,3,milk)
  box(24,6,3,1,milk)
  box(30,8,1,1,milk)
  // Crooked hazel staff, gripped in the near paw.
  for(let y=11;y<46;y++){
    const x=y<16?2:y<20?3:4+Math.floor((y-20)/5)
    box(x,y,3,1,ink)
    box(x+1,y,1,1,y%4?'#bc8057':'#ebba7b')
  }
  box(5,27,5,3,light)
  box(5,30,4,1,shadow)
  return c
}

const advice:Record<string,string>={
  meet:'I’m Pudding. Open Heroes and meet the goblin. We’re already over the tutorial budget.',
  send:'Parties → pick a hero → send. I’d come along, but this hat is dry-clean only.',
  marching:'They’ll signal if they need help. Watch the panel. I’ll watch the provisions.',
  flare:'A flare! Check what they need. They’ll improvise if you ignore them. I often do.',
  bell:'The bell offers alerts. Declining is perfectly respectable. I sleep through mine.',
  return:'They’re on their way home. Let them rest. I can demonstrate.',
  forge:'Raise the forge on Street. Your first knife costs one ore. My fee remains confidential.',
  guild:'Raise the hall for bigger parties. Put a steward inside for lamp oil.',
  heroes:'Tap a portrait for kit, traits and training. Your first point arrives at level two.',
  profile:'Tap any trait for the numbers. The tiny print was my lawyer’s idea.',
  expeditions:'Check the predicted floor before leaving. West Gate jobs open after the first return.',
  stock:'Spare kit can be reforged. Keep hinges for lessons. Nobody ever suspects the hinges.',
  pedia:'Meet a creature once to reveal its weakness. The ledger and saves are in here too.',
  ledger:'Export your save before changing devices. No, I don’t keep copies. Why?',
  tavern:'Hire here. A cook on shift makes meals, which I assure you are counted very carefully.',
  shrine:'Station an acolyte for wax. Injuries are tended on a hero’s card.',
  market:'A factor sorts hides. Check the price before selling. I deny owning the market.',
  alchemist:'A working still needs a brewer. Tonics help parties recover underground.',
  gate:'Both watches hire separately. Look under Parties for the road west.',
  training:'Take a root first. Choose either branch once you have the point and the material.',
  duty:'Workers gain XP as time passes and jobs finish. Release them before sending them out.',
  road:'One rested traveller per request. Deliveries cost a meal. Wild amber pays for rare kit.',
  gear:'Match ammo to your weapon. Two-handed kit takes both slots. Count the paws.',
  upgrade:'Construction pauses work. Unlike me, your staff resume automatically.',
  trait:'A flaw can improve with experience. I’m told this also applies to the person at the keyboard.',
  hire:'A hire takes a roster slot. Check their trade bonus before you put them to work.',
  sell:'Sold. I took no commission. There is no need to examine the receipt.',
  buy:'Supplies now live in Stock. A party packs food and a tonic automatically.',
  break:'Breaking kit returns part of its recipe. It does not return my deposit.',
  reforge:'Three identical pieces make one better piece. Drowned gear needs the forge.',
  release:'Off duty. The shift progress stays with the worker, so send them exploring.',
  station:'Time and finished jobs both teach the trade. Check back here to train.',
  study:'Points spent. Abilities trigger on their own. I too am self-motivated, occasionally.',
  repeat:'Standing orders send the same team back after rest. Cancel them to free the workers.',
  craft:'Check the kit in Heroes. The smith needs both drowned rulers’ trophies for unique work.',
}
export function familiar(pane:HTMLElement,current:()=>GameState) {
  const cat=el('button','pudding')
  cat.type='button'
  cat.setAttribute('aria-label','Ask Pudding for advice')
  cat.append(pudding())
  const line=el('div','aside-cat')
  line.setAttribute('role','status')
  pane.append(cat,line)
  let timer=0,turn=0,last='meet'
  function speak(message:string) {
    clearTimeout(timer)
    line.textContent=message
    line.hidden=false
    cat.classList.add('speaking')
    timer=window.setTimeout(()=>{line.hidden=true;cat.classList.remove('speaking')},6700)
  }
  function teach(key:string) {
    const s=current()
    if(!Object.hasOwn(advice,key) || cat.hidden) return
    last=key
    const known=s.tips??=[]
    if(known.includes(key)) return
    known.push(key)
    speak(advice[key])
  }
  cat.onclick=()=>{
    const s=current()
    const lines=[advice[last],s.parties.some(p=>p.flare)?'A flare is burning. Perhaps click that instead of my face.':
      s.gold<15?'Low on gold. Sell a spare hide. My purse is a decorative illusion.':
      s.heroes.some(h=>points(h)>0)?'Someone has unspent points. Check Training before I sell them.':'You’ve clicked me again. The developer insisted this was a feature.',
      'I was nowhere near that ledger. Which ledger?', 'My next spell skips the loading screen. It’s on cooldown.']
    speak(lines[(++turn)%lines.length])
  }
  line.hidden=true
  pane.parentElement?.addEventListener('click',event=>{
    if(!(event.target instanceof Element))return
    if(event.target.getAttribute('data-testid')==='party-repeat')teach('repeat')
    const node=event.target.closest('summary,button')
    if(!node)return
    const id=node.getAttribute('data-testid')??''
    const t=node.textContent??''
    if(id.startsWith('kit-'))teach('gear')
    else if(id==='upgrade'||id==='trait')teach(id)
    else if(t.startsWith('Inside'))teach('duty')
    else if(t.startsWith('Training'))teach('training')
    else if(t==='Craft')teach('craft')
    else if(t.endsWith(' power'))teach('road')
    else teach(t.split(' ')[0].toLowerCase())
  },true)
  let previous='',step=''
  return (ui:Ui,hidden:boolean)=>{
    cat.hidden=hidden
    if(hidden){line.hidden=true;previous='';step='';return}
    const context=ui.tab==='street'?ui.building:ui.tab==='heroes'&&ui.heroId?'profile':ui.tab
    const tutorial=ui.state.onboard
    const phase=tutorial==='flare'&&!ui.state.parties.some(p=>p.flare)?'marching':tutorial
    if(phase!==step && phase!=='done') teach(phase)
    else if(context!==previous || phase!==step) teach(context)
    previous=context
    step=phase
  }
}
