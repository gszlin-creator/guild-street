import type { BuildingId } from '../data/buildings'
import type { WeatherId } from '../data/weather'
import { PLOTS } from '../render/buildings'
import type { GameState } from '../sim/types'
import type { Art, GlowKind } from './assets'
import type { Grade } from './grade'
import type { Spot } from './people'
import { forSaleSign, placeholderHouse } from './props'

export interface Walker {
  x: number
  dir: number
  phase: number
  tint: number
}

export interface Ember {
  x: number
  y: number
  life: number
}

interface View {
  width: number
  height: number
  cam: number
  pixels: number
  now: number
  full: boolean
}

const house = placeholderHouse()
const stake = forSaleSign()

export function drawStreet(
  ctx: CanvasRenderingContext2D,
  art: Art | null,
  grade: Grade,
  state: GameState,
  heroes: { spot: Spot; phase: number }[],
  walkers: Walker[],
  embers: Ember[],
  view: View,
): void {
  const { width, height } = view
  ctx.imageSmoothingEnabled = false
  ctx.globalAlpha = 1
  ctx.globalCompositeOperation = 'source-over'
  const sky = ctx.createLinearGradient(0, 0, 0, height)
  sky.addColorStop(0, grade.top)
  sky.addColorStop(1, grade.horizon)
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, width, height)
  if (!art) return

  const groundH = art.ground.height
  // On a phone the menu card covers the bottom third, so the street sits above it.
  const baseline = height > width * 1.05 ? Math.round(height * 0.58) : height - Math.round(groundH * 0.55)
  const origin = width / 2 - view.cam * view.pixels

  drawCity(ctx, art, grade, view, baseline)
  drawHaze(ctx, grade, width, baseline)
  for (const plot of PLOTS) {
    drawPlot(ctx, art, state, plot.id, Math.round(origin + plot.x * view.pixels), Math.round(origin + (plot.x + plot.w) * view.pixels), baseline)
  }
  drawGround(ctx, art, view, origin, baseline)
  drawWalkers(ctx, art, walkers, origin, baseline, view.pixels)
  drawHeroes(ctx, art, heroes, origin, baseline, view.pixels)

  ctx.save()
  ctx.globalCompositeOperation = 'multiply'
  ctx.globalAlpha = grade.gradeAlpha
  ctx.fillStyle = grade.grade
  ctx.fillRect(0, 0, width, height)
  ctx.restore()

  ctx.save()
  ctx.globalAlpha = grade.fogAlpha
  ctx.fillStyle = grade.horizon
  ctx.fillRect(0, baseline - 36, width, height - (baseline - 36))
  ctx.restore()

  weather(ctx, state.weather, view)
  drawGlows(ctx, art, grade, view, origin, baseline)
  drawEmbers(ctx, embers, origin, baseline, view.pixels, grade.glow)
  if (view.full) tilt(ctx, width, height)
}

function drawCity(ctx: CanvasRenderingContext2D, art: Art, grade: Grade, view: View, baseline: number): void {
  const top = 72
  const bottom = Math.max(top + 40, baseline - 120)
  const height = bottom - top
  const shift = -view.cam * view.pixels * 0.16
  const width = art.city.width
  let x = Math.round(shift % width)
  if (x > 0) x -= width
  ctx.imageSmoothingEnabled = true
  ctx.drawImage(art.city, x, top, width, height)
  ctx.drawImage(art.city, x + width, top, width, height)
  ctx.imageSmoothingEnabled = false
  ctx.save()
  ctx.globalAlpha = grade.cityWash
  ctx.fillStyle = grade.top
  ctx.fillRect(0, top, view.width, height)
  ctx.restore()
}

function drawHaze(ctx: CanvasRenderingContext2D, grade: Grade, width: number, baseline: number): void {
  const haze = ctx.createLinearGradient(0, baseline - 120, 0, baseline)
  haze.addColorStop(0, 'rgba(0, 0, 0, 0)')
  haze.addColorStop(1, grade.horizon)
  ctx.save()
  ctx.globalAlpha = 0.28
  ctx.fillStyle = haze
  ctx.fillRect(0, baseline - 120, width, 120)
  ctx.restore()
}

function drawPlot(
  ctx: CanvasRenderingContext2D,
  art: Art,
  state: GameState,
  id: BuildingId,
  left: number,
  right: number,
  baseline: number,
): void {
  const built = state.buildings[id]
  const sprite = art.buildings[id]
  const mid = Math.round((left + right) / 2)
  if (sprite) {
    const x = mid - Math.round(sprite.width / 2)
    const y = baseline - sprite.height
    ctx.drawImage(sprite, x, y)
    if (built.upgradingTo > 0) scaffold(ctx, x, y, sprite.width, sprite.height)
    return
  }
  if (built.level <= 0 && built.upgradingTo <= 0) {
    ctx.drawImage(stake, mid - Math.round(stake.width / 2), baseline - stake.height)
    return
  }
  const x = mid - Math.round(house.width / 2)
  const y = baseline - house.height
  ctx.drawImage(house, x, y)
  if (built.upgradingTo > 0) scaffold(ctx, x, y, house.width, house.height)
}

function scaffold(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number): void {
  ctx.fillStyle = '#6a5038'
  ctx.fillRect(x + 2, y + 4, 2, height - 4)
  ctx.fillRect(x + width - 4, y + 4, 2, height - 4)
  ctx.fillRect(x + 2, y + Math.round(height * 0.45), width - 4, 2)
}

function drawGround(ctx: CanvasRenderingContext2D, art: Art, view: View, origin: number, baseline: number): void {
  const tileW = art.ground.width
  const tileH = art.ground.height
  let start = Math.round(origin % tileW)
  if (start > 0) start -= tileW
  const y = baseline - 8
  for (let x = start; x < view.width; x += tileW) ctx.drawImage(art.ground, x, y)
  const strip = 12
  for (let row = y + tileH; row < view.height; row += strip) {
    for (let x = start; x < view.width; x += tileW) {
      ctx.drawImage(art.ground, 0, tileH - strip, tileW, strip, x, row, tileW, strip)
    }
  }
}

function drawWalkers(ctx: CanvasRenderingContext2D, art: Art, walkers: Walker[], origin: number, baseline: number, pixels: number): void {
  for (const walker of walkers) {
    const row = (walker.dir > 0 ? art.towns : art.townsLeft)[walker.tint] ?? []
    const frame = row[1 + (Math.abs(Math.floor(walker.phase / 140)) % 3)] ?? row[0]
    if (!frame) continue
    const x = Math.round(origin + walker.x * pixels - frame.width / 2)
    ctx.drawImage(frame, x, baseline - frame.height)
  }
}

function drawHeroes(
  ctx: CanvasRenderingContext2D,
  art: Art,
  heroes: { spot: Spot; phase: number }[],
  origin: number,
  baseline: number,
  pixels: number,
): void {
  for (const hero of heroes) {
    if (hero.spot.hidden) continue
    const frames = hero.spot.faceRight ? art.frames : art.framesLeft
    const index = hero.spot.moving ? 1 + (Math.floor(hero.phase / 140) % 3) : 0
    const frame = frames[index] ?? frames[0]
    if (!frame) continue
    const sink = Math.round(-hero.spot.y * pixels)
    const x = Math.round(origin + hero.spot.x * pixels - frame.width / 2)
    const y = baseline - frame.height + sink
    ctx.save()
    if (sink > 8) ctx.globalAlpha = Math.max(0.15, 1 - sink / 48)
    ctx.drawImage(frame, x, y)
    ctx.restore()
  }
}

function drawGlows(
  ctx: CanvasRenderingContext2D,
  art: Art,
  grade: Grade,
  view: View,
  origin: number,
  baseline: number,
): void {
  const pulse = 0.85 + 0.15 * Math.sin(view.now / 280)
  ctx.save()
  ctx.globalCompositeOperation = 'lighter'
  for (const plot of PLOTS) {
    const info = art.manifest.buildings[plot.id]
    const sprite = art.buildings[plot.id]
    if (!info || !sprite) continue
    const mid = origin + (plot.x + plot.w / 2) * view.pixels
    const left = mid - sprite.width / 2
    const top = baseline - sprite.height
    for (const light of info.glows) {
      paintGlow(ctx, art, light.kind, left + light.u * sprite.width, top + light.v * sprite.height, light.r * pulse, grade.glow)
    }
  }
  ctx.restore()
}

function paintGlow(ctx: CanvasRenderingContext2D, art: Art, kind: GlowKind, x: number, y: number, radius: number, alpha: number): void {
  const sprite = art.glows[kind]
  const size = Math.max(8, radius * 2.4)
  ctx.globalAlpha = alpha
  ctx.drawImage(sprite, Math.round(x - size / 2), Math.round(y - size / 2), size, size)
}

function drawEmbers(
  ctx: CanvasRenderingContext2D,
  embers: Ember[],
  origin: number,
  baseline: number,
  pixels: number,
  alpha: number,
): void {
  ctx.save()
  ctx.globalCompositeOperation = 'lighter'
  ctx.globalAlpha = 0.85 * alpha
  ctx.fillStyle = '#ffb060'
  for (const ember of embers) {
    const x = Math.round(origin + ember.x * pixels)
    const y = Math.round(baseline - ember.y)
    ctx.fillRect(x, y, 2, 2)
  }
  ctx.restore()
}

function weather(ctx: CanvasRenderingContext2D, weatherId: WeatherId, view: View): void {
  if (weatherId !== 'rain' && weatherId !== 'storm' && weatherId !== 'snow') return
  const step = Math.floor(view.now / 16)
  ctx.save()
  ctx.globalAlpha = weatherId === 'storm' ? 0.45 : 0.3
  ctx.fillStyle = weatherId === 'snow' ? '#f4f7fb' : '#c5d4e4'
  const count = view.full ? 28 : 12
  for (let i = 0; i < count; i++) {
    const x = (i * 53 + step * (weatherId === 'snow' ? 1 : 7)) % view.width
    const y = (i * 97 + step * (weatherId === 'snow' ? 2 : 11)) % view.height
    if (weatherId === 'snow') ctx.fillRect(x, y, 2, 2)
    else ctx.fillRect(x, y, 1, 5)
  }
  ctx.restore()
}

function tilt(ctx: CanvasRenderingContext2D, width: number, height: number): void {
  const canvas = ctx.canvas
  blurBand(ctx, canvas, 0, Math.round(height * 0.16), width)
  const band = Math.round(height * 0.18)
  blurBand(ctx, canvas, height - band, band, width)
  ctx.imageSmoothingEnabled = false
}

const bandCanvas = document.createElement('canvas')

function blurBand(ctx: CanvasRenderingContext2D, source: HTMLCanvasElement, y: number, height: number, width: number): void {
  if (height < 4) return
  const tw = Math.max(2, width >> 1)
  const th = Math.max(2, height >> 1)
  if (bandCanvas.width !== tw) bandCanvas.width = tw
  if (bandCanvas.height !== th) bandCanvas.height = th
  const tiny = bandCanvas.getContext('2d')
  if (!tiny) return
  tiny.imageSmoothingEnabled = true
  tiny.drawImage(source, 0, y, width, height, 0, 0, tw, th)
  ctx.imageSmoothingEnabled = true
  ctx.drawImage(bandCanvas, 0, 0, tw, th, 0, y, width, height)
}
