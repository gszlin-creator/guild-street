import type { ClassId } from './classes'
import type { ArchetypeId } from './personalities'
import type { SpeciesId } from './species'
import type { WeatherId } from './weather'

/**
 * Traits are data. A quirk or injury is a list of effects on named channels,
 * with optional conditions. The sim reads channels through `src/sim/traits.ts`
 * and never checks a trait id by name. See docs/HERO-STORIES.md.
 */
export type Channel =
  /** Multiplies this hero's power (self) or the party's (party). */
  | 'power'
  /** Flat strike or guard on the hero. */
  | 'strike'
  | 'guard'
  /** Multiplies strike that comes from kit. */
  | 'kitStrike'
  /** Flat grit. Grit lowers the chance of a lasting hurt and sets a morale floor. */
  | 'grit'
  | 'threat'
  | 'loot'
  /** Chance of a kit drop on a cleared floor. */
  | 'kitDrop'
  /** Chance (added) of one extra pile from the floor's drop table. */
  | 'extraPile'
  | 'floorTime'
  | 'returnTime'
  | 'courierTime'
  /** Damage taken. Scope 'others' protects partymates, not the holder. */
  | 'injuryTaken'
  | 'lastingChance'
  /** Added to the hero's retreat tolerance. Higher stays longer. */
  | 'tolerance'
  | 'moraleLoss'
  /** Morale added to the party when they get home. */
  | 'homeMorale'
  /** Above zero, this hero takes the floor's first bruise instead of the frailest. */
  | 'bruiseFirst'

export interface Condition {
  floorMin?: number
  floorMax?: number
  floors?: number[]
  night?: boolean
  weather?: WeatherId[]
  /** The hurt hero's hp share is below this. Only for injuryTaken. */
  victimHpBelow?: number
}

export interface Effect {
  channel: Channel
  /** Multiplier, 1.08 is +8%. */
  mul?: number
  /** Flat amount, for flat channels. */
  add?: number
  /** self: the holder. party: the whole party, once however many hold it. others: partymates, not the holder. */
  scope: 'self' | 'party' | 'others'
  when?: Condition
}

export type Rarity = 'common' | 'uncommon' | 'rare'

/** hero.record counters an earn rule can ask for. */
export type RecordKey = 'clears' | 'retreats' | 'firstDoor' | 'shallow' | 'traps' | 'hungry' | 'kit' | 'kings'

/**
 * Checked each time the hero clears a floor. archetype, species and classId
 * are alternatives: matching any one of the lists that are given is enough.
 */
export interface EarnRule {
  need?: Partial<Record<RecordKey, number>>
  archetype?: ArchetypeId[]
  species?: SpeciesId[]
  classId?: ClassId[]
  /** Only on these floors. */
  floors?: number[]
  boss?: boolean
  p: number
}

export type QuirkId =
  | 'ratwise'
  | 'packrat'
  | 'lockear'
  | 'kinguard'
  | 'brightkettle'
  | 'shinyeye'
  | 'crownbitter'
  | 'doorfirst'

export interface QuirkDef {
  id: QuirkId
  name: string
  text: string
  rarity: Rarity
  effects: Effect[]
  earn: EarnRule
}

const SHALLOW = [1, 2, 3, 4]
const TRAP_FLOORS = [3, 7, 8]
const DEEP = { floorMin: 5 }

export const QUIRKS: Record<QuirkId, QuirkDef> = {
  ratwise: {
    id: 'ratwise',
    name: 'Rat-wise',
    text: 'Reads vermin the way others read weather. A little more loot on the first four floors.',
    rarity: 'common',
    effects: [{ channel: 'loot', mul: 1.12, scope: 'party', when: { floors: SHALLOW } }],
    earn: { need: { shallow: 20 }, floors: [1, 2], p: 0.08 },
  },
  packrat: {
    id: 'packrat',
    name: 'Pack-rat',
    text: 'Pockets an extra trinket, and sometimes the trap it sat on.',
    rarity: 'common',
    effects: [{ channel: 'extraPile', add: 0.15, scope: 'party' }],
    earn: { need: { clears: 10 }, archetype: ['greedy'], species: ['corvi'], p: 0.25 },
  },
  lockear: {
    id: 'lockear',
    name: 'Lock-ear',
    text: 'Hears mechanisms in the walls. Fewer nasty surprises where the traps are, and a slower step there.',
    rarity: 'uncommon',
    effects: [
      { channel: 'threat', mul: 0.88, scope: 'party', when: { floors: TRAP_FLOORS } },
      { channel: 'floorTime', mul: 1.05, scope: 'party', when: { floors: TRAP_FLOORS } },
    ],
    earn: { need: { traps: 4 }, archetype: ['tinkerer'], classId: ['scout'], p: 0.3 },
  },
  kinguard: {
    id: 'kinguard',
    name: 'Kin-guard',
    text: 'Steps in front of a hurt friend without making a speech about it.',
    rarity: 'uncommon',
    effects: [{ channel: 'injuryTaken', mul: 0.75, scope: 'others', when: { victimHpBelow: 0.5 } }],
    earn: { need: { clears: 6 }, archetype: ['loyal'], classId: ['warden'], p: 0.15 },
  },
  brightkettle: {
    id: 'brightkettle',
    name: 'Bright kettle',
    text: 'Keeps the party talking. Morale sags more slowly, and the walk home is warmer.',
    rarity: 'common',
    effects: [
      { channel: 'moraleLoss', mul: 0.75, scope: 'party' },
      { channel: 'homeMorale', add: 3, scope: 'party' },
    ],
    earn: { need: { hungry: 3 }, archetype: ['sunny'], species: ['burrowkin'], p: 0.35 },
  },
  shinyeye: {
    id: 'shinyeye',
    name: 'Shiny-eye',
    text: 'Notices glints, so more kit turns up. Sometimes wanders toward them.',
    rarity: 'uncommon',
    effects: [
      { channel: 'kitDrop', mul: 1.5, scope: 'party' },
      { channel: 'floorTime', mul: 1.03, scope: 'party' },
    ],
    earn: { need: { kit: 2 }, archetype: ['greedy'], species: ['corvi'], p: 0.3 },
  },
  crownbitter: {
    id: 'crownbitter',
    name: 'Crown-bitter',
    text: 'Has seen the thing in the crown. Fights harder below it, and calls the turn sooner there.',
    rarity: 'rare',
    effects: [
      { channel: 'power', mul: 1.12, scope: 'self', when: DEEP },
      { channel: 'tolerance', add: -0.03, scope: 'self', when: DEEP },
    ],
    earn: { boss: true, p: 0.05 },
  },
  doorfirst: {
    id: 'doorfirst',
    name: 'Door-first',
    text: 'Is through the doorway before the plan is finished. Takes the first knock, and the party moves faster.',
    rarity: 'common',
    effects: [
      { channel: 'bruiseFirst', add: 1, scope: 'self' },
      { channel: 'floorTime', mul: 0.96, scope: 'party' },
    ],
    earn: { need: { firstDoor: 12 }, p: 0.12 },
  },
}

export const QUIRK_IDS = Object.keys(QUIRKS) as QuirkId[]

export type InjuryId = 'limp' | 'cough' | 'grip' | 'ear'

export interface InjuryDef {
  id: InjuryId
  name: string
  text: string
  effects: Effect[]
}

/** Every lasting hurt also costs a point of grit, so the next hurt comes easier. */
const HURT_GRIT: Effect = { channel: 'grit', add: -1, scope: 'self' }

export const INJURIES: Record<InjuryId, InjuryDef> = {
  limp: {
    id: 'limp',
    name: 'Limping',
    text: 'The wet stairs took a knee. The march home takes longer.',
    effects: [HURT_GRIT, { channel: 'returnTime', mul: 1.3, scope: 'party' }, { channel: 'floorTime', mul: 1.04, scope: 'party' }],
  },
  cough: {
    id: 'cough',
    name: 'Damp cough',
    text: 'The lungs remember the cellars. Spirits sink faster, and wet days are worse.',
    effects: [
      HURT_GRIT,
      { channel: 'moraleLoss', mul: 1.4, scope: 'self' },
      { channel: 'power', mul: 0.95, scope: 'self', when: { weather: ['rain', 'fog'] } },
    ],
  },
  grip: {
    id: 'grip',
    name: 'Shaky grip',
    text: 'A bite through the glove. The blade sits a little wrong.',
    effects: [HURT_GRIT, { channel: 'kitStrike', mul: 0.8, scope: 'self' }, { channel: 'strike', add: -1, scope: 'self' }],
  },
  ear: {
    id: 'ear',
    name: 'Torn ear',
    text: 'It healed crooked. They hear rats early, and bells late.',
    effects: [
      HURT_GRIT,
      { channel: 'strike', add: -1, scope: 'self' },
      { channel: 'threat', mul: 0.96, scope: 'party', when: { floors: [1, 2] } },
      { channel: 'courierTime', mul: 1.15, scope: 'party' },
    ],
  },
}

export const INJURY_IDS = Object.keys(INJURIES) as InjuryId[]
