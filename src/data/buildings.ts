export type BuildingId = 'guild' | 'tavern' | 'alchemist' | 'forge' | 'market' | 'shrine' | 'gate'

export interface BuildingDef {
  id: BuildingId
  name: string
  /** What this place is for, in one or two sentences. */
  blurb: string
  maxLevel: number
  /** Gold to reach this level. Index 0 is unused. Index 1 is the cost of level 1. */
  gold: number[]
  /** Extra materials to reach that level. */
  materials: Partial<Record<string, number>>[]
  locked?: boolean
  lockNote?: string
}

export const STREET_ORDER: BuildingId[] = ['guild', 'tavern', 'alchemist', 'forge', 'market', 'shrine', 'gate']

export const BUILDINGS: Record<BuildingId, BuildingDef> = {
  guild: {
    id: 'guild',
    name: 'Guild hall',
    blurb: 'A leaky hall, a lantern, and the book where the street keeps its names.',
    maxLevel: 3,
    gold: [0, 0, 45, 100],
    materials: [{}, {}, {}, { ore: 3 }],
  },
  tavern: {
    id: 'tavern',
    name: 'Tavern',
    blurb: 'Meals, a few stools, and the only reliable income when the Cellars are quiet.',
    maxLevel: 3,
    gold: [0, 0, 36, 80],
    materials: [{}, {}, {}, { mushroom: 2 }],
  },
  alchemist: {
    id: 'alchemist',
    name: 'Alchemist',
    blurb: 'A plot for a brewer from the marshes. The ground is still sour.',
    maxLevel: 3,
    gold: [0, 200, 260, 340],
    materials: [{}, { slime: 10 }, {}, {}],
    locked: true,
    lockNote: 'No brewer has come down from the marshes yet.',
  },
  forge: {
    id: 'forge',
    name: 'Forge',
    blurb: 'Turns cellar ore and salvaged leather into blades and coats.',
    maxLevel: 3,
    gold: [0, 26, 68, 110],
    materials: [{}, { ore: 1 }, { ore: 4 }, { ore: 4, hinge: 2 }],
  },
  market: {
    id: 'market',
    name: 'Market',
    blurb: 'Sells what the Cellars cough up. Prices can be nudged, never must be.',
    maxLevel: 3,
    gold: [0, 0, 40, 90],
    materials: [{}, {}, {}, {}],
  },
  shrine: {
    id: 'shrine',
    name: 'Old shrine',
    blurb: 'A locked plot where the stone still hums if you put a hand on it.',
    maxLevel: 2,
    gold: [0, 160, 220],
    materials: [{}, { hinge: 4 }, {}],
    locked: true,
    lockNote: 'The stone is still singing. Best not to answer yet.',
  },
  gate: {
    id: 'gate',
    name: 'Cellar gate',
    blurb: 'The stair down into the Drowned Cellars. Parties leave from here.',
    maxLevel: 1,
    gold: [0, 0],
    materials: [{}, {}],
  },
}

export interface SynergyDef {
  a: BuildingId
  b: BuildingId
  name: string
  detail: string
}

export const SYNERGIES: SynergyDef[] = [
  { a: 'guild', b: 'tavern', name: 'Shared hearth', detail: 'Heroes rest a little faster between these two doors.' },
  { a: 'forge', b: 'market', name: 'Trade heat', detail: 'The market pays a little more while the forge is lit.' },
]

export function plotNeighbours(id: BuildingId): BuildingId[] {
  const i = STREET_ORDER.indexOf(id)
  return [STREET_ORDER[i - 1], STREET_ORDER[i + 1]].filter((x): x is BuildingId => Boolean(x))
}
