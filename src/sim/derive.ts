import { MOD, RUN, TIME, guildXpNeed } from '../data/balance'
import { BUILDINGS, SYNERGIES, type BuildingId } from '../data/buildings'
import { GUILD_TITLES } from '../data/classes'
import { DUNGEON } from '../data/dungeon'
import { ITEMS, RECIPES, type ItemId, type Recipe } from '../data/items'
import { ARCHETYPES } from '../data/personalities'
import { INJURIES } from '../data/traits'
import { WEATHER_INFO, WEATHER_WEIGHTS, type WeatherId } from '../data/weather'
import { qty } from './economy'
import { findHero } from './heroes'
import { nextRand, type RngState } from './rng'
import { dayIndex, isNight, seasonOf } from './time'
import type { GameState, GoalView, Hero, Party } from './types'
import { living } from './types'

export function rollWeather(rng: RngState, season: ReturnType<typeof seasonOf>): WeatherId {
  const weights = WEATHER_WEIGHTS[season]
  const entries = Object.entries(weights) as [WeatherId, number][]
  const total = entries.reduce((sum, [, w]) => sum + w, 0)
  let roll = nextRand(rng) * total
  for (const [id, w] of entries) {
    roll -= w
    if (roll <= 0 && w > 0) return id
  }
  return 'clear'
}

export function courierWeather(weather: WeatherId): number {
  if (weather === 'rain') return MOD.rainCourier
  if (weather === 'snow') return MOD.snowCourier
  if (weather === 'storm') return MOD.stormCourier
  if (weather === 'fog') return MOD.fogCourier
  if (weather === 'cloudy') return MOD.cloudyCourier
  return 1
}

export function incomeWeather(weather: WeatherId): number {
  if (weather === 'rain') return MOD.rainIncome
  if (weather === 'snow') return MOD.snowIncome
  if (weather === 'storm') return MOD.stormIncome
  return 1
}

export function threatWeather(weather: WeatherId): number {
  if (weather === 'fog') return MOD.fogThreat
  if (weather === 'storm') return MOD.stormThreat
  if (weather === 'rain') return MOD.rainThreat
  return 1
}

export function hearthLit(state: GameState): boolean {
  return state.buildings.guild.level >= 1 && state.buildings.tavern.level >= 1
}

export function tradeHeat(state: GameState): boolean {
  return state.buildings.forge.level >= 1 && state.buildings.market.level >= 1
}

export function activeSynergies(state: GameState): { name: string; detail: string }[] {
  return SYNERGIES.filter((s) => {
    if (s.a === 'guild') return hearthLit(state)
    if (s.a === 'forge') return tradeHeat(state)
    return state.buildings[s.a].level >= 1 && state.buildings[s.b].level >= 1
  }).map((s) => ({ name: s.name, detail: s.detail }))
}

export function sellPrice(state: GameState, id: ItemId): number {
  const item = ITEMS[id]
  if (!item.sell) return 0
  let price = item.sell
  const market = state.buildings.market.level
  price *= 1 + MOD.marketLevelSell * Math.max(0, market - 1)
  if (seasonOf(state.timeMs) === 'summer') price *= MOD.summerSell
  if (tradeHeat(state)) price *= MOD.forgeMarketSell
  if (state.marketNudgeDay === dayIndex(state.timeMs)) price *= MOD.nudgeSell
  price *= 1 + state.legacy.gold
  return Math.max(1, Math.round(price))
}

export function buyPrice(state: GameState, id: ItemId): number {
  const item = ITEMS[id]
  if (!item.buy) return 0
  let price = item.buy
  if (id === 'meal' && seasonOf(state.timeMs) === 'autumn') price *= MOD.autumnMealCost
  return Math.max(1, Math.round(price))
}

export function recipeCost(state: GameState, recipe: Recipe): Partial<Record<ItemId, number>> {
  const cost: Partial<Record<ItemId, number>> = { ...recipe.cost }
  if (state.stats.crafts >= MOD.masteryEvery && cost.ore) {
    cost.ore = Math.max(1, cost.ore - MOD.craftMasteryOre)
  }
  return cost
}

export function canCraft(state: GameState, recipe: Recipe): boolean {
  if (state.buildings.forge.level < recipe.forge) return false
  const cost = recipeCost(state, recipe)
  for (const [id, n] of Object.entries(cost)) {
    if (qty(state, id as ItemId) < (n ?? 0)) return false
  }
  return true
}

export function partyHeroes(state: GameState, party: Party): Hero[] {
  return party.heroIds.map((id) => findHero(state, id)).filter((h): h is Hero => Boolean(h && h.status !== 'retired'))
}

export function livingParty(state: GameState, party: Party): Hero[] {
  return partyHeroes(state, party).filter((h) => h.status !== 'dead')
}

function hasArch(heroes: Hero[], id: Hero['archetype']): boolean {
  return heroes.some((h) => h.archetype === id)
}

function hasQuirk(heroes: Hero[], id: Hero['quirks'][number]): boolean {
  return heroes.some((h) => h.quirks.includes(id))
}

export function heroPower(hero: Hero): number {
  const arch = ARCHETYPES[hero.archetype]
  let strike = hero.strike
  let guard = hero.guard
  if (hero.weapon) strike += ITEMS[hero.weapon].strike
  if (hero.armour) guard += ITEMS[hero.armour].guard
  for (const id of hero.injuries) {
    strike += INJURIES[id].strike
    guard += Math.min(0, INJURIES[id].grit)
  }
  const morale = 0.84 + (hero.morale / 100) * 0.26
  return Math.max(1, (strike * 1.15 + guard * 0.8 + hero.level * 1.3) * morale * (0.92 + arch.loot * 0.08))
}

export function partyPower(state: GameState, party: Party): number {
  const heroes = livingParty(state, party)
  if (!heroes.length) return 0
  let power = heroes.reduce((sum, h) => sum + heroPower(h), 0)
  power += party.mods.power
  if (hasArch(heroes, 'glory') && party.floor >= 5) power *= MOD.gloryBoss
  if (hasArch(heroes, 'sunny')) power *= 1.04
  if (party.supplies.food <= 0) power *= MOD.noFoodPower
  return power
}

export function floorThreat(state: GameState, party: Party, floorN: number): number {
  const floor = DUNGEON.floors[floorN - 1]
  let threat = floor.threat
  if (isNight(state.timeMs)) threat *= MOD.nightThreat
  threat *= threatWeather(state.weather)
  if (seasonOf(state.timeMs) === 'winter') threat *= MOD.winterThreat
  const heroes = livingParty(state, party)
  if (hasArch(heroes, 'tinkerer') || hasQuirk(heroes, 'lockear')) threat *= MOD.tinkererThreat
  return threat
}

export function floorDuration(state: GameState, party: Party): number {
  const floor = DUNGEON.floors[Math.min(5, party.floor) - 1]
  let ms = floor.boss ? RUN.bossFloorMs : RUN.floorMs
  const heroes = livingParty(state, party)
  const speed = heroes.length
    ? heroes.reduce((sum, h) => sum + ARCHETYPES[h.archetype].speed, 0) / heroes.length
    : 1
  ms /= Math.max(0.45, speed)
  if (state.weather === 'snow') ms *= MOD.snowDelve
  if (heroes.some((h) => h.injuries.includes('limp'))) ms *= MOD.limpSpeed
  if (hasQuirk(heroes, 'lockear')) ms *= MOD.lockearSpeed
  return ms
}

export function tolerate(heroes: Hero[]): number {
  if (!heroes.length) return 0.5
  let sum = 0
  for (const hero of heroes) {
    let t = ARCHETYPES[hero.archetype].retreat
    if (hero.archetype === 'loyal' && heroes.some((other) => other.id !== hero.id && other.hp < other.heart * 0.55)) {
      t += 0.18
    }
    sum += t
  }
  return sum / heroes.length
}

export function deathAllowed(state: GameState, party: Party, offline: boolean): boolean {
  if (state.safeMode || party.shield > 0) return false
  if (offline && !party.bold) return false
  return true
}

export function lastingAllowed(state: GameState, party: Party): boolean {
  return !state.safeMode && party.shield <= 0
}

export function restDuration(state: GameState, fed: boolean): number {
  const level = Math.max(1, state.buildings.tavern.level)
  let ms = RUN.restMs / (0.7 + level * 0.3)
  if (hearthLit(state)) ms *= MOD.hearthRest
  ms *= Math.max(0.7, 1 - state.legacy.rest)
  if (!fed) ms *= 1.65
  return ms
}

export function foodInterval(state: GameState): number {
  const level = Math.max(1, state.buildings.tavern.level)
  let ms = RUN.foodEveryMs / level
  if (seasonOf(state.timeMs) === 'autumn') ms /= MOD.autumnFood
  return ms
}

export function foodCap(state: GameState): number {
  return RUN.foodCapBase + Math.max(0, state.buildings.tavern.level - 1) * 4
}

export function tavernPerMs(state: GameState): number {
  const level = Math.max(1, state.buildings.tavern.level)
  let perDay = RUN.tavernGoldPerDay * (0.65 + level * 0.4)
  if (isNight(state.timeMs)) perDay *= MOD.nightIncome
  perDay *= incomeWeather(state.weather)
  if (seasonOf(state.timeMs) === 'winter') perDay *= MOD.winterIncome
  perDay *= 1 + state.legacy.gold
  return perDay / TIME.dayMs
}

export function recruitGap(state: GameState): number {
  let ms = RUN.recruitMs
  if (seasonOf(state.timeMs) === 'spring') ms *= MOD.springRecruitTime
  return ms
}

export function recruitCost(state: GameState): number {
  let cost = RUN.recruitCost
  if (seasonOf(state.timeMs) === 'spring') cost *= MOD.springRecruit
  return Math.round(cost)
}

export function hasSwift(state: GameState): boolean {
  return state.guild.level >= 2 && state.stats.supplyRuns >= 3
}

export function hasRope(state: GameState): boolean {
  return state.guild.level >= 3 && state.stats.extractions >= 2
}

export function courierMs(state: GameState, fast: boolean): number {
  let ms = fast ? RUN.courierFastMs : RUN.courierSlowMs
  ms *= courierWeather(state.weather)
  if (fast && hasSwift(state)) ms *= MOD.swiftCourier
  return ms
}

export function rescueCost(state: GameState, party: Party): number {
  let cost = RUN.rescueCost
  const heroes = livingParty(state, party)
  if (heroes.some((h) => h.species === 'burrowkin')) cost *= MOD.burrowRescue
  if (hasRope(state)) cost *= MOD.ropeRescue
  if (state.guild.level >= 3) cost *= MOD.guildRescue
  return Math.max(4, Math.round(cost))
}

export function partyCap(state: GameState): number {
  return state.buildings.guild.level >= 2 ? 2 : RUN.partyCapBase
}

export function guildTitle(state: GameState): string {
  return GUILD_TITLES[state.guild.level] ?? 'Caretaker'
}

export function guildNeed(state: GameState): number {
  return guildXpNeed(state.guild.level)
}

export interface UpgradeQuote {
  next: number
  gold: number
  materials: Partial<Record<ItemId, number>>
  locked: boolean
  note: string
  affordable: boolean
}

export function upgradeQuote(state: GameState, id: BuildingId): UpgradeQuote | null {
  const def = BUILDINGS[id]
  const building = state.buildings[id]
  if (building.upgradingTo) return null
  if (building.level >= def.maxLevel) return null
  const next = building.level + 1
  const materials = (def.materials[next] ?? {}) as Partial<Record<ItemId, number>>
  const gold = def.gold[next] ?? 0
  let affordable = state.gold >= gold
  for (const [item, n] of Object.entries(materials)) {
    if (qty(state, item as ItemId) < (n ?? 0)) affordable = false
  }
  return {
    next,
    gold,
    materials,
    locked: Boolean(def.locked),
    note: def.lockNote ?? '',
    affordable: affordable && !def.locked,
  }
}

export function goalStrip(state: GameState): { today: GoalView; season: GoalView; dungeon: GoalView } {
  const out = state.parties.length > 0 || state.today.runs > 0
  let today: GoalView
  if (!out) {
    today = { kicker: 'Today', label: 'Send a party into the Cellars', progress: 0, target: 1 }
  } else if (state.buildings.forge.level < 1 && !state.buildings.forge.upgradingTo) {
    today = { kicker: 'Today', label: 'Light the forge', progress: 0, target: 1 }
  } else if (state.today.flares < 1) {
    today = { kicker: 'Today', label: 'Answer a flare', progress: 0, target: 1 }
  } else if (state.today.gold < 30) {
    today = { kicker: 'Today', label: 'Earn 30 gold', progress: Math.min(30, state.today.gold), target: 30 }
  } else {
    today = { kicker: 'Today', label: 'The lantern can rest', progress: 1, target: 1 }
  }

  const seasonKind = state.season.index % 3
  let season: GoalView
  if (seasonKind === 0) {
    season = { kicker: 'Season', label: 'Hire a hero', progress: Math.min(1, state.season.hired), target: 1 }
  } else if (seasonKind === 1) {
    season = { kicker: 'Season', label: 'Raise a building', progress: Math.min(1, state.season.raised), target: 1 }
  } else {
    season = { kicker: 'Season', label: 'Clear 6 cellar floors', progress: Math.min(6, state.season.floors), target: 6 }
  }

  let dungeon: GoalView
  if (state.stats.deepest < 3) {
    dungeon = { kicker: 'Cellars', label: 'Reach floor 3', progress: state.stats.deepest, target: 3 }
  } else if (!state.stats.king) {
    dungeon = { kicker: 'Cellars', label: 'Defeat the Cellar King', progress: 0, target: 1 }
  } else {
    dungeon = { kicker: 'Cellars', label: 'The crown is in the hall', progress: state.loreCrown ? 1 : 0, target: 1 }
  }
  return { today, season, dungeon }
}

export function recipesFor(state: GameState): Recipe[] {
  return RECIPES.filter((r) => r.forge <= Math.max(1, state.buildings.forge.level) || true)
}

export function weatherBlurb(weather: WeatherId): string {
  return WEATHER_INFO[weather].note
}

export function homeHeroes(state: GameState): Hero[] {
  return state.heroes.filter((h) => h.status === 'home')
}

export function activeHeroes(state: GameState): Hero[] {
  return state.heroes.filter(living)
}
