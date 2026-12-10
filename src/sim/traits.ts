import { TRAITS } from '../data/balance'
import { INJURIES, QUIRKS, QUIRK_IDS, type Channel, type Condition, type Effect, type QuirkId } from '../data/traits'
import type { WeatherId } from '../data/weather'
import { chance } from './rng'
import { isNight } from './time'
import type { GameState, Hero, Party } from './types'

/** Where an effect is being asked about. Fields left out make a conditional effect not apply. */
export interface TraitCtx {
  floor?: number
  night?: boolean
  weather?: WeatherId
  victimHpShare?: number
}

export function ctxFor(state: GameState, party?: Party | null, floor?: number): TraitCtx {
  return { floor: floor ?? party?.floor, night: isNight(state.timeMs), weather: state.weather }
}

interface Held {
  id: string
  effects: Effect[]
}

function held(hero: Hero): Held[] {
  return [
    ...hero.quirks.map((id) => ({ id, effects: QUIRKS[id].effects })),
    ...hero.injuries.map((id) => ({ id, effects: INJURIES[id].effects })),
  ]
}

function applies(when: Condition | undefined, ctx: TraitCtx): boolean {
  if (!when) return true
  if (when.floorMin !== undefined && (ctx.floor === undefined || ctx.floor < when.floorMin)) return false
  if (when.floorMax !== undefined && (ctx.floor === undefined || ctx.floor > when.floorMax)) return false
  if (when.floors && (ctx.floor === undefined || !when.floors.includes(ctx.floor))) return false
  if (when.night !== undefined && when.night !== Boolean(ctx.night)) return false
  if (when.weather && (!ctx.weather || !when.weather.includes(ctx.weather))) return false
  if (when.victimHpBelow !== undefined && (ctx.victimHpShare === undefined || ctx.victimHpShare >= when.victimHpBelow)) return false
  return true
}

function clampMul(channel: Channel, value: number): number {
  const cap = TRAITS.caps[channel]
  return cap ? Math.min(cap[1], Math.max(cap[0], value)) : value
}

/** Product of this hero's own multipliers on a channel. */
export function selfMul(hero: Hero, channel: Channel, ctx: TraitCtx = {}): number {
  let mul = 1
  for (const trait of held(hero)) {
    for (const fx of trait.effects) {
      if (fx.scope === 'self' && fx.channel === channel && fx.mul !== undefined && applies(fx.when, ctx)) mul *= fx.mul
    }
  }
  return clampMul(channel, mul)
}

/** Sum of this hero's own flat amounts on a channel. */
export function selfAdd(hero: Hero, channel: Channel, ctx: TraitCtx = {}): number {
  let sum = 0
  for (const trait of held(hero)) {
    for (const fx of trait.effects) {
      if (fx.scope === 'self' && fx.channel === channel && fx.add !== undefined && applies(fx.when, ctx)) sum += fx.add
    }
  }
  const cap = TRAITS.caps[channel]
  return cap ? Math.min(cap[1], Math.max(cap[0], sum)) : sum
}

/** Party-scope effects: each trait counts once, however many heroes hold it. */
function partyEffects(heroes: Hero[], channel: Channel, ctx: TraitCtx, skip?: Hero): Effect[] {
  const seen = new Set<string>()
  const out: Effect[] = []
  for (const hero of heroes) {
    if (hero === skip) continue
    for (const trait of held(hero)) {
      if (seen.has(trait.id)) continue
      const scope = skip ? 'others' : 'party'
      const match = trait.effects.filter((fx) => fx.scope === scope && fx.channel === channel && applies(fx.when, ctx))
      if (match.length) {
        seen.add(trait.id)
        out.push(...match)
      }
    }
  }
  return out
}

export function partyMul(heroes: Hero[], channel: Channel, ctx: TraitCtx = {}): number {
  const mul = partyEffects(heroes, channel, ctx).reduce((m, fx) => m * (fx.mul ?? 1), 1)
  return clampMul(channel, mul)
}

export function partyAdd(heroes: Hero[], channel: Channel, ctx: TraitCtx = {}): number {
  return partyEffects(heroes, channel, ctx).reduce((sum, fx) => sum + (fx.add ?? 0), 0)
}

/** What the victim's partymates do for them ('others' scope), e.g. Kin-guard. */
export function othersMul(heroes: Hero[], victim: Hero, channel: Channel, ctx: TraitCtx = {}): number {
  const mul = partyEffects(heroes, channel, ctx, victim).reduce((m, fx) => m * (fx.mul ?? 1), 1)
  return clampMul(channel, mul)
}

/** Grit after injuries. */
export function gritOf(hero: Hero): number {
  return Math.max(0, hero.grit + selfAdd(hero, 'grit'))
}

/** Grit makes a lasting hurt less likely. */
export function lastingMul(hero: Hero, ctx: TraitCtx = {}): number {
  const [lo, hi] = TRAITS.gritLastingRange
  const grit = Math.min(hi, Math.max(lo, 1 - TRAITS.gritLasting * (gritOf(hero) - TRAITS.gritBase)))
  return grit * selfMul(hero, 'lastingChance', ctx)
}

/** Morale lost to hunger and the like, softened by the party and floored by grit. */
export function loseMorale(hero: Hero, amount: number, party: Hero[], ctx: TraitCtx = {}): void {
  const loss = amount * clampMul('moraleLoss', partyMul(party, 'moraleLoss', ctx) * selfMul(hero, 'moraleLoss', ctx))
  const floor = Math.min(hero.morale, moraleFloor(hero))
  hero.morale = Math.max(floor, Math.round(hero.morale - loss))
}

/** Grit keeps morale off the bottom. */
export function moraleFloor(hero: Hero): number {
  return Math.max(0, gritOf(hero) - TRAITS.gritMoraleFrom) * TRAITS.gritMoraleFloor
}

export function quirkSlots(hero: Hero): number {
  return TRAITS.slots + (hero.level >= TRAITS.thirdSlotLevel ? 1 : 0)
}

/** The quirks this hero could pick up on this clear, in data order, before the dice. */
export function quirkCandidates(hero: Hero, floor: number, boss: boolean): QuirkId[] {
  if (hero.quirks.length >= quirkSlots(hero)) return []
  return QUIRK_IDS.filter((id) => {
    if (hero.quirks.includes(id)) return false
    const rule = QUIRKS[id].earn
    if (rule.boss && !boss) return false
    if (rule.floors && !rule.floors.includes(floor)) return false
    const lists = [
      rule.archetype?.includes(hero.archetype),
      rule.species?.includes(hero.species),
      rule.classId?.includes(hero.classId),
    ].filter((v) => v !== undefined)
    if (lists.length && !lists.some(Boolean)) return false
    for (const [key, need] of Object.entries(rule.need ?? {})) {
      if ((hero.record[key as keyof Hero['record']] ?? 0) < (need ?? 0)) return false
    }
    return true
  })
}

/** Roll for one new quirk. Returns it, or null. Uses the sim RNG: this changes the hero. */
export function rollQuirk(state: GameState, hero: Hero, floor: number, boss: boolean): QuirkId | null {
  for (const id of quirkCandidates(hero, floor, boss)) {
    if (chance(state, QUIRKS[id].earn.p)) {
      hero.quirks.push(id)
      return id
    }
  }
  return null
}
