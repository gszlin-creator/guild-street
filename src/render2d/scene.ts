import type { BuildingId } from '../data/buildings'
import type { WeatherId } from '../data/weather'
import { PLOTS } from '../render/buildings'
import type { ItemId } from '../data/items'
import type { GameState } from '../sim/types'
import type { Art } from './assets'
import type { Grade } from './grade'
import { poseGoblin, type GoblinMode, type PartName } from './goblin'
import type { Batch, Light } from './gl'
import type { Spot } from './people'
import { forSaleSign } from './props'

export interface Walker {
  x: number
  dir: number
  phase: number
  tint: number
  lane: number
}

export interface Ember {
  x: number
  y: number
  life: number
}

export interface Actor {
  spot: Spot
  phase: number
  weapon: ItemId | null
  armour: ItemId | null
  tint: [number, number, number]
}

interface Sun {
  ambient: [number, number, number]
  dir: [number, number, number]
  color: [number, number, number]
}

const WHITE = solid('#ffffff')
const STAKE = forSaleSign()
const SKY = document.createElement('canvas')
SKY.width = 4
SKY.height = 64

const TINTS: [number, number, number][] = [
  [0.85, 0.72, 0.55],
  [0.62, 0.74, 0.9],
  [0.7, 0.86, 0.62],
  [0.9, 0.82, 0.7],
]

export function paintFrame(
  batch: Batch,
  art: Art,
  grade: Grade,
  hour: number,
  state: GameState,
  actors: Actor[],
  walkers: Walker[],
  embers: Ember[],
  gear: { knife: HTMLCanvasElement; shield: HTMLCanvasElement; helmet: HTMLCanvasElement; shadow: HTMLCanvasElement },
  props: { lamp: HTMLCanvasElement; barrel: HTMLCanvasElement; crate: HTMLCanvasElement; sign: HTMLCanvasElement },
  view: { width: number; height: number; cam: number; pixels: number; now: number; full: boolean },
): void {
  const { width, height, cam, pixels, now } = view
  const phone = height > width * 1.05
  const baseline = Math.round(phone ? height * 0.46 : height * 0.7)
  const zoom = phone ? 2 : 1
  const sun = sunFor(hour)
  const lights = collectLights(art, state, grade, cam, pixels, width, baseline, zoom, now)
  batch.begin(hexRgb(grade.top))
  paintSky(batch, grade, width, height, sun)
  paintCity(batch, art, cam, pixels, width, baseline, zoom)
  paintSilhouettes(batch, cam, pixels, width, baseline, zoom, sun)
  for (const plot of PLOTS) paintBuilding(batch, art, state, plot.id, plot.x, plot.w, cam, pixels, width, baseline, zoom, sun, lights)
  paintGround(batch, art, cam, pixels, width, height, baseline, sun, lights)
  for (const actor of actors) {
    if (actor.spot.hidden) continue
    const x = place(actor.spot.x, cam, 1, pixels, width)
    const lane = 0
    paintShadow(batch, gear.shadow, x, baseline - lane, 28 * zoom)
    paintGoblin(batch, art, gear, x, baseline, actor.phase * 0.012, modeFor(actor), actor.spot.faceRight, 1, actor.tint, actor.weapon, actor.armour, sun, lights)
  }
  for (const walker of walkers) {
    const x = place(walker.x, cam, 1, pixels, width)
    const depth = walker.lane === 0 ? 1 : 0.86
    const y = baseline - (walker.lane === 0 ? 0 : 14)
    paintShadow(batch, gear.shadow, x, y, 22 * depth)
    paintGoblin(batch, art, gear, x, y, walker.phase * 0.008, 'walk', walker.dir > 0, depth, TINTS[walker.tint] ?? [1, 1, 1], null, null, sun, lights)
  }
  paintProps(batch, props, cam, pixels, width, baseline, sun)
  paintGlows(batch, art, lights, grade)
  paintEmbers(batch, embers, cam, pixels, width, baseline)
  paintWeather(batch, state.weather, view.now, width, height)
  if (grade.fogAlpha > 0.02) {
    batch.draw({
      albedo: WHITE,
      x: 0,
      y: baseline - 30,
      w: width,
      h: height - baseline + 30,
      mode: 4,
      alpha: grade.fogAlpha,
      tint: hexRgb(grade.horizon),
    }, sun)
  }
  batch.present(view.full)
}

function paintSky(batch: Batch, grade: Grade, width: number, height: number, sun: Sun): void {
  const ctx = SKY.getContext('2d')
  if (ctx) {
    const fade = ctx.createLinearGradient(0, 0, 0, SKY.height)
    fade.addColorStop(0, grade.top)
    fade.addColorStop(1, grade.horizon)
    ctx.fillStyle = fade
    ctx.fillRect(0, 0, SKY.width, SKY.height)
  }
  batch.draw({ albedo: SKY, x: 0, y: 0, w: width, h: height, mode: 4, fresh: true }, sun)
}

function paintCity(batch: Batch, art: Art, cam: number, pixels: number, width: number, baseline: number, zoom: number): void {
  const cityH = Math.round(28 * zoom)
  const cityW = Math.round(cityH * (art.city.width / Math.max(1, art.city.height)) * 1.6)
  const y = Math.round(baseline - 96 * zoom - cityH * 0.25)
  const shift = -cam * pixels * 0.16
  let x = Math.round(shift % cityW)
  if (x > 0) x -= cityW
  const sun = sunFor(12)
  for (let draw = x; draw < width + cityW; draw += cityW) {
    batch.draw({ albedo: art.city, x: draw, y, w: cityW, h: cityH, mode: 2, alpha: 0.72 }, sun)
  }
}

function paintSilhouettes(batch: Batch, cam: number, pixels: number, width: number, baseline: number, zoom: number, sun: Sun): void {
  const yBase = baseline - Math.round(108 * zoom)
  for (let i = 0; i < 18; i++) {
    const world = i * 2.4 - 4
    const x = place(world, cam, 0.42, pixels, width)
    const w = 18 + (i % 4) * 8
    const h = 16 + (i % 5) * 7
    if (x > width + 20 || x + w < -20) continue
    batch.draw({
      albedo: WHITE,
      x: Math.round(x),
      y: yBase - h,
      w,
      h,
      mode: 1,
      tint: [0.1, 0.13, 0.18],
      alpha: 0.85,
    }, sun)
  }
}

function paintBuilding(
  batch: Batch,
  art: Art,
  state: GameState,
  id: BuildingId,
  plotX: number,
  plotW: number,
  cam: number,
  pixels: number,
  width: number,
  baseline: number,
  zoom: number,
  sun: Sun,
  lights: Light[],
): void {
  const sprite = art.buildings[id]
  const built = state.buildings[id]
  const mid = place(plotX + plotW * 0.5, cam, 0.9, pixels, width)
  if (!sprite) {
    if (built.level <= 0 && built.upgradingTo <= 0) {
      batch.draw({ albedo: STAKE, x: Math.round(mid - STAKE.width / 2), y: baseline - STAKE.height, w: STAKE.width, h: STAKE.height, mode: 4 }, sun)
    }
    return
  }
  const w = Math.round(sprite.width * zoom)
  const h = Math.round(sprite.height * zoom)
  const x = Math.round(mid - w / 2)
  const y = baseline - h
  const near = nearest(lights, mid, y + h * 0.5)
  batch.draw({
    albedo: sprite,
    normal: art.normals[id] ?? null,
    x,
    y,
    w,
    h,
    mode: 0,
    lights: near,
  }, sun)
}

function paintGround(
  batch: Batch,
  art: Art,
  cam: number,
  pixels: number,
  width: number,
  height: number,
  baseline: number,
  sun: Sun,
  lights: Light[],
): void {
  const rows = 9
  let y = baseline - 6
  const span = art.ground.width
  let left = -((cam * pixels) % span)
  if (left > 0) left -= span
  for (let row = 0; row < rows && y < height; row++) {
    const h = Math.round(8 + row * 8)
    const rowLights = nearest(lights, width / 2, y + h / 2)
    for (let x = left; x < width; x += span) {
      batch.draw({
        albedo: art.ground,
        x: Math.round(x),
        y,
        w: span,
        h,
        mode: 3,
        lights: rowLights,
      }, sun)
    }
    y += h
  }
}

function paintGoblin(
  batch: Batch,
  art: Art,
  gear: { knife: HTMLCanvasElement; shield: HTMLCanvasElement; helmet: HTMLCanvasElement },
  pelvisX: number,
  baseline: number,
  phase: number,
  mode: GoblinMode,
  faceRight: boolean,
  scale: number,
  tint: [number, number, number],
  weapon: ItemId | null,
  armour: ItemId | null,
  sun: Sun,
  lights: Light[],
): void {
  const knife = weapon === 'knife' || weapon === 'chipped' || weapon === 'blade' || weapon === 'crownblade'
  const shield = armour === 'mail' || armour === 'leathers'
  const helmet = armour === 'mail'
  const near = nearest(lights, pelvisX, baseline - 20)
  for (const bone of poseGoblin(phase, mode, faceRight)) {
    if (bone.part === 'knife' && !knife) continue
    if (bone.part === 'shield' && !shield) continue
    if (bone.part === 'helmet' && !helmet) continue
    const image = partImage(art, gear, bone.part)
    const normal = art.partNormals[bone.part] ?? null
    if (!image) continue
    const w = Math.round(image.width * scale)
    const h = Math.round(image.height * scale)
    const x = Math.round(pelvisX + bone.x * scale - bone.pivotX * w)
    const y = Math.round(baseline + bone.y * scale - bone.pivotY * h)
    batch.draw({
      albedo: image,
      normal,
      x,
      y,
      w,
      h,
      rot: bone.rot,
      pivotX: bone.pivotX,
      pivotY: bone.pivotY,
      flip: !faceRight,
      tint: bone.part === 'knife' || bone.part === 'shield' || bone.part === 'helmet' ? [1, 1, 1] : tint,
      lights: near,
    }, sun)
  }
}

function paintShadow(batch: Batch, shadow: HTMLCanvasElement, x: number, baseline: number, w: number): void {
  batch.draw({
    albedo: shadow,
    x: Math.round(x - w / 2),
    y: baseline - 3,
    w,
    h: Math.round(w * 0.28),
    mode: 4,
    alpha: 0.45,
  }, sunFor(12))
}

function paintProps(
  batch: Batch,
  props: { lamp: HTMLCanvasElement; barrel: HTMLCanvasElement; crate: HTMLCanvasElement; sign: HTMLCanvasElement },
  cam: number,
  pixels: number,
  width: number,
  baseline: number,
  sun: Sun,
): void {
  const items: { image: HTMLCanvasElement; world: number }[] = [
    { image: props.lamp, world: 1.2 },
    { image: props.barrel, world: 4.4 },
    { image: props.crate, world: 4.9 },
    { image: props.sign, world: 7.2 },
    { image: props.lamp, world: 11.5 },
    { image: props.barrel, world: 15.2 },
  ]
  for (const item of items) {
    const x = place(item.world, cam, 1.2, pixels, width)
    const h = item.image.height + 6
    batch.draw({
      albedo: item.image,
      x: Math.round(x),
      y: baseline - h,
      w: item.image.width + 2,
      h,
      mode: 1,
      tint: [0.45, 0.4, 0.36],
      alpha: 0.92,
    }, sun)
  }
}

function paintGlows(batch: Batch, art: Art, lights: Light[], grade: Grade): void {
  for (const light of lights) {
    const glow = light.b > light.r ? art.glows.green : light.r > 0.8 && light.g < 0.55 ? art.glows.fire : art.glows.warm
    const size = Math.max(12, Math.min(26, light.radius * 0.28))
    batch.draw({
      albedo: glow,
      x: light.x - size / 2,
      y: light.y - size / 2,
      w: size,
      h: size,
      mode: 4,
      alpha: 0.22 + grade.glow * 0.28,
      additive: true,
    }, sunFor(12))
  }
}

function paintEmbers(batch: Batch, embers: Ember[], cam: number, pixels: number, width: number, baseline: number): void {
  for (const ember of embers) {
    const x = place(ember.x, cam, 1, pixels, width)
    batch.draw({
      albedo: WHITE,
      x: Math.round(x),
      y: Math.round(baseline - ember.y),
      w: 2,
      h: 2,
      mode: 4,
      tint: [1, 0.62, 0.28],
      additive: true,
    }, sunFor(12))
  }
}

function paintWeather(batch: Batch, weather: WeatherId, now: number, width: number, height: number): void {
  if (weather !== 'rain' && weather !== 'storm' && weather !== 'snow') return
  const step = Math.floor(now / 16)
  const count = weather === 'storm' ? 26 : 16
  for (let i = 0; i < count; i++) {
    const x = (i * 53 + step * (weather === 'snow' ? 1 : 7)) % width
    const y = (i * 97 + step * (weather === 'snow' ? 2 : 11)) % height
    batch.draw({
      albedo: WHITE,
      x,
      y,
      w: weather === 'snow' ? 2 : 1,
      h: weather === 'snow' ? 2 : 5,
      mode: 4,
      alpha: 0.35,
      tint: weather === 'snow' ? [0.94, 0.96, 1] : [0.75, 0.82, 0.9],
    }, sunFor(12))
  }
}

function collectLights(
  art: Art,
  state: GameState,
  grade: Grade,
  cam: number,
  pixels: number,
  width: number,
  baseline: number,
  zoom: number,
  now: number,
): Light[] {
  const lights: Light[] = []
  const flicker = 0.78 + 0.22 * Math.sin(now / 70)
  for (const plot of PLOTS) {
    const info = art.manifest.buildings[plot.id]
    const sprite = art.buildings[plot.id]
    if (!info || !sprite) continue
    if (state.buildings[plot.id].level <= 0 && plot.id !== 'guild' && plot.id !== 'tavern' && plot.id !== 'forge' && plot.id !== 'market' && plot.id !== 'gate') continue
    const w = sprite.width * zoom
    const h = sprite.height * zoom
    const left = place(plot.x + plot.w * 0.5, cam, 0.9, pixels, width) - w / 2
    const top = baseline - h
    for (const glow of info.glows) {
      if (plot.id === 'guild' && glow.kind === 'green') continue
      const hot = glow.kind === 'fire' && plot.id === 'forge' ? flicker : 1
      const color = glow.kind === 'green' ? [0.35, 1, 0.5] : glow.kind === 'fire' ? [1, 0.45, 0.12] : [1, 0.72, 0.35]
      lights.push({
        x: left + glow.u * w,
        y: top + glow.v * h,
        z: 22,
        r: color[0] * hot * (0.45 + grade.glow * 0.7),
        g: color[1] * hot * (0.45 + grade.glow * 0.7),
        b: color[2] * hot * (0.45 + grade.glow * 0.7),
        radius: Math.min(72, glow.r * zoom * 1.5),
      })
    }
  }
  return lights.sort((a, b) => b.radius - a.radius).slice(0, 10)
}

function nearest(lights: Light[], x: number, y: number): Light[] {
  return [...lights].sort((a, b) => (a.x - x) ** 2 + (a.y - y) ** 2 - ((b.x - x) ** 2 + (b.y - y) ** 2)).slice(0, 4)
}

function place(worldX: number, cam: number, parallax: number, pixels: number, width: number): number {
  return width / 2 + (worldX - cam * parallax) * pixels
}

function modeFor(actor: Actor): GoblinMode {
  if (actor.spot.moving && actor.spot.y < -0.2) return 'attack'
  if (actor.spot.moving) return 'walk'
  return 'idle'
}

function partImage(
  art: Art,
  gear: { knife: HTMLCanvasElement; shield: HTMLCanvasElement; helmet: HTMLCanvasElement },
  part: PartName,
): HTMLImageElement | HTMLCanvasElement | null {
  if (part === 'knife') return gear.knife
  if (part === 'shield') return gear.shield
  if (part === 'helmet') return gear.helmet
  return art.parts[part] ?? null
}

function sunFor(hour: number): Sun {
  const night = hour < 5.6 || hour >= 18.4
  const dusk = hour >= 16.5 && hour < 20
  const dawn = hour >= 5.6 && hour < 8
  if (night) return { ambient: [0.28, 0.3, 0.4], dir: [-0.25, 0.72, 0.55], color: [0.35, 0.42, 0.62] }
  if (dusk || dawn) return { ambient: [0.72, 0.58, 0.5], dir: [0.6, 0.45, 0.5], color: [1.05, 0.62, 0.32] }
  return { ambient: [0.82, 0.8, 0.74], dir: [0.3, 0.82, 0.4], color: [1.05, 0.98, 0.86] }
}

function hexRgb(hex: string): [number, number, number] {
  const value = Number.parseInt(hex.slice(1), 16)
  return [((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255]
}

function solid(fill: string): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = 4
  canvas.height = 4
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = fill
    ctx.fillRect(0, 0, 4, 4)
  }
  return canvas
}
