import type { BuildingId } from '../data/buildings'
import type { ItemId } from '../data/items'
import type { SpeciesId } from '../data/species'
import type { Hero } from '../sim/types'
import { cropVox, parseVox, voxObject, type VoxMeta, type VoxModel } from './vox'
import { Group } from 'three'

/** Written by scripts/models/build_town.py. A missing level falls back to the procedural model. */
export const BUILDING_VOX: Partial<Record<BuildingId, Partial<Record<number, string>>>> = {
  guild: levels('guild', 3),
  tavern: levels('tavern', 3),
  alchemist: levels('alchemist', 3),
  forge: levels('forge', 3),
  market: levels('market', 3),
  shrine: levels('shrine', 2),
  gate: levels('gate', 1),
}

function levels(id: BuildingId, top: number): Record<number, string> {
  const out: Record<number, string> = {}
  for (let level = 1; level <= top; level++) out[level] = `buildings/${id}-${level}.vox`
  return out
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
  tidecutter: [{ file: 'gear/knife.vox', socket: 'handR' }],
  cap: [{ file: 'gear/helmet.vox', socket: 'head' }],
  kettle: [{ file: 'gear/helmet.vox', socket: 'head' }],
  visor: [{ file: 'gear/helmet.vox', socket: 'head' }],
  crest: [{ file: 'gear/helmet.vox', socket: 'head' }],
  tidehelm: [{ file: 'gear/helmet.vox', socket: 'head' }],
  lid: [{ file: 'gear/shield.vox', socket: 'handL' }],
  buckler: [{ file: 'gear/shield.vox', socket: 'handL' }],
  kite: [{ file: 'gear/shield.vox', socket: 'handL' }],
  crownshield: [{ file: 'gear/shield.vox', socket: 'handL' }],
  tideward: [{ file: 'gear/shield.vox', socket: 'handL' }],
}

interface Loaded {
  model: VoxModel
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

export interface Rig {
  /** Everything that does not move on its own. */
  base: Group
  /** One pivot per moving part, already placed at its joint. Children hang from it. */
  joints: Record<string, Group>
  meta: VoxMeta
  size: [number, number, number]
}

/**
 * A hero cut into its parts. Each part keeps the model's coordinates inside a
 * pivot group, so rotating the pivot swings the part about its joint.
 */
export function instantiateRig(file: string): Rig | null {
  const hit = ready.get(file)
  if (hit === undefined) {
    requestModel(file)
    return null
  }
  if (hit === null) return null
  const parts = hit.meta.parts ?? {}
  const boxes = Object.values(parts).map((part) => part.box)
  const base = new Group()
  base.add(voxObject(cropVox(hit.model, null, boxes), 1))
  const joints: Record<string, Group> = {}
  for (const [name, part] of Object.entries(parts)) {
    const joint = new Group()
    const [px, py, pz] = part.pivot
    joint.position.set(px, pz, py)
    const piece = voxObject(cropVox(hit.model, part.box), 1)
    piece.position.set(-px, -pz, -py)
    joint.add(piece)
    base.add(joint)
    joints[name] = joint
  }
  return { base, joints, meta: hit.meta, size: hit.size }
}

export function gearFor(hero: Pick<Hero, 'weapon' | 'armour'> & Partial<Pick<Hero, 'helm' | 'offhand'>>): GearPiece[] {
  const pieces: GearPiece[] = []
  for (const id of [hero.weapon, hero.armour, hero.helm ?? null, hero.offhand ?? null]) {
    const found = id ? ITEM_GEAR[id] : undefined
    if (found) pieces.push(...found)
  }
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
      model,
      meta,
      size: model.size,
      object: () => voxObject(model, 1),
    }
  } catch {
    return null
  }
}
