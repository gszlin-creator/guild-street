import type { BuildingId } from '../data/buildings'
import type { ItemId } from '../data/items'
import type { SpeciesId } from '../data/species'
import type { Hero } from '../sim/types'
import { parseVox, voxObject, type VoxMeta } from './vox'
import type { Group } from 'three'

export const BUILDING_VOX: Partial<Record<BuildingId, Partial<Record<number, string>>>> = {
  tavern: { 1: 'buildings/tavern-1.vox' },
}

export const HERO_VOX: Partial<Record<SpeciesId, string>> = {
  goblin: 'heroes/goblin.vox',
}

export interface GearPiece {
  file: string
  socket: 'handR' | 'handL' | 'head'
}

/** Which authored parts an item snaps on. Missing files fall back to the procedural piece. */
export const ITEM_GEAR: Partial<Record<ItemId, GearPiece[]>> = {
  chipped: [{ file: 'gear/knife.vox', socket: 'handR' }],
  knife: [{ file: 'gear/knife.vox', socket: 'handR' }],
  blade: [{ file: 'gear/knife.vox', socket: 'handR' }],
  crownblade: [{ file: 'gear/knife.vox', socket: 'handR' }],
  leathers: [{ file: 'gear/shield.vox', socket: 'handL' }],
  mail: [
    { file: 'gear/helmet.vox', socket: 'head' },
    { file: 'gear/shield.vox', socket: 'handL' },
  ],
}

interface Loaded {
  meta: VoxMeta
  size: [number, number, number]
  object: () => Group
}

const pending = new Map<string, Promise<Loaded | null>>()
const ready = new Map<string, Loaded | null>()
let epoch = 0

export function modelEpoch(): number {
  return epoch
}

export function modelState(file: string): 'idle' | 'loading' | 'missing' | 'ready' {
  if (!pending.has(file)) return 'idle'
  if (!ready.has(file)) return 'loading'
  return ready.get(file) ? 'ready' : 'missing'
}

export function requestModel(file: string): void {
  if (pending.has(file)) return
  const job = fetchModel(file)
  pending.set(file, job)
  void job.then((model) => {
    ready.set(file, model)
    epoch += 1
    window.dispatchEvent(new Event('guild-models'))
  })
}

/** A fresh mesh in voxel units, or null while the file is still loading or missing. */
export function instantiate(file: string): { group: Group; meta: VoxMeta; size: [number, number, number] } | null {
  const hit = ready.get(file)
  if (hit === undefined) {
    requestModel(file)
    return null
  }
  if (hit === null) return null
  return { group: hit.object(), meta: hit.meta, size: hit.size }
}

export function gearFor(hero: Pick<Hero, 'weapon' | 'armour'>): GearPiece[] {
  const pieces: GearPiece[] = []
  const weapon = hero.weapon ? ITEM_GEAR[hero.weapon] : undefined
  const armour = hero.armour ? ITEM_GEAR[hero.armour] : undefined
  if (weapon) pieces.push(...weapon)
  if (armour) pieces.push(...armour)
  return pieces
}

async function fetchModel(file: string): Promise<Loaded | null> {
  const base = import.meta.env.BASE_URL || './'
  const url = `${base}models/${file}`
  try {
    const res = await fetch(url)
    if (!res.ok) return null
    const buffer = await res.arrayBuffer()
    let meta: VoxMeta = {}
    try {
      const metaRes = await fetch(url.replace(/\.vox$/, '.json'))
      if (metaRes.ok) meta = (await metaRes.json()) as VoxMeta
    } catch {
      meta = {}
    }
    const model = parseVox(buffer, meta)
    return {
      meta,
      size: model.size,
      object: () => voxObject(model, 1),
    }
  } catch {
    return null
  }
}
