import { creditJob } from './work'
import { roads } from '../data/frontier'
import { ITEMS, ITEM_IDS } from '../data/items'
import { addGold, addItem, takeItem } from './economy'
import { heroPower } from './derive'
import { discover, matchup } from './training'
import { say } from './journal'
import { chance, pick } from './rng'
import type { GameState, Hero, Recap } from './types'

export interface Journey { index:number; hero:string; elapsed:number; stage:number; score:number }
export function request(s:GameState,h:Hero,index:number) {
  const road=roads[index]
  if(!road || !s.heroes.includes(h) || s.journey || h.status!=='home' || h.post || h.restUntil>s.timeMs ||
    !s.flags.returnedOnce || s.orders.some(o=>o.heroIds.includes(h.id))) return {ok:false,error:'A rested hero with no duties is needed after the first return.'}
  if(index===1 && !takeItem(s,'meal',1)) return {ok:false,error:'The ferryman needs a meal.'}
  s.journey={index,hero:h.id,elapsed:0,stage:0,score:0}
  h.status='away'
  discover(s,[road.foes[0]])
  s.rev++
  return {ok:true}
}
export function tickWest(s:GameState,step:number,recap:Recap) {
  const j=s.journey
  if(!j) return
  const road=roads[j.index]
  const h=s.heroes.find(h=>h.id===j.hero)
  if(!road || !h) { delete s.journey; return }
  j.elapsed+=step
  if(j.elapsed<road.seconds*1000*(j.stage+1)/road.foes.length) return
  const foe=road.foes[j.stage]
  j.score+=heroPower(h)*matchup(h,[foe],j.stage+1)/road.foes.length
  j.stage++
  s.rev++
  if(j.stage<road.foes.length) {
    discover(s,[road.foes[j.stage]])
    return
  }
  const win=j.score>=road.power
  let line=h.shortName+' returned from '+road.place
  if(win) {
    creditJob(s,'west')
    const amber=j.index===3?2:1
    addGold(s,road.gold,recap,'loot')
    addItem(s,'amber',amber,recap)
    addItem(s,road.goods,2,recap)
    line+=' with '+road.gold+'g, '+amber+' amber and 2 × '+ITEMS[road.goods].name
    if(chance(s,.12)) {
      const grade=j.index===3 && s.stats.abbess ? pick(s,[6,7,8,9]) : j.index+1
      const drop=pick(s,ITEM_IDS.filter(id=>ITEMS[id].tier===grade))
      addItem(s,drop,1,recap)
      line+=' and '+ITEMS[drop].name
    }
    h.xp+=3+j.index*3
  } else {
    line+=' empty-handed. Bring stronger kit or match the local weaknesses.'
    h.hp=Math.max(1,h.hp-Math.ceil(h.heart*.25))
  }
  h.status='home'
  h.restUntil=s.timeMs+(win?15000:45000)
  s.westReport=line
  say(s,recap,line,'loot',{offlineToo:true})
  delete s.journey
}
