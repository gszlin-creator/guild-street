import { CLASSES } from '../data/classes'
import { SPECIES } from '../data/species'
import { ITEMS } from '../data/items'
import { MONSTERS, type MonsterId } from '../data/monsters'
import { bestiary, enemyCell } from '../render/dungeon/stage'
import { art } from '../render/kesh/art'
import { ALL_FLOORS } from '../data/dungeon'
import { FLOOR_WAVES } from '../data/monsters'
import { conditions, kin, trades, roads, meadows, type Post, type Foe, type FieldId, type Element } from '../data/frontier'
import { gritOf, selfAdd, selfMul } from '../sim/traits'
import { heroPower } from '../sim/derive'
import { kitStats, attackSchool } from '../sim/gear'
import { affinity, element, effects, enemy, learn, retrain, points, secret, tree } from '../sim/training'
import { practice, grade, rank, station, workAction } from '../sim/work'
import { request } from '../sim/west'
import type { Hero } from '../sim/types'
import { portrait } from '../render/actors'
import { room, grass } from './scenes'
import { el, btn } from './dom'
import type { Ui } from './views'

const opened=new Set<string>()
function section(key:string,title:string) {
  const d=el('details','folio')
  d.open=opened.has(key)
  d.append(el('summary','',title))
  d.ontoggle=()=>{if(!d.isConnected)return; if(d.open) opened.add(key); else opened.delete(key)}
  return d
}
const hint=(s:string)=>el('p','dim',s)
export function stats(card:HTMLElement,ui:Ui,h:Hero) {
  const kit=kitStats(h)
  const [best,trade]=kin[h.species]
  const grid=el('div','field-stats')
  for(const [key,value] of Object.entries({HP:h.hp+'/'+h.heart,Strike:Math.round(h.strike+kit.strike*selfMul(h,'kitStrike')+selfAdd(h,'strike')),Guard:h.guard+kit.guard+selfAdd(h,'guard'),Grit:gritOf(h),Morale:h.morale,Power:heroPower(h).toFixed(1)})) {
    const cell=el('span','',key)
    cell.append(el('b','',String(value)))
    grid.append(cell)
  }
  const strike=attackSchool(h),school=element(h)
  card.append(grid,hint(strike+(strike===school?'':' · '+school)+(kit.heart?' · '+kit.heart+' kit vitality (½ guard each)':'')))
  card.append(hint(SPECIES[h.species].name+' · +4% power as '+CLASSES[best].name+(affinity(h)?' ✓':'')+' · +20% work rate as '+trades[trade][0]))
  const hidden=secret(h)
  if(hidden) card.append(el('p','synergy',hidden+' +7% power.'))
  if(h.post) card.append(btn('Leave post · '+trades[h.post][0],'ghost',()=>ui.act(station(ui.state,h,h.post!))))
  const d=section(h.id,'Training · '+points(h)+' points')
  d.append(hint('One point per level after the first. Study a root before its branches. Skills fire automatically. At level 12 you have 11 points for 12 points of training.'))
  tree(h).forEach((node,i)=>{
    if(i%3===0) d.append(el('h3','',i===0?CLASSES[h.classId].name:SPECIES[h.species].name))
    const row=el('div','row skill'+(i%3?' branch':''))
    const desc=el('div')
    desc.append(el('strong','',node.name),hint(node.effect))
    const learned=h.skills?.includes(i)
    if(!learned) desc.append(hint('Lv '+node.level+' · '+node.cost+' SP'+(node.material?' · 1 '+ITEMS[node.material].name:'')))
    row.append(desc,btn(learned?'Learnt':'Study','small',()=>ui.act(learn(ui.state,h,i)),learned || h.status!=='home' || points(h)<node.cost || h.level<node.level ||
      (node.requires>=0 && !h.skills?.includes(node.requires)) || (!!node.material && !ui.state.stock[node.material])))
    d.append(row)
  })
  if(h.skills?.length && h.status==='home') {
    const reset=el('details','folio')
    reset.append(el('summary','','Change training'),hint('Refund all points for one wild amber. Materials spent on lessons are lost.'),
      btn('Reset skills','ghost small',()=>ui.act(retrain(ui.state,h)),!ui.state.stock.amber))
    d.append(reset)
  }
  card.append(d)
}
export function interior(card:HTMLElement,ui:Ui,p:Post) {
  const s=ui.state, level=grade(s,p)
  if(!level) return
  const [name,job,item,perk,special]=trades[p]
  const extra={guild:'finishing upgrades',forge:'crafting kit',tavern:'hiring',market:'selling stock',shrine:'tending injuries',
    gate:'returning from a successful delve',west:'completing requests',alchemist:'using a tonic underground'}
  const h=s.heroes.find(hero=>hero.post===p)
  const d=section('post'+p,'Inside · '+name+(h?' · '+h.shortName:''))
  const scene=room(p,level)
  if(h) scene.append(portrait(h,true))
  d.append(scene,hint(job+' · produces '+ITEMS[item].name+' every 15 min at base speed. Each building upgrade adds 18% speed.'))
  if(h) {
    d.append(hint('Also earns job XP for '+extra[p]+'.'))
    const a=practice(h,p)
    d.append(el('strong','',h.name+' · rank '+rank(a)),hint(a.jobs+' jobs · '+Math.floor(a.xp)+' XP · +1 per 2 min and +2 per job'))
    const meter=el('progress')
    meter.max=1
    meter.value=a.progress
    meter.dataset.worker=h.id
    d.append(meter)
    const options=['Apprentice · +15% speed',perk+' · double every third batch',special+' · active, produce two every 30 min']
    options.forEach((label,i)=>{
      const owned=a.perks.includes(i)
      const row=el('div','row')
      row.append(hint(label+(owned?'':[' · rank 2',' · rank 3 + hinge',' · rank 4 + amber'][i])),
        btn(owned?'✓':'Learn','small',()=>ui.act(workAction(s,h,i)),owned || rank(a)<i+2 || (i>0&&!a.perks.includes(0))))
      d.append(row)
    })
    if(a.perks.includes(2)) d.append(btn(a.ready>s.timeMs?'Resting':special,'small',()=>ui.act(workAction(s,h,3)),a.ready>s.timeMs))
    d.append(btn('Release '+h.shortName,'ghost small',()=>ui.act(station(s,h,p))))
  } else {
    const free=s.heroes.filter(hero=>hero.status==='home'&&!hero.post&&hero.restUntil<=s.timeMs&&!s.orders.some(o=>o.heroIds.includes(hero.id)))
    if(!free.length) d.append(hint('No rested heroes free. Release another post or standing order first.'))
    for(const hero of free) d.append(btn('Station '+hero.shortName+(kin[hero.species][1]===p?' · +20%':'')+' · rank '+rank(practice(hero,p)),'ghost small',()=>ui.act(station(s,hero,p))))
  }
  card.append(d)
}
const counters:Record<Element,string>={
  fire:'Use an ember sabre or orb.', frost:'Use a frost axe or tome.', venom:'Use a venom dirk or coated knives.',
  physical:'Bring a mace or blade.', magic:'Bring a wand or staff.', ranged:'Bring a bow or crossbow.',
}
export function pedia(host:HTMLElement,ui:Ui) {
  const s=ui.state
  const card=el('div','card')
  const ids=Object.keys({...MONSTERS,...meadows}) as Foe[]
  card.append(el('h2','', 'Field notes · '+(s.seen?.length??0)+' / '+ids.length),
    hint('A first sighting reveals a page. Match a weakness for +12% power. Heavy foes inflict fatigue (−4%). Effects end with the encounter.'))
  const glossary=section('states','Status effects')
  for(const line of Object.values(conditions)) glossary.append(hint(line))
  card.append(glossary)
  const heroes=s.heroes.filter(h=>h.status==='home'&&!h.post&&h.restUntil<=s.timeMs&&!s.orders.some(o=>o.heroIds.includes(h.id))).map(h=>({h,power:heroPower(h)}))
  for(const id of ids) {
    if(id==='rat'||id==='hare') card.append(el('h3','',id==='rat'?'Under Kesh':'West of the wall'))
    if(!s.seen?.includes(id)) {card.append(el('div','unknown','◇   Unseen'));continue}
    const f=enemy(id)
    const d=section('foe'+id,f.name+' · '+f.weak)
    d.append(hint('Toughness ×'+f.weight+(f.weight>=2?' · inflicts fatigue':' · light')),el('p','',counters[f.weak]))
    const floor=ALL_FLOORS.find(f=>FLOOR_WAVES[f.n].some(w=>w.some(m=>m===id)))
    const road=roads.find(r=>r.foes.some(m=>m===id))
    if(floor) d.append(hint('First floor · '+floor.name+' · base threat '+floor.threat))
    if(road) d.append(hint(road.place+' · request power '+road.power))
    const encounter=floor?.n ?? (road?.foes.findIndex(k=>k===id)??0)+1
    const best=heroes.map(({h,power})=>({h,power:power*effects(h,id,encounter).multiplier})).sort((a,b)=>b.power-a.power)[0]
    if(best) d.append(hint('Best ready · '+best.h.shortName+' · '+best.power.toFixed(1)+' encounter power'))
    const draw=()=>{
      if(!d.open || d.querySelector('canvas')) return
      if(road) {
        const scene=grass(roads.indexOf(road),id as FieldId)
        scene.querySelector('.strike')?.remove()
        d.querySelector('summary')?.after(scene)
      } else {
        const key=id as MonsterId
        const face=el('canvas','foe-portrait')
        face.width=face.height=80
        const c=face.getContext('2d')!
        c.imageSmoothingEnabled=false
        c.translate(40,78)
        const paint=()=>enemyCell(c,bestiary[key][0],76)
        if(art('foes').image) paint()
        else window.addEventListener('kesh-foes',paint,{once:true})
        d.querySelector('summary')?.after(face,hint(MONSTERS[key].blurb))
      }
    }
    d.addEventListener('toggle',draw)
    draw()
    card.append(d)
  }
  host.append(card)
}
export function board(host:HTMLElement,ui:Ui) {
  const s=ui.state,j=s.journey
  const card=el('div','card')
  card.append(el('h3','','West Gate · requests'))
  if(!s.flags.returnedOnce) card.append(hint('The watch opens the road after your first dungeon return.'))
  else if(j) {
    const h=s.heroes.find(hero=>hero.id===j.hero)!
    const r=roads[j.index],id=r.foes[j.stage]
    const fx=effects(h,id,j.stage+1)
    const scene=grass(j.index,id)
    scene.append(portrait(h,true))
    const timer=el('progress')
    timer.max=r.seconds*1000
    timer.value=j.elapsed
    timer.dataset.journey='yes'
    card.append(scene,timer,el('strong','',r.place+' · '+(j.stage+1)+' / '+r.foes.length),
      hint(h.shortName+' vs '+enemy(id).name+' · '+[fx.active,fx.ailment,fx.tired?'Fatigue':'',fx.weak?'Weakness hit':''].filter(Boolean).join(' · ')),hint(r.job))
  } else {
    if(s.westReport) card.append(hint(s.westReport))
    const free=s.heroes.filter(h=>h.status==='home'&&!h.post&&h.restUntil<=s.timeMs&&!s.orders.some(o=>o.heroIds.includes(h.id)))
    roads.forEach((r,i)=>{
      const d=section('road'+i,r.place+' · '+r.power+' power')
      d.append(hint(r.job+' · '+r.seconds+'s · '+r.gold+'g + '+(i===3?2:1)+' amber + 2 × '+ITEMS[r.goods].name))
      if(!free.length) d.append(hint('No rested heroes free.'))
      else d.append(hint('Match or beat the listed power after effects. A failed job costs rest and any parcel.'))
      for(const h of free) d.append(btn('Send '+h.shortName+' · '+heroPower(h).toFixed(1),'ghost small',()=>ui.act(request(s,h,i)),i===1&&!s.stock.meal))
      card.append(d)
    })
  }
  host.append(card)
}
