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

export interface SpriteManifest {
  texel: number
  palette: number
  buildings: Partial<Record<BuildingId, SpriteInfo>>
  goblin: { h: number; w: number; frames: string[] }
  city: { file: string; w: number; h: number }
  ground: { file: string; w: number; h: number }
}

export interface Art {
  manifest: SpriteManifest
  buildings: Partial<Record<BuildingId, HTMLImageElement>>
  frames: HTMLImageElement[]
  framesLeft: HTMLCanvasElement[]
  city: HTMLCanvasElement
  ground: HTMLImageElement
  glows: Record<GlowKind, HTMLCanvasElement>
  /** Four townsfolk, each with the goblin walk frames, facing right. */
  towns: HTMLCanvasElement[][]
  townsLeft: HTMLCanvasElement[][]
}

const TINTS = ['#d2b48a', '#8eadd4', '#9dcc86', '#d4c4aa']

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error(`sprite ${url}`))
    image.src = url
  })
}

function flip(source: CanvasImageSource, width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas
  ctx.imageSmoothingEnabled = false
  ctx.translate(width, 0)
  ctx.scale(-1, 1)
  ctx.drawImage(source, 0, 0)
  return canvas
}

function tint(source: CanvasImageSource, width: number, height: number, color: string): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas
  ctx.imageSmoothingEnabled = false
  ctx.drawImage(source, 0, 0)
  ctx.globalCompositeOperation = 'source-atop'
  ctx.globalAlpha = 0.42
  ctx.fillStyle = color
  ctx.fillRect(0, 0, width, height)
  return canvas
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
    if (!info) return [id, null] as const
    return [id, await loadImage(`${root}${info.file}`)] as const
  }))
  const frames = await Promise.all(manifest.goblin.frames.map((file) => loadImage(`${root}${file}`)))
  const cityImage = await loadImage(`${root}${manifest.city.file}`)
  const ground = await loadImage(`${root}${manifest.ground.file}`)
  const width = frames[0]?.width ?? manifest.goblin.w
  const height = frames[0]?.height ?? manifest.goblin.h
  const framesLeft = frames.map((frame) => flip(frame, width, height))
  const towns = TINTS.map((color) => frames.map((frame) => tint(frame, width, height, color)))
  const townsLeft = towns.map((set) => set.map((frame) => flip(frame, width, height)))
  const buildings: Art['buildings'] = {}
  for (const [id, image] of buildingImages) {
    if (image) buildings[id] = image
  }
  return {
    manifest,
    buildings,
    frames,
    framesLeft,
    city: blurCity(cityImage),
    ground,
    glows: {
      warm: glowSprite([255, 186, 92]),
      fire: glowSprite([255, 120, 40]),
      green: glowSprite([90, 230, 120]),
    },
    towns,
    townsLeft,
  }
}
