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
      threat: 13,
      gold: [2, 4],
      note: 'Rats, and steps that lie about being solid.',
      drops: [
        { id: 'leather', qty: 1, p: 0.45 },
        { id: 'ore', qty: 2, p: 0.375 },
        { id: 'mushroom', qty: 1, p: 0.225 },
      ],
    },
    {
      n: 2,
      name: 'Slime Vaults',
      threat: 20,
      gold: [2, 5],
      note: 'Old casks that are no longer casks.',
      drops: [
        { id: 'slime', qty: 1, p: 0.425 },
        { id: 'ore', qty: 1, p: 0.3 },
        { id: 'leather', qty: 1, p: 0.2 },
      ],
    },
    {
      n: 3,
      name: 'Smuggler Traps',
      threat: 26,
      gold: [3, 5],
      note: 'Wires at ankle height, and a hinge for every door.',
      drops: [
        { id: 'hinge', qty: 1, p: 0.3 },
        { id: 'ore', qty: 2, p: 0.25 },
        { id: 'slime', qty: 1, p: 0.175 },
      ],
    },
    {
      n: 4,
      name: 'The Drowned Stacks',
      threat: 32,
      gold: [4, 7],
      note: 'Crates from a city that is not on the map.',
      drops: [
        { id: 'hinge', qty: 1, p: 0.325 },
        { id: 'leather', qty: 2, p: 0.25 },
        { id: 'oil', qty: 1, p: 0.2 },
      ],
    },
    {
      n: 5,
      name: 'The Cellar King',
      threat: 70,
      gold: [8, 14],
      boss: true,
      note: 'A bloated rat-thing in a rusted crown.',
      drops: [
        { id: 'crown', qty: 1, p: 1 },
        { id: 'ore', qty: 3, p: 0.425 },
        { id: 'hinge', qty: 1, p: 0.25 },
      ],
    },
    {
      n: 6,
      name: 'The Understreet',
      threat: 120,
      gold: [6, 10],
      note: 'A road the crown remembers, under the king’s stair.',
      drops: [
        { id: 'ore', qty: 2, p: 0.35 },
        { id: 'hinge', qty: 1, p: 0.225 },
        { id: 'oil', qty: 1, p: 0.2 },
        { id: 'gloom', qty: 1, p: 0.275 },
      ],
    },
    {
      n: 7,
      name: 'The Broken Vault',
      threat: 170,
      gold: [8, 12],
      note: 'Doors that open onto streets Kesh built over.',
      drops: [
        { id: 'ore', qty: 2, p: 0.325 },
        { id: 'slime', qty: 1, p: 0.2 },
        { id: 'hinge', qty: 1, p: 0.25 },
        { id: 'gloom', qty: 1, p: 0.325 },
        { id: 'pearl', qty: 1, p: 0.05 },
      ],
    },
    {
      n: 8,
      name: 'The Old Gate',
      threat: 240,
      gold: [12, 18],
      note: 'The last arch before the city that fell.',
      drops: [
        { id: 'ore', qty: 3, p: 0.35 },
        { id: 'hinge', qty: 2, p: 0.225 },
        { id: 'gloom', qty: 2, p: 0.3 },
        { id: 'pearl', qty: 1, p: 0.075 },
      ],
    },
  ] satisfies FloorDef[],
}

export function floorDef(n: number): FloorDef {
  return DUNGEON.floors[Math.min(Math.max(n, 1), DUNGEON.floors.length) - 1]
}
