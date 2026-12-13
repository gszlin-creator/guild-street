import { CLASSES } from '../data/classes'
import { ITEMS, type ItemId } from '../data/items'
import { kin, secrets, meadows, weakness, type Element, type Foe, type FieldId } from '../data/frontier'
import { MONSTERS, wavesFor, type MonsterId } from '../data/monsters'
import { attackSchool } from './gear'
import { takeItem } from './economy'
import type { GameState, Hero, Party } from './types'

export function enemy(id:Foe) {
  if(Object.hasOwn(meadows,id)) {
    const [name,weak,weight]=meadows[id as FieldId]
    return {name,weak,weight}
  }
  const key=id as MonsterId
  return {name:MONSTERS[key].name,weak:weakness[key],weight:MONSTERS[key].toughness}
}
export function wave(p:Party) {
  const waves=wavesFor(p.floor)
  return waves[Math.min(waves.length-1, Math.floor(p.progress*waves.length))]
}
export function discover(s:GameState, ids:readonly Foe[]) {
  const seen=s.seen ??= []
  for(const id of ids) if(!seen.includes(id)) { seen.push(id); s.rev++ }
}
export function tree(h:Hero) {
  const names=[...CLASSES[h.classId].abilities,...kin[h.species].slice(2)]
  return names.map((name,i)=>{
    const n=i%3
    const material:ItemId|undefined=n===0 ? undefined : i===1?'hinge':i===2?'gloom':i===4?'amber':'glass'
    return {name,level:[1,3,5][n],material,requires:n===0?-1:i-n,
      effect:n===0?'Passive · +3% power':n===1?(i===1?'Active · expose foes for +8% power on odd floors':'Active · rally for +8% power on even floors'):
        i===2?'Passive · +6% against a weakness':'Passive · immune to fatigue'}
  })
}
export function points(h:Hero) { return Math.max(0,h.level-1-(h.skills?.length??0)) }
export function learn(s:GameState,h:Hero,i:number) {
  const node=tree(h)[i]
  if(!node || h.status!=='home' || !s.heroes.includes(h) || h.level<node.level || !points(h) ||
    h.skills?.includes(i) || (node.requires>=0 && !h.skills?.includes(node.requires))) return {ok:false,error:'Check the level, root skill and available points.'}
  if(node.material && !takeItem(s,node.material,1)) return {ok:false,error:'Missing '+ITEMS[node.material].name}
  h.skills=[...h.skills??[],i]
  s.rev++
  return {ok:true}
}
export function affinity(h:Hero) { return h.classId===kin[h.species][0] }
export function secret(h:Hero) { return h.level>=3 ? secrets[h.species+'-'+h.classId] : undefined }
export function training(h:Hero) {
  return 1+(affinity(h)?.04:0)+(secret(h)?.07:0)+(h.skills?.includes(0)?.03:0)+(h.skills?.includes(3)?.03:0)
}
export function element(h:Hero):Element {
  const hand=h.weapon && ITEMS[h.weapon].family
  const side=h.offhand && ITEMS[h.offhand].family
  if(hand==='brand'||side==='orb') return 'fire'
  if(hand==='rime'||side==='book') return 'frost'
  if(hand==='thorn'||side==='coating') return 'venom'
  return attackSchool(h)
}
export function effects(h:Hero,id:Foe,depth:number) {
  const target=enemy(id)
  const type=element(h)
  const weak=target.weak===type || target.weak===attackSchool(h)
  const cast=depth%2 ? 1 : 4
  const active=h.skills?.includes(cast) ? tree(h)[cast].name : ''
  const ailment=type==='fire'?'Burn':type==='frost'?'Chill':type==='venom'?'Poison':''
  const tired=target.weight>=2 && !h.skills?.includes(5)
  return {active,ailment,tired,weak,multiplier:1+(weak?(h.skills?.includes(2)?.18:.12):0)+(active?.08:0)+(ailment?.04:0)-(tired?.04:0)}
}
export function matchup(h:Hero,ids:readonly Foe[],depth:number) {
  return ids.reduce((sum,id)=>sum+effects(h,id,depth).multiplier,0)/ids.length
}
