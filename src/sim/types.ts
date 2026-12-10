import type { BuildingId } from '../data/buildings'
import type { ClassId } from '../data/classes'
import type { ItemId } from '../data/items'
import type { ArchetypeId } from '../data/personalities'
import type { SpeciesId } from '../data/species'
import type { InjuryId, QuirkId } from '../data/traits'
import type { SeasonId, WeatherId } from '../data/weather'

export type Onboard = 'name' | 'meet' | 'send' | 'flare' | 'bell' | 'return' | 'forge' | 'done'

export type FlareKind = 'supply' | 'extraction' | 'support'
export type SupplyWant = 'food' | 'potion' | 'gear'

export interface Hero {
  id: string
  name: string
  shortName: string
  species: SpeciesId
  archetype: ArchetypeId
  classId: ClassId
  level: number
  xp: number
  strike: number
  guard: number
  heart: number
  hp: number
  grit: number
  morale: number
  quirks: QuirkId[]
  injuries: InjuryId[]
  history: string[]
  voice: string
  /** Ids of this hero's last few lines, so they do not repeat themselves. Words only. */
  recentLines?: number[]
  weapon: ItemId | null
  armour: ItemId | null
  helm: ItemId | null
  offhand: ItemId | null
  status: 'home' | 'away' | 'dead' | 'retired'
  restUntil: number
  record: HeroRecord
  seed: number
}

/** Counters that earn quirks and, later, story beats. */
export interface HeroRecord {
  clears: number
  retreats: number
  firstDoor: number
  /** Floor 1 and 2 clears. */
  shallow: number
  /** Floor 3, 7 and 8 clears: traps and old locks. */
  traps: number
  /** Floors cleared with no food left. */
  hungry: number
  /** Kit pieces found by their party. */
  kit: number
  /** Boss floors cleared. */
  kings: number
}

export type ChatterKind = 'flare' | 'cope' | 'retreat' | 'home' | 'quirk' | 'injury' | 'death' | 'boss' | 'clear' | 'mourn'

/** A line a hero said on this run, for the dungeon panel and other views. Newest last. */
export interface Chatter {
  id: number
  at: number
  heroId: string
  text: string
  kind: ChatterKind
}

export interface Flare {
  kind: FlareKind
  want: SupplyWant
  heroId: string
  bark: string
  reason: string
  expiresAt: number
  floor: number
  /** The first extraction cannot cause a lasting loss. */
  shield: boolean
  tutorial: boolean
  /** The stockroom item this supply flare is asking for, when one is named. */
  ask: string
}

export interface Courier {
  arrivesAt: number
  leftAt: number
  fast: boolean
  kind: SupplyWant
  item: ItemId
}

export interface Party {
  id: string
  name: string
  heroIds: string[]
  bold: boolean
  tutorial: boolean
  phase: 'marching' | 'delving' | 'returning'
  floor: number
  progress: number
  travelled: number
  supplies: { food: number; potions: number; gear: number }
  loot: { id: ItemId; qty: number }[]
  gold: number
  flare: Flare | null
  /** Progress (0 to 1) when the next flare should appear. Negative means none. */
  nextFlareAt: number
  planned: FlareKind | null
  hadFlare: boolean
  courier: Courier | null
  mods: { power: number; loot: number; injury: number }
  /** Loot kept is reduced by this much when a supply flare goes unanswered. */
  cope: number
  /** Floors remaining where death and lasting injury are refused. */
  shield: number
  why: string
  /** Shown in place of a flare after a choice, same words as the ledger. */
  notice: string | null
  bruises: { heroId: string; left: number; pct: number }[]
  /** Standing order: when everyone is home and rested, this party goes back down on its own. */
  repeat: boolean
  /** What the party has said on this run, newest last, capped. Words only; the sim never reads it. */
  chatter: Chatter[]
}

export type BountyClock = 'short' | 'daily' | 'season'
export type BountyKind = 'floors' | 'flares' | 'gold' | 'runs' | 'crafts'

/** A notice on the guild's bounty board. Progress is the stat now minus `base`. */
export interface Bounty {
  id: string
  clock: BountyClock
  kind: BountyKind
  target: number
  base: number
  gold: number
  /** Pieces of kit paid out, at `tier`. */
  kit: number
  tier: number
  expiresAt: number
  day: number
  claimed?: boolean
}

/** A party waiting at home to go back down on its own. */
export interface Order {
  heroIds: string[]
  bold: boolean
  name: string
}

export interface BuildingState {
  level: number
  upgradingTo: number
  upgradeDoneAt: number
}

export type LedgerTag = 'loot' | 'level' | 'flare' | 'harm' | 'moment' | 'street' | 'sleep'

export interface LedgerEntry {
  id: string
  at: number
  day: number
  text: string
  tag: LedgerTag
  count: number
}

export interface GameState {
  version: 1
  rng: number
  seq: number
  rev: number
  timeMs: number
  innName: string
  onboard: Onboard
  safeMode: boolean
  gold: number
  purse: number
  stock: Record<ItemId, number>
  buildings: Record<BuildingId, BuildingState>
  heroes: Hero[]
  recruits: Hero[]
  recruitAcc: number
  foodAcc: number
  parties: Party[]
  orders: Order[]
  bounties: Bounty[]
  ledger: LedgerEntry[]
  weather: WeatherId
  standing: { unlocked: boolean; food: boolean; potion: boolean; gear: boolean }
  marketNudgeDay: number
  /** Signed price change for the rest of the day. Positive helps, negative hurts. */
  marketMod: number
  marketFace: 'pleased' | 'put-off' | null
  rosterNames: Record<string, string>
  pendingLevels: string[]
  loreCrown: boolean
  guild: { xp: number; level: number; skills: string[] }
  legacy: { rest: number; gold: number; plaques: { name: string; note: string }[] }
  stats: {
    goldEarned: number
    floors: number
    runs: number
    deepest: number
    king: boolean
    flaresAnswered: number
    flaresCoped: number
    extractions: number
    supplyRuns: number
    hires: number
    crafts: number
    upgrades: number
  }
  today: { gold: number; tavern: number; flares: number; runs: number; day: number }
  season: { hired: number; raised: number; floors: number; index: number }
  flags: {
    flareAnswered: boolean
    bellDismissed: boolean
    firstExtractionDone: boolean
    forgeStarted: boolean
    returnedOnce: boolean
    notifyFlares: boolean
    /** Heroes coming home pick up better kit from the stockroom on their own. */
    autoKit: boolean
  }
}

export interface Recap {
  offline: boolean
  ms: number
  startedAt: number
  days: number
  gold: number
  copeTally: { supply: number; extraction: number; support: number }
  tavern: number
  items: Partial<Record<ItemId, number>>
  levels: string[]
  coped: string[]
  copedExtra: number
  injuries: string[]
  deaths: string[]
  moments: string[]
  homes: string[]
  sleeps: number
  flareSpawned: boolean
}

export interface GoalView {
  kicker: string
  label: string
  progress: number
  target: number
}

export function emptyRecap(offline: boolean, ms: number, startedAt = 0): Recap {
  return {
    offline,
    ms,
    startedAt,
    days: 0,
    gold: 0,
    copeTally: { supply: 0, extraction: 0, support: 0 },
    tavern: 0,
    items: {},
    levels: [],
    coped: [],
    copedExtra: 0,
    injuries: [],
    deaths: [],
    moments: [],
    homes: [],
    sleeps: 0,
    flareSpawned: false,
  }
}

export function living(hero: Hero): boolean {
  return hero.status === 'home' || hero.status === 'away'
}

export type { BuildingId, ClassId, ItemId, ArchetypeId, SpeciesId, InjuryId, QuirkId, SeasonId, WeatherId }
