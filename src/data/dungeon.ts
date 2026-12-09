import type { ItemId } from './items'

export interface LootDrop {
  id: ItemId
  qty: number
  /** 0 to 1 chance, before greedy and rat-wise modifiers. */
  p: number
}

export interface FloorDef {
  n: number
  name: string
  threat: number
  gold: [number, number]
  boss?: boolean
  drops: LootDrop[]
  /** Shown on the gate board. */
  note: string
}

export const DUNGEON = {
  id: 'cellars',
  name: 'The Drowned Cellars',
  blurb:
    'Flooded tunnels under the old warehouses. Giant rats, slimes, and smugglers’ traps. Something down there still wears a crown.',
  floors: [
    {
      n: 1,
      name: 'The Wet Stairs',
      threat: 9,
      gold: [8, 14],
      note: 'Rats, and steps that lie about being solid.',
      drops: [
        { id: 'leather', qty: 1, p: 0.9 },
        { id: 'ore', qty: 2, p: 0.75 },
        { id: 'mushroom', qty: 1, p: 0.45 },
      ],
    },
    {
      n: 2,
      name: 'Slime Vaults',
      threat: 13,
      gold: [8, 13],
      note: 'Old casks that are no longer casks.',
      drops: [
        { id: 'slime', qty: 1, p: 0.85 },
        { id: 'ore', qty: 1, p: 0.6 },
        { id: 'leather', qty: 1, p: 0.4 },
      ],
    },
    {
      n: 3,
      name: 'Smuggler Traps',
      threat: 17,
      gold: [10, 16],
      note: 'Wires at ankle height, and a hinge for every door.',
      drops: [
        { id: 'hinge', qty: 1, p: 0.6 },
        { id: 'ore', qty: 2, p: 0.5 },
        { id: 'slime', qty: 1, p: 0.35 },
      ],
    },
    {
      n: 4,
      name: 'The Drowned Stacks',
      threat: 22,
      gold: [12, 18],
      note: 'Crates from a city that is not on the map.',
      drops: [
        { id: 'hinge', qty: 1, p: 0.65 },
        { id: 'leather', qty: 2, p: 0.5 },
        { id: 'oil', qty: 1, p: 0.4 },
      ],
    },
    {
      n: 5,
      name: 'The Cellar King',
      threat: 30,
      gold: [22, 32],
      boss: true,
      note: 'A bloated rat-thing in a rusted crown.',
      drops: [
        { id: 'crown', qty: 1, p: 1 },
        { id: 'ore', qty: 3, p: 0.85 },
        { id: 'hinge', qty: 1, p: 0.5 },
      ],
    },
  ] satisfies FloorDef[],
}

export function floorDef(n: number): FloorDef {
  return DUNGEON.floors[Math.min(Math.max(n, 1), DUNGEON.floors.length) - 1]
}
