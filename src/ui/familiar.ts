import { paintWild } from '../render/kesh/kin'
import { points } from '../sim/training'
import { el } from './dom'
import type { GameState } from '../sim/types'
import type { Ui } from './views'

export function pudding() {
  const c=el('canvas')
  paintWild(c,'pudding')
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
