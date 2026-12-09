import type { BuildingId } from '../data/buildings'
import { BUILDINGS } from '../data/buildings'
import type { SeasonId } from '../data/weather'
import { hearthLit, tradeHeat } from '../sim/derive'
import { hourOf, isNight, seasonOf } from '../sim/time'
import type { GameState } from '../sim/types'
import { WALKER_SPECIES, walker } from './actors'
import { buildingModel, scaffoldVoxels } from './models'
import { bake, type Baked, type Voxel } from './voxel'

export interface PlotLayout {
  id: BuildingId
  x: number
  w: number
}

export const PLOTS: PlotLayout[] = [
  { id: 'guild', x: 2, w: 18 },
  { id: 'tavern', x: 24, w: 18 },
  { id: 'alchemist', x: 46, w: 14 },
  { id: 'forge', x: 64, w: 14 },
  { id: 'market', x: 82, w: 16 },
  { id: 'shrine', x: 102, w: 14 },
  { id: 'gate', x: 120, w: 16 },
]

export const WORLD_VOXELS = 142

interface Smoke {
  worldX: number
  y: number
  life: number
  vy: number
  s: number
}

interface Walker {
  species: (typeof WALKER_SPECIES)[number]
  x: number
  speed: number
  frame: number
}

export class Street {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private camera = 0
  private velocity = 0
  private dragging = false
  private moved = false
  private lastX = 0
  private downX = 0
  private downY = 0
  private voxel = 6
  private dpr = 1
  private cache = new Map<string, Baked>()
  private smoke: Smoke[] = []
  private walkers: Walker[] = []
  private onSelect: (id: BuildingId) => void
  private reduced: boolean

  constructor(canvas: HTMLCanvasElement, onSelect: (id: BuildingId) => void) {
    this.canvas = canvas
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Canvas is not available')
    this.ctx = ctx
    this.onSelect = onSelect
    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    for (let i = 0; i < 4; i++) {
      this.walkers.push({
        species: WALKER_SPECIES[i % WALKER_SPECIES.length],
        x: 18 + i * 28,
        speed: 0.35 + (i % 3) * 0.12,
        frame: i,
      })
    }
    canvas.style.touchAction = 'none'
    canvas.addEventListener('pointerdown', this.down)
    canvas.addEventListener('pointermove', this.move)
    window.addEventListener('pointerup', this.up)
    window.addEventListener('pointercancel', this.up)
  }

  destroy(): void {
    this.canvas.removeEventListener('pointerdown', this.down)
    this.canvas.removeEventListener('pointermove', this.move)
    window.removeEventListener('pointerup', this.up)
    window.removeEventListener('pointercancel', this.up)
  }

  resize(): void {
    const rect = this.canvas.getBoundingClientRect()
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const next = Math.max(4, Math.round((rect.height * dpr) / 46))
    if (next !== this.voxel || dpr !== this.dpr) {
      this.voxel = next
      this.dpr = dpr
      this.cache.clear()
    }
    this.canvas.width = Math.max(1, Math.round(rect.width * dpr))
    this.canvas.height = Math.max(1, Math.round(rect.height * dpr))
    this.clamp()
  }

  frame(state: GameState, now: number): void {
    if (!this.dragging) {
      this.camera += this.velocity
      this.velocity *= this.reduced ? 0 : 0.9
      if (Math.abs(this.velocity) < 0.05) this.velocity = 0
      this.clamp()
    }
    const ctx = this.ctx
    const w = this.canvas.width
    const h = this.canvas.height
    const hour = hourOf(state.timeMs)
    const season = seasonOf(state.timeMs)
    const night = nightAmount(hour)
    ctx.clearRect(0, 0, w, h)
    this.sky(hour, season, w, h)
    this.farLayer(season, night, w, h)
    const ground = Math.round(h * 0.78)
    this.streetBed(ground, w)
    this.buildings(state, season, ground)
    this.people(state, ground, now)
    this.smokePass(state, ground, now)
    if (night > 0.04) this.nightWash(night, w, ground)
    this.glows(state, season, ground, night)
    this.weather(state.weather, season, w, h, now)
    this.frontWall(season, ground, w, h)
    this.labels(state, ground)
  }

  focus(id: BuildingId): void {
    const plot = PLOTS.find((p) => p.id === id)
    if (!plot) return
    const center = (plot.x + plot.w / 2) * this.voxel
    this.camera = center - this.canvas.width / 2
    this.velocity = 0
    this.clamp()
  }

  private clamp(): void {
    const max = Math.max(0, WORLD_VOXELS * this.voxel - this.canvas.width)
    if (this.camera < 0) {
      this.camera = 0
      this.velocity = 0
    }
    if (this.camera > max) {
      this.camera = max
      this.velocity = 0
    }
  }

  private down = (event: PointerEvent): void => {
    this.dragging = true
    this.moved = false
    this.velocity = 0
    this.lastX = event.clientX
    this.downX = event.clientX
    this.downY = event.clientY
    this.canvas.setPointerCapture?.(event.pointerId)
  }

  private move = (event: PointerEvent): void => {
    if (!this.dragging) return
    const dx = (event.clientX - this.lastX) * this.dpr
    if (Math.abs(event.clientX - this.downX) > 8 || Math.abs(event.clientY - this.downY) > 8) this.moved = true
    this.camera -= dx
    this.velocity = -dx
    this.lastX = event.clientX
    this.clamp()
  }

  private up = (event: PointerEvent): void => {
    if (!this.dragging) return
    this.dragging = false
    if (!this.moved) {
      const rect = this.canvas.getBoundingClientRect()
      const x = (event.clientX - rect.left) * this.dpr + this.camera
      const world = x / this.voxel
      const plot = PLOTS.find((p) => world >= p.x - 1 && world <= p.x + p.w + 1)
      if (plot) this.onSelect(plot.id)
    }
  }

  private sky(hour: number, season: SeasonId, w: number, h: number): void {
    const c = skyColors(hour, season)
    const g = this.ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, c.top)
    g.addColorStop(0.55, c.mid)
    g.addColorStop(1, c.horizon)
    this.ctx.fillStyle = g
    this.ctx.fillRect(0, 0, w, h)
    if (hour >= 20 || hour < 5) {
      this.ctx.fillStyle = 'rgba(255,255,255,0.75)'
      const seed = 17
      for (let i = 0; i < 28; i++) {
        const x = ((i * 97 + seed) % w)
        const y = ((i * 53) % Math.floor(h * 0.42))
        const s = i % 4 === 0 ? 2 : 1
        this.ctx.fillRect(x, y, s, s)
      }
    }
  }

  private farLayer(season: SeasonId, night: number, w: number, h: number): void {
    const ctx = this.ctx
    const base = h * 0.62
    const cam = this.camera
    ctx.fillStyle = night > 0.5 ? '#1a1830' : season === 'winter' ? '#6d7384' : '#5c6178'
    for (let i = 0; i < 8; i++) {
      const x = ((i * 180 - cam * 0.12) % (w + 220)) - 40
      ctx.fillRect(x, base - 30 - (i % 3) * 10, 70, 18)
      ctx.fillRect(x + 16, base - 48 - (i % 3) * 8, 36, 22)
    }
    const tree = season === 'autumn' ? '#6a3a32' : season === 'winter' ? '#3e4654' : season === 'spring' ? '#2f4a3c' : '#243828'
    const trunk = '#2a211c'
    for (let i = 0; i < 14; i++) {
      const x = ((i * 96 - cam * 0.28) % (w + 120)) - 20
      const th = 34 + (i % 4) * 8
      ctx.fillStyle = trunk
      ctx.fillRect(x, base - 8, 4, 16)
      ctx.fillStyle = tree
      ctx.fillRect(x - 8, base - th, 20, 10)
      ctx.fillRect(x - 5, base - th - 8, 14, 10)
      ctx.fillRect(x - 2, base - th - 14, 8, 8)
      if (season === 'winter') {
        ctx.fillStyle = '#e7edf4'
        ctx.fillRect(x - 6, base - th - 2, 16, 3)
      }
      if (season === 'spring' && i % 2 === 0) {
        ctx.fillStyle = '#e4a0b0'
        ctx.fillRect(x - 4, base - th + 2, 3, 3)
        ctx.fillRect(x + 6, base - th - 6, 3, 3)
      }
      if (season === 'autumn') {
        ctx.fillStyle = '#c46a32'
        ctx.fillRect(x + 4, base - 4, 3, 3)
      }
    }
  }

  private streetBed(ground: number, w: number): void {
    const ctx = this.ctx
    ctx.fillStyle = '#3e403c'
    ctx.fillRect(0, ground, w, 18 * (this.voxel / 6))
    ctx.fillStyle = '#2c2e2a'
    const s = this.voxel
    for (let x = -((this.camera % (s * 2)) ); x < w; x += s * 2) {
      ctx.fillRect(x, ground, s - 1, Math.max(4, s))
    }
  }

  private baked(key: string, model: { voxels: Voxel[] }): Baked {
    const hit = this.cache.get(key)
    if (hit) return hit
    const baked = bake(model.voxels, this.voxel)
    this.cache.set(key, baked)
    return baked
  }

  private buildings(state: GameState, season: SeasonId, ground: number): void {
    const ctx = this.ctx
    for (const plot of PLOTS) {
      const building = state.buildings[plot.id]
      const level = building.level
      const key = `${plot.id}:${level}:${season}:${this.voxel}`
      const model = buildingModel(plot.id, level, season)
      const sprite = this.baked(key, model)
      const dx = Math.round(plot.x * this.voxel - this.camera)
      const dy = ground - sprite.anchorY
      ctx.drawImage(sprite.canvas, dx - sprite.anchorX, dy)
      if (building.upgradingTo) {
        const scaffold = this.baked(`scaf:${plot.w}:${this.voxel}`, { voxels: scaffoldVoxels(plot.w, 12) })
        ctx.drawImage(scaffold.canvas, dx - scaffold.anchorX, ground - scaffold.anchorY - this.voxel)
        const left = building.upgradeDoneAt - state.timeMs
        const total = 26_000
        const p = Math.max(0, Math.min(1, 1 - left / total))
        this.bar(dx, ground - sprite.height - 8, plot.w * this.voxel * 0.6, p)
      }
    }
    if (hearthLit(state)) this.link(PLOTS[0], PLOTS[1], ground, 'rest')
    if (tradeHeat(state)) this.link(PLOTS[3], PLOTS[4], ground, 'trade')
  }

  private link(a: PlotLayout, b: PlotLayout, ground: number, kind: 'rest' | 'trade'): void {
    const x = ((a.x + a.w + b.x) / 2) * this.voxel - this.camera
    const ctx = this.ctx
    ctx.fillStyle = kind === 'rest' ? 'rgba(232,164,64,0.85)' : 'rgba(196,132,58,0.8)'
    const y = ground - this.voxel * 8
    ctx.fillRect(x - this.voxel, y, this.voxel * 2, this.voxel)
    ctx.fillStyle = '#1a1208'
    ctx.font = `${Math.max(9, this.voxel)}px "Segoe UI", sans-serif`
    ctx.textAlign = 'center'
    ctx.fillText(kind === 'rest' ? '+rest' : '+pay', x, y - 4)
  }

  private bar(x: number, y: number, width: number, p: number): void {
    const ctx = this.ctx
    ctx.fillStyle = 'rgba(16,14,12,0.8)'
    ctx.fillRect(x, y, width, 6)
    ctx.fillStyle = '#e4a54b'
    ctx.fillRect(x, y, width * p, 6)
  }

  private people(state: GameState, ground: number, now: number): void {
    if (!this.reduced) {
      for (const walker of this.walkers) {
        walker.x += walker.speed * 0.08
        if (walker.x > WORLD_VOXELS) walker.x = -4
        walker.frame = Math.floor(now / 180)
        this.drawFigure(walker.species, walker.x, ground, walker.frame)
      }
    }
    for (const party of state.parties) {
      const from = PLOTS[1].x + 4
      const to = PLOTS[6].x + 4
      let x = from
      if (party.phase === 'marching') x = from + (to - from) * Math.min(1, party.travelled)
      else if (party.phase === 'returning') x = to + (from - to) * Math.min(1, party.travelled)
      else x = to
      const members = party.heroIds.length
      for (let i = 0; i < members; i++) {
        const hero = state.heroes.find((h) => h.id === party.heroIds[i])
        if (!hero) continue
        this.drawFigure(hero.species, x - i * 1.6, ground, Math.floor(now / 160) + i)
      }
      if (party.phase === 'delving') {
        const ctx = this.ctx
        const sx = to * this.voxel - this.camera
        ctx.fillStyle = 'rgba(255,180,70,0.35)'
        ctx.fillRect(sx, ground - this.voxel * 4, this.voxel, this.voxel)
      }
    }
    for (const party of state.parties) {
      if (!party.courier) continue
      const travel = Math.max(1, party.courier.arrivesAt - party.courier.leftAt)
      const t = Math.max(0, Math.min(1, (state.timeMs - party.courier.leftAt) / travel))
      const from = PLOTS[4].x
      const to = PLOTS[6].x
      this.drawFigure('corvi', from + (to - from) * t, ground, Math.floor(now / 120))
    }
  }

  private drawFigure(species: (typeof WALKER_SPECIES)[number], voxelX: number, ground: number, frame: number): void {
    const key = `fig:${species}:${frame % 2}:${this.voxel}`
    const sprite = this.baked(key, { voxels: walker(species, frame) })
    const dx = voxelX * this.voxel - this.camera
    this.ctx.drawImage(sprite.canvas, dx - sprite.anchorX, ground - sprite.anchorY - Math.round(this.voxel * 0.2))
  }

  private smokePass(state: GameState, ground: number, now: number): void {
    if (state.buildings.forge.level < 1 || this.reduced) return
    const plot = PLOTS.find((p) => p.id === 'forge')
    if (!plot) return
    if (this.smoke.length < 14 && Math.floor(now / 140) !== Math.floor((now - 16) / 140)) {
      this.smoke.push({
        worldX: (plot.x + 8) * this.voxel,
        y: ground - this.voxel * (state.buildings.forge.level >= 3 ? 16 : 12),
        life: 1,
        vy: 0.35 + Math.random() * 0.3,
        s: this.voxel * (0.6 + Math.random()),
      })
    }
    const ctx = this.ctx
    this.smoke = this.smoke.filter((p) => p.life > 0)
    for (const p of this.smoke) {
      p.y -= p.vy * this.voxel * 0.15
      p.worldX += 0.2
      p.life -= 0.008
      ctx.fillStyle = `rgba(226,226,230,${Math.max(0, p.life) * 0.45})`
      ctx.fillRect(p.worldX - this.camera, p.y, p.s, p.s * 0.7)
    }
  }

  private nightWash(night: number, w: number, ground: number): void {
    this.ctx.fillStyle = `rgba(10, 12, 28, ${0.18 + night * 0.28})`
    this.ctx.fillRect(0, 0, w, ground)
  }

  private glows(state: GameState, season: SeasonId, ground: number, night: number): void {
    if (night < 0.08) return
    const ctx = this.ctx
    for (const plot of PLOTS) {
      const level = state.buildings[plot.id].level
      const sprite = this.cache.get(`${plot.id}:${level}:${season}:${this.voxel}`)
      if (!sprite) continue
      const dx = Math.round(plot.x * this.voxel - this.camera) - sprite.anchorX
      const dy = ground - sprite.anchorY
      for (const win of sprite.windows) {
        const x = dx + win.x
        const y = dy + win.y
        const r = this.voxel * 3.2
        const g = ctx.createRadialGradient(x, y, 0, x, y, r)
        g.addColorStop(0, `rgba(255, 186, 80, ${0.45 * night})`)
        g.addColorStop(1, 'rgba(255, 160, 40, 0)')
        ctx.fillStyle = g
        ctx.fillRect(x - r, y - r, r * 2, r * 2)
      }
    }
  }

  private weather(weather: GameState['weather'], season: SeasonId, w: number, h: number, now: number): void {
    const ctx = this.ctx
    if (weather === 'fog' || (season === 'autumn' && weather === 'cloudy')) {
      ctx.fillStyle = 'rgba(180,180,190,0.12)'
      ctx.fillRect(0, h * 0.35, w, h * 0.4)
    }
    if (weather === 'rain' || weather === 'storm') {
      ctx.strokeStyle = weather === 'storm' ? 'rgba(190,200,220,0.45)' : 'rgba(190,200,220,0.28)'
      ctx.lineWidth = 1
      const n = weather === 'storm' ? 80 : 46
      const shift = (now / 18) % h
      ctx.beginPath()
      for (let i = 0; i < n; i++) {
        const x = ((i * 53 + this.camera * 0.2) % w)
        const y = (i * 37 + shift) % h
        ctx.moveTo(x, y)
        ctx.lineTo(x - 3, y + 10)
      }
      ctx.stroke()
    }
    if (weather === 'snow' || (season === 'winter' && weather !== 'clear')) {
      ctx.fillStyle = 'rgba(245,248,252,0.85)'
      const shift = (now / 40) % h
      for (let i = 0; i < 40; i++) {
        const x = (i * 71 + this.camera * 0.15) % w
        const y = (i * 29 + shift) % h
        const s = i % 3 === 0 ? 3 : 2
        ctx.fillRect(x, y, s, s)
      }
    }
  }

  private frontWall(season: SeasonId, ground: number, w: number, h: number): void {
    const ctx = this.ctx
    const top = ground + Math.round(this.voxel * 1.4)
    const s = Math.max(4, this.voxel)
    ctx.fillStyle = '#4a4c48'
    ctx.fillRect(0, top, w, h - top)
    const offset = this.camera * 1.08
    for (let x = -((offset % (s * 2))); x < w; x += s) {
      const dark = Math.floor((x + offset) / s) % 2 === 0
      ctx.fillStyle = dark ? '#3a3c3a' : '#555850'
      ctx.fillRect(x, top + 4, s - 1, s - 1)
      if (((x + offset) / s) % 5 === 0) {
        ctx.fillStyle = season === 'autumn' ? '#6a7030' : season === 'winter' ? '#8ea0a8' : '#3e6a3c'
        ctx.fillRect(x, top - 3, 2, 6)
      }
    }
    ctx.fillStyle = season === 'winter' ? '#d5dde6' : season === 'autumn' ? '#5a6830' : '#2f5a34'
    ctx.fillRect(0, top, w, 3)
  }

  private labels(state: GameState, ground: number): void {
    const ctx = this.ctx
    ctx.font = `${Math.max(11, Math.round(this.voxel * 1.5))}px "Segoe UI", sans-serif`
    ctx.textAlign = 'center'
    for (const plot of PLOTS) {
      const def = BUILDINGS[plot.id]
      const building = state.buildings[plot.id]
      let text = ''
      if (def.locked && building.level === 0) text = `${def.gold[1]}g`
      else if (plot.id === 'forge' && building.level === 0 && !building.upgradingTo) text = `${def.gold[1]}g`
      else if (plot.id === 'guild' && state.innName) text = state.innName
      if (!text) continue
      const x = (plot.x + plot.w / 2) * this.voxel - this.camera
      const y = ground - this.voxel * (plot.id === 'guild' ? 16 : 8)
      ctx.fillStyle = 'rgba(16,14,12,0.72)'
      const width = Math.min(this.voxel * 14, ctx.measureText(text).width + 12)
      ctx.fillRect(x - width / 2, y - 14, width, 18)
      ctx.fillStyle = '#f0c27a'
      ctx.fillText(text, x, y, width - 8)
    }
  }
}

function nightAmount(hour: number): number {
  if (hour >= 20 || hour < 4.5) return 1
  if (hour >= 18) return (hour - 18) / 2
  if (hour < 6.5) return (6.5 - hour) / 2
  return 0
}

function skyColors(hour: number, season: SeasonId): { top: string; mid: string; horizon: string } {
  const dusk = hour >= 15.5 && hour < 19.5
  if (dusk) return { top: '#3a245c', mid: '#8a4c82', horizon: '#e39a78' }
  if (isNight(hourToMs(hour))) return { top: '#07060f', mid: '#16132c', horizon: '#2c2148' }
  if (hour < 7) return { top: '#3a2848', mid: '#c47870', horizon: '#f0c0a0' }
  if (season === 'winter') return { top: '#8b93a4', mid: '#c5ccd6', horizon: '#e4e0d8' }
  if (season === 'autumn') return { top: '#7a736c', mid: '#c2a48a', horizon: '#e6c2a4' }
  return { top: '#7d8794', mid: '#b7b3a6', horizon: '#e6d4b8' }
}

function hourToMs(hour: number): number {
  return (hour / 24) * 2 * 60 * 60 * 1000
}
