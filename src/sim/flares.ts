import { MOD, RUN } from '../data/balance'
import { floorDef } from '../data/dungeon'
import type { ItemId } from '../data/items'
import { BARKS, SPECIES_ASIDE } from '../data/lines'
import { ARCHETYPES } from '../data/personalities'
import { courierMs, livingParty, rescueCost } from './derive'
import { qty, spareGear, spendGold, takeItem } from './economy'
import { findHero } from './heroes'
import { pushCoped, say } from './journal'
import { syncOnboard } from './onboard'
import { beginReturn, shrinkLoot, who } from './party'
import { chance, nextRand, pick } from './rng'
import { emptyRecap, type Flare, type FlareKind, type GameState, type Hero, type Party, type Recap, type SupplyWant } from './types'

export interface ActionResult {
  ok: boolean
  error?: string
}

export type FlareChoice =
  | { kind: 'cope' }
  | { kind: 'supply'; fast: boolean }
  | { kind: 'rescue' }
  | { kind: 'retreat' }
  | { kind: 'push' }
  | { kind: 'merc' }
  | { kind: 'healer' }
  | { kind: 'scout' }

export function supplyItem(state: GameState, want: SupplyWant): ItemId | null {
  if (want === 'food') {
    if (qty(state, 'meal') > 0) return 'meal'
    if (qty(state, 'mushroom') > 0) return 'mushroom'
    return null
  }
  if (want === 'potion') return qty(state, 'tonic') > 0 ? 'tonic' : null
  return spareGear(state)
}

export function scheduleFlare(state: GameState, party: Party): void {
  const recent = party.hadFlare
  party.hadFlare = false
  party.nextFlareAt = -1
  party.planned = null
  if (party.tutorial && party.floor === 1) {
    party.nextFlareAt = 0.32
    party.planned = 'supply'
    return
  }
  if (party.tutorial && party.floor === 2 && !state.flags.firstExtractionDone) {
    party.nextFlareAt = 0.4
    party.planned = 'extraction'
    return
  }
  const heroes = livingParty(state, party)
  let odds = recent ? 0.14 : 0.32
  if (party.supplies.food <= 0 || party.supplies.potions <= 0) odds += 0.22
  if (party.floor >= 5) odds += 0.4
  if (heroes.some((h) => h.archetype === 'glory') && party.floor >= 4) odds += 0.25
  if (!chance(state, Math.min(0.85, odds))) return
  party.nextFlareAt = 0.26 + nextRand(state) * 0.36
}

function wantFor(state: GameState, party: Party, heroes: Hero[]): SupplyWant {
  if (party.supplies.food <= 0) return 'food'
  if (party.supplies.potions <= 0) return 'potion'
  if (heroes.some((h) => h.archetype === 'tinkerer') || chance(state, 0.34)) return 'gear'
  return chance(state, 0.55) ? 'food' : 'potion'
}

function chooseKind(state: GameState, party: Party, heroes: Hero[]): FlareKind {
  const avg = heroes.reduce((sum, h) => sum + h.hp / Math.max(1, h.heart), 0) / heroes.length
  const glory = heroes.some((h) => h.archetype === 'glory')
  if (party.floor >= 5 || (glory && party.floor >= 4 && chance(state, 0.65))) return 'support'
  if (avg < 0.45 || (party.floor >= 4 && chance(state, 0.5))) return 'extraction'
  return 'supply'
}

function speakerFor(heroes: Hero[], kind: FlareKind): Hero {
  if (kind === 'supply') {
    return [...heroes].sort((a, b) => ARCHETYPES[a.archetype].retreat - ARCHETYPES[b.archetype].retreat)[0]
  }
  if (kind === 'support') return heroes.find((h) => h.archetype === 'glory') ?? heroes[0]
  return [...heroes].sort((a, b) => ARCHETYPES[b.archetype].risk - ARCHETYPES[a.archetype].risk)[0]
}

function goodsWord(id: ItemId): string {
  if (id === 'meal' || id === 'mushroom') return 'food'
  if (id === 'tonic') return 'a tonic'
  return 'spare gear'
}

function standingOn(state: GameState, want: SupplyWant): boolean {
  if (want === 'food') return state.standing.food
  if (want === 'potion') return state.standing.potion
  return state.standing.gear
}

function markAnswered(state: GameState, standing: boolean): void {
  state.stats.flaresAnswered += 1
  state.today.flares += 1
  state.guild.xp += 4
  if (!standing) {
    state.flags.flareAnswered = true
    state.standing.unlocked = true
  }
}

function markShield(state: GameState, party: Party, flare: Flare): void {
  if (!flare.shield) return
  party.shield = Math.max(party.shield, 1)
  state.flags.firstExtractionDone = true
}

export function spawnFlare(state: GameState, party: Party, recap: Recap): void {
  const heroes = livingParty(state, party)
  if (!heroes.length) return
  const kind = party.planned ?? chooseKind(state, party, heroes)
  const speaker = speakerFor(heroes, kind)
  const want = kind === 'supply' && party.tutorial && party.floor === 1 ? 'food' : wantFor(state, party, heroes)
  const bark = `${pick(state, BARKS[speaker.archetype][kind])} ${chance(state, 0.3) ? SPECIES_ASIDE[speaker.species] : ''}`.trim()
  const flare: Flare = {
    kind,
    want: kind === 'supply' ? want : 'food',
    heroId: speaker.id,
    bark,
    reason: kind === 'supply' ? 'Supplies are thin.' : kind === 'extraction' ? 'They are cornered.' : 'The next room has a name.',
    expiresAt: state.timeMs + RUN.flareMs,
    floor: party.floor,
    shield: kind === 'extraction' && !state.flags.firstExtractionDone,
    tutorial: Boolean(party.tutorial && party.floor === 1 && kind === 'supply'),
  }
  party.hadFlare = true
  party.planned = null
  party.nextFlareAt = -1

  if (kind === 'supply' && !flare.tutorial && state.standing.unlocked && standingOn(state, flare.want) && supplyItem(state, flare.want)) {
    const sent = sendSupply(state, party, flare, false, recap, true)
    if (sent.ok) return
  }

  party.flare = flare
  speaker.voice = bark
  recap.flareSpawned = true
  say(state, recap, `${speaker.shortName} sent a flare from ${floorDef(party.floor).name}. ${flare.reason}`, 'flare')
}

function sendSupply(
  state: GameState,
  party: Party,
  flare: Flare,
  fast: boolean,
  recap: Recap | null,
  standing: boolean,
): ActionResult {
  const item = supplyItem(state, flare.want)
  if (!item) return { ok: false, error: 'Nothing in the stockroom matches that flare.' }
  if (fast && state.gold < RUN.runnerCost) return { ok: false, error: `A runner costs ${RUN.runnerCost} gold.` }
  if (!takeItem(state, item, 1)) return { ok: false, error: 'The stockroom came up short.' }
  if (fast && !spendGold(state, RUN.runnerCost)) {
    takeItem(state, item, -1)
    return { ok: false, error: 'Not enough gold.' }
  }
  if (fast && state.stock[item] < 0) state.stock[item] = 0
  party.courier = {
    arrivesAt: state.timeMs + courierMs(state, fast),
    leftAt: state.timeMs,
    fast,
    kind: flare.want,
    item,
  }
  party.flare = null
  state.stats.supplyRuns += 1
  markAnswered(state, standing)
  const how = standing ? 'A standing order sent a cart' : fast ? 'A runner left' : 'A cart left'
  say(state, recap, `${how} for ${party.name} with ${goodsWord(item)}.`, 'flare', { offlineToo: standing })
  syncOnboard(state)
  state.rev++
  return { ok: true }
}

export function copeFlare(state: GameState, party: Party, recap: Recap): void {
  const flare = party.flare
  if (!flare) return
  const speaker = findHero(state, flare.heroId)
  const bark = speaker ? pick(state, BARKS[speaker.archetype].cope) : 'They made do.'
  if (speaker) speaker.voice = bark
  party.flare = null
  state.stats.flaresCoped += 1
  markShield(state, party, flare)
  const name = speaker?.shortName ?? party.name

  if (flare.kind === 'extraction' && recap.offline && !party.bold) {
    const text = `${name} came up while you were away, rather than press the dark. ${bark}`
    pushCoped(recap, text)
    say(state, recap, text, 'flare', { offlineToo: true })
    beginReturn(state, party, 'You were away, so they turned back.')
    return
  }

  party.cope = Math.min(0.45, party.cope + (flare.kind === 'supply' ? MOD.copeStep : MOD.copeStep * 0.65))
  const text = `${name} coped. ${bark} The purse from this floor will be lighter.`
  pushCoped(recap, text)
  say(state, recap, text, 'flare', { offlineToo: true })
  state.rev++
}

export function answerFlare(state: GameState, partyId: string, choice: FlareChoice, recap?: Recap): ActionResult {
  const party = state.parties.find((p) => p.id === partyId)
  if (!party?.flare) return { ok: false, error: 'That flare has already gone out.' }
  const flare = party.flare
  const heroes = livingParty(state, party)
  if (choice.kind === 'cope') {
    copeFlare(state, party, recap ?? emptyRecap(false, 0))
    return { ok: true }
  }
  if (choice.kind === 'supply') {
    if (flare.kind !== 'supply') return { ok: false, error: 'They did not ask for supplies.' }
    return sendSupply(state, party, flare, choice.fast, recap ?? null, false)
  }
  if (choice.kind === 'rescue' || choice.kind === 'retreat' || choice.kind === 'push') {
    if (flare.kind !== 'extraction') return { ok: false, error: 'They are not asking to come up.' }
    return resolveExtraction(state, party, flare, choice.kind, heroes)
  }
  if (flare.kind !== 'support') return { ok: false, error: 'They did not ask for support.' }
  return resolveSupport(state, party, flare, choice.kind, heroes)
}

function resolveExtraction(
  state: GameState,
  party: Party,
  flare: Flare,
  kind: 'retreat' | 'rescue' | 'push',
  heroes: Hero[],
): ActionResult {
  const cost = kind === 'rescue' ? rescueCost(state, party) : 0
  if (kind === 'rescue' && state.gold < cost) return { ok: false, error: `A rescue costs ${cost} gold.` }

  if (kind === 'rescue') spendGold(state, cost)
  markShield(state, party, flare)
  party.flare = null
  state.stats.flaresAnswered += 1
  state.today.flares += 1
  state.stats.extractions += 1
  state.guild.xp += 5
  state.flags.flareAnswered = true
  state.standing.unlocked = true

  if (kind === 'rescue') {
    for (const hero of heroes) hero.hp = Math.min(hero.heart, hero.hp + Math.round(hero.heart * 0.3))
    say(state, null, `${party.name} is coming up with a rescue. It cost ${cost} gold.`, 'flare')
    beginReturn(state, party, 'A rescue brought them up.')
  } else if (kind === 'retreat') {
    shrinkLoot(party, 0.35)
    if (party.gold < 3 && party.loot.length === 0) party.gold = 3
    for (const hero of heroes) hero.record.retreats += 1
    say(state, null, `${who(heroes)} retreated on your order and left most of the haul.`, 'flare')
    beginReturn(state, party, 'You ordered the retreat.')
  } else {
    party.mods.injury += MOD.pushInjury
    party.mods.loot += MOD.pushLoot
    const note = flare.shield
      ? 'The first extraction cannot take anyone for good.'
      : 'They are staying, and it can still go badly.'
    say(state, null, `${who(heroes)} pushed on. ${note}`, 'flare')
  }
  syncOnboard(state)
  state.rev++
  return { ok: true }
}

function resolveSupport(
  state: GameState,
  party: Party,
  flare: Flare,
  kind: 'merc' | 'healer' | 'scout',
  heroes: Hero[],
): ActionResult {
  if (kind === 'merc' && state.gold < RUN.mercCost) return { ok: false, error: `A mercenary costs ${RUN.mercCost} gold.` }
  if (kind === 'healer' && qty(state, 'tonic') < 1) return { ok: false, error: 'No tonic to send.' }
  if (kind === 'healer' && state.gold < RUN.healerGold) return { ok: false, error: `The healer’s fee is ${RUN.healerGold} gold.` }
  if (kind === 'scout' && state.gold < RUN.scoutCost) return { ok: false, error: `A report costs ${RUN.scoutCost} gold.` }

  if (kind === 'merc') {
    spendGold(state, RUN.mercCost)
    party.mods.power += MOD.mercPower
    say(state, null, `A hired arm joined ${party.name} for this floor.`, 'flare')
  } else if (kind === 'healer') {
    spendGold(state, RUN.healerGold)
    takeItem(state, 'tonic', 1)
    for (const hero of heroes) hero.hp = Math.min(hero.heart, hero.hp + Math.round(hero.heart * MOD.potionHeal))
    say(state, null, `A healer reached ${party.name}.`, 'flare')
  } else {
    spendGold(state, RUN.scoutCost)
    party.mods.loot += MOD.scoutLoot
    party.mods.injury -= 0.1
    say(state, null, `A scouting report reached ${party.name} before the next landing.`, 'flare')
  }
  party.flare = null
  markShield(state, party, flare)
  markAnswered(state, false)
  syncOnboard(state)
  state.rev++
  return { ok: true }
}
