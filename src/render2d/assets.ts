import type { BuildingId } from '../data/buildings'

export type GlowKind = 'warm' | 'fire' | 'green'

export interface GlowPoint {
  u: number
  v: number
  kind: GlowKind
  r: number
}

export interface SpriteInfo {
  file: string
  w: number
  h: number
  glows: GlowPoint[]
}

export interface PartInfo {
  file: string
  w: number
  h: number
  pivot: number[]
}

export interface SpriteManifest {
  texel: number
  palette: number
  buildings: Partial<Record<BuildingId, SpriteInfo>>
  goblin: { h: number; w: number; frames: string[] }
  parts: Record<string, PartInfo>
  city: { file: string; w: number; h: number }
  ground: { file: string; w: number; h: number }
}

export interface Art {
  manifest: SpriteManifest
  buildings: Partial<Record<BuildingId, HTMLImageElement>>
  normals: Partial<Record<BuildingId, HTMLImageElement>>
  parts: Record<string, HTMLImageElement>
  partNormals: Record<string, HTMLImageElement>
  city: HTMLCanvasElement
  ground: HTMLImageElement
  glows: Record<GlowKind, HTMLCanvasElement>
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error(`sprite ${url}`))
    image.src = url
  })
}

/** One soft copy of the skyline, repeated so the parallax strip has no gap. */
function blurCity(image: HTMLImageElement): HTMLCanvasElement {
  const sharp = document.createElement('canvas')
  sharp.width = image.width * 3
  sharp.height = image.height
  const src = sharp.getContext('2d')
  if (!src) return sharp
  src.imageSmoothingEnabled = false
  for (let i = 0; i < 3; i++) src.drawImage(image, i * image.width, 0)
  const tiny = document.createElement('canvas')
  tiny.width = Math.max(2, Math.round(sharp.width / 4))
  tiny.height = Math.max(2, Math.round(sharp.height / 4))
  const down = tiny.getContext('2d')
  const soft = document.createElement('canvas')
  soft.width = sharp.width
  soft.height = sharp.height
  const up = soft.getContext('2d')
  if (!down || !up) return sharp
  down.imageSmoothingEnabled = true
  up.imageSmoothingEnabled = true
  down.drawImage(sharp, 0, 0, tiny.width, tiny.height)
  up.drawImage(tiny, 0, 0, soft.width, soft.height)
  down.drawImage(soft, 0, 0, tiny.width, tiny.height)
  up.drawImage(tiny, 0, 0, soft.width, soft.height)
  return soft
}

function glowSprite(rgb: [number, number, number]): HTMLCanvasElement {
  const size = 48
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas
  const mid = size / 2
  const paint = ctx.createRadialGradient(mid, mid, 0, mid, mid, mid)
  paint.addColorStop(0, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.95)`)
  paint.addColorStop(0.35, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.35)`)
  paint.addColorStop(1, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0)`)
  ctx.fillStyle = paint
  ctx.fillRect(0, 0, size, size)
  return canvas
}

export async function loadArt(base: string): Promise<Art> {
  const root = `${base}sprites/`
  const response = await fetch(`${root}manifest.json`)
  const manifest = (await response.json()) as SpriteManifest
  const buildingIds = Object.keys(manifest.buildings) as BuildingId[]
  const buildingImages = await Promise.all(buildingIds.map(async (id) => {
    const info = manifest.buildings[id]
    if (!info) return [id, null, null] as const
    const image = await loadImage(`${root}${info.file}`)
    const normal = await loadImage(`${root}${info.file.replace('.png', '.n.png')}`)
    return [id, image, normal] as const
  }))
  const partNames = Object.keys(manifest.parts ?? {})
  const partImages = await Promise.all(partNames.map(async (name) => {
    const info = manifest.parts[name]
    if (!info) return [name, null, null] as const
    const image = await loadImage(`${root}${info.file}`)
    const normal = await loadImage(`${root}${info.file.replace('.png', '.n.png')}`)
    return [name, image, normal] as const
  }))
  const cityImage = await loadImage(`${root}${manifest.city.file}`)
  const ground = await loadImage(`${root}${manifest.ground.file}`)
  const buildings: Art['buildings'] = {}
  const normals: Art['normals'] = {}
  for (const [id, image, normal] of buildingImages) {
    if (image) buildings[id] = image
    if (normal) normals[id] = normal
  }
  const parts: Art['parts'] = {}
  const partNormals: Art['partNormals'] = {}
  for (const [name, image, normal] of partImages) {
    if (image) parts[name] = image
    if (normal) partNormals[name] = normal
  }
  return {
    manifest,
    buildings,
    normals,
    parts,
    partNormals,
    city: blurCity(cityImage),
    ground,
    glows: {
      warm: glowSprite([255, 186, 92]),
      fire: glowSprite([255, 120, 40]),
      green: glowSprite([90, 230, 120]),
    },
  }
}
