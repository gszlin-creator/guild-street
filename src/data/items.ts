export type ItemId =
  | 'ore'
  | 'leather'
  | 'slime'
  | 'hinge'
  | 'mushroom'
  | 'meal'
  | 'tonic'
  | 'oil'
  | 'chipped'
  | 'knife'
  | 'leathers'
  | 'blade'
  | 'mail'
  | 'crownblade'
  | 'crown'

export type ItemKind = 'material' | 'loot' | 'food' | 'potion' | 'weapon' | 'armour' | 'relic' | 'supply'

export interface ItemDef {
  id: ItemId
  name: string
  blurb: string
  kind: ItemKind
  /** Base coins the market pays. Relics are not for sale. */
  sell: number
  /** Coins to buy one. 0 means the market does not stock it. */
  buy: number
  strike: number
  guard: number
}

export const ITEMS: Record<ItemId, ItemDef> = {
  ore: { id: 'ore', name: 'Cellar ore', blurb: 'Cold iron still wet from the stacks.', kind: 'material', sell: 3, buy: 0, strike: 0, guard: 0 },
  leather: { id: 'leather', name: 'Rat leather', blurb: 'The tanner pretends not to know the source.', kind: 'loot', sell: 5, buy: 0, strike: 0, guard: 0 },
  slime: { id: 'slime', name: 'Slime jelly', blurb: 'It wobbles, and it stains a bench green.', kind: 'loot', sell: 4, buy: 0, strike: 0, guard: 0 },
  hinge: { id: 'hinge', name: 'Old hinge', blurb: 'From a door that opened onto a street nobody mapped.', kind: 'loot', sell: 6, buy: 0, strike: 0, guard: 0 },
  mushroom: { id: 'mushroom', name: 'Damp mushroom', blurb: 'Edible, if the tavern is honest about it.', kind: 'food', sell: 3, buy: 0, strike: 0, guard: 0 },
  meal: { id: 'meal', name: 'Barley meal', blurb: 'Thick, warm, and the reason people come in from the rain.', kind: 'food', sell: 2, buy: 4, strike: 0, guard: 0 },
  tonic: { id: 'tonic', name: 'Bitter tonic', blurb: 'A marsh recipe. It works, and it tastes like it.', kind: 'potion', sell: 3, buy: 6, strike: 0, guard: 0 },
  oil: { id: 'oil', name: 'Lamp oil', blurb: 'The difference between a stair and a guess.', kind: 'supply', sell: 2, buy: 3, strike: 0, guard: 0 },
  chipped: { id: 'chipped', name: 'Chipped knife', blurb: 'The only blade that stayed when the old guild left.', kind: 'weapon', sell: 0, buy: 0, strike: 2, guard: 0 },
  knife: { id: 'knife', name: 'Iron knife', blurb: 'Plain work from the new forge.', kind: 'weapon', sell: 14, buy: 0, strike: 4, guard: 0 },
  leathers: { id: 'leathers', name: 'Patched leathers', blurb: 'Rat leather, double-stitched and still a bit proud.', kind: 'armour', sell: 12, buy: 0, strike: 0, guard: 3 },
  blade: { id: 'blade', name: 'Stout blade', blurb: 'Heavy enough that a hothead will love it.', kind: 'weapon', sell: 26, buy: 0, strike: 7, guard: 0 },
  mail: { id: 'mail', name: 'Cellar mail', blurb: 'Rings that remember being a hinge.', kind: 'armour', sell: 24, buy: 0, strike: 0, guard: 6 },
  crownblade: { id: 'crownblade', name: 'Crown-bit blade', blurb: 'A notch in the steel from something that wore a crown.', kind: 'weapon', sell: 40, buy: 0, strike: 10, guard: 0 },
  crown: { id: 'crown', name: 'Rusted crown', blurb: 'Stamped with a street that is not on any map of Kesh.', kind: 'relic', sell: 0, buy: 0, strike: 0, guard: 0 },
}

export const ITEM_IDS = Object.keys(ITEMS) as ItemId[]

export interface Recipe {
  id: string
  item: ItemId
  forge: number
  cost: Partial<Record<ItemId, number>>
}

export const RECIPES: Recipe[] = [
  { id: 'knife', item: 'knife', forge: 1, cost: { ore: 2 } },
  { id: 'leathers', item: 'leathers', forge: 1, cost: { leather: 2, ore: 1 } },
  { id: 'blade', item: 'blade', forge: 2, cost: { ore: 4, hinge: 1 } },
  { id: 'mail', item: 'mail', forge: 2, cost: { leather: 3, ore: 2 } },
  { id: 'crownblade', item: 'crownblade', forge: 3, cost: { ore: 4, hinge: 2, slime: 1 } },
]

export function emptyStock(): Record<ItemId, number> {
  const stock = {} as Record<ItemId, number>
  for (const id of ITEM_IDS) stock[id] = 0
  return stock
}
