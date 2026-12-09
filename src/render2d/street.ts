import type { BuildingId } from '../data/buildings'
import { PLOTS, STREET_END } from '../render/buildings'
import { RENDER, type Look } from '../render/config'
import { hourOf } from '../sim/time'
import type { GameState } from '../sim/types'
import { loadArt, type Art } from './assets'
import { gradeFor } from './grade'
import { heroSpot, type Spot } from './people'
import { drawStreet, type Ember, type Walker } from './scene'
import { StreetScroll } from './scroll'

/**
 * Pixel-art street. Same public methods as the 3D view, and it only reads
 * GameState. Selected with ?r=2d. The 3D renderer stays the default.
 */
export class Street2D {
  private readonly scroll: StreetScroll
  private readonly screen = document.createElement('canvas')
  private look: Look
  private art: Art | null = null
  private alive = true
  private cssW = 0
  private cssH = 0
  private scale = 1
  private lastNow = 0
  private fpsFrames = 0
  private fpsStamp = 0
  private readonly phases = new Map<string, number>()
  private readonly walkers: Walker[]
  private readonly embers: Ember[]

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly onSelect: (id: BuildingId) => void,
  ) {
    this.look = readLook()
    this.canvas.style.imageRendering = 'pixelated'
    this.scroll = new StreetScroll(canvas, (x, y) => this.tap(x, y))
    this.walkers = seedWalkers()
    this.embers = seedEmbers()
    const screen = this.screen.getContext('2d')
    if (screen) screen.imageSmoothingEnabled = false
    void this.boot()
    this.resize()
  }

  destroy(): void {
    this.alive = false
    this.scroll.destroy()
  }

  setLook(look: Look): void {
    try {
      localStorage.setItem(RENDER.lookKey, look)
    } catch {
      /* private mode */
    }
    this.look = look
    this.cssW = 0
    this.resize()
  }

  lookMode(): Look {
    return this.look
  }

  postReport(): string {
    return this.look === 'full' ? '2D pixel · Detail' : '2D pixel · Simple'
  }

  resize(): void {
    const rect = this.canvas.getBoundingClientRect()
    const width = Math.max(1, rect.width)
    const height = Math.max(1, rect.height)
    this.scale = Math.max(1, Math.min(3, Math.round(window.devicePixelRatio || 1)))
    this.canvas.width = Math.round(width * this.scale)
    this.canvas.height = Math.round(height * this.scale)
    this.screen.width = Math.round(width)
    this.screen.height = Math.round(height)
    this.cssW = width
    this.cssH = height
    this.scroll.cssW = width
    this.scroll.cssH = height
    const ctx = this.screen.getContext('2d')
    if (ctx) ctx.imageSmoothingEnabled = false
  }

  focus(id: BuildingId): void {
    this.scroll.focus(id)
  }

  nudge(dir: number): void {
    this.scroll.nudge(dir)
  }

  frame(state: GameState, now: number): void {
    const dt = this.lastNow ? Math.min(RENDER.camera.maxDt, now - this.lastNow) : RENDER.camera.defaultDt
    this.lastNow = now
    this.scroll.tick()
    const rect = this.canvas.getBoundingClientRect()
    if (Math.abs(rect.width - this.cssW) > 1 || Math.abs(rect.height - this.cssH) > 1) this.resize()
    this.stepWalkers(dt)
    this.stepEmbers(dt)
    const ctx = this.screen.getContext('2d')
    const out = this.canvas.getContext('2d')
    if (!ctx || !out) return
    const heroes = this.heroList(state, dt)
    drawStreet(ctx, this.art, gradeFor(hourOf(state.timeMs), state.weather), state, heroes, this.walkers, this.embers, {
      width: this.screen.width,
      height: this.screen.height,
      cam: this.scroll.cam,
      pixels: 1 / this.scroll.worldPerPixel(),
      now,
      full: this.look === 'full',
    })
    out.imageSmoothingEnabled = false
    out.drawImage(this.screen, 0, 0, this.canvas.width, this.canvas.height)
    this.noteFps(now)
  }

  private async boot(): Promise<void> {
    try {
      const art = await loadArt(import.meta.env.BASE_URL)
      if (this.alive) this.art = art
    } catch {
      /* keep the sky; the street still scrolls */
    }
  }

  private tap(x: number, y: number): void {
    if (y < this.cssH * 0.18) return
    const world = this.scroll.cam + (x - this.cssW / 2) * this.scroll.worldPerPixel()
    const pad = RENDER.camera.hitPad
    const plot = PLOTS.find((spot) => world >= spot.x - pad && world <= spot.x + spot.w + pad)
    if (plot) this.onSelect(plot.id)
  }

  private heroList(state: GameState, dt: number): { spot: Spot; phase: number }[] {
    const living = new Set<string>()
    const list: { spot: Spot; phase: number }[] = []
    for (const hero of state.heroes) {
      if (hero.status === 'dead' || hero.status === 'retired') continue
      living.add(hero.id)
      const spot = heroSpot(hero, state)
      const phase = (this.phases.get(hero.id) ?? hero.seed) + dt * (spot.moving ? 1 : 0.25)
      this.phases.set(hero.id, phase)
      list.push({ spot, phase })
    }
    for (const id of this.phases.keys()) {
      if (!living.has(id)) this.phases.delete(id)
    }
    return list
  }

  private stepWalkers(dt: number): void {
    const spec = RENDER.town
    const limit = STREET_END - spec.endPad
    for (const walker of this.walkers) {
      walker.x += walker.dir * dt * spec.speed
      if (walker.x < spec.minX || walker.x > limit) walker.dir *= -1
      walker.phase += dt
    }
  }

  private stepEmbers(dt: number): void {
    const forge = PLOTS.find((plot) => plot.id === 'forge')
    const home = forge ? forge.x + forge.w * 0.5 : 0
    for (const ember of this.embers) {
      ember.y += dt * 0.02
      ember.life -= dt
      if (ember.life > 0) continue
      ember.life = 600 + (ember.x * 1000) % 800
      ember.y = 18 + (ember.life % 20)
      ember.x = home + (((ember.life * 17) % 100) - 50) / 80
    }
  }

  private noteFps(now: number): void {
    this.fpsFrames += 1
    if (!this.fpsStamp) this.fpsStamp = now
    if (now - this.fpsStamp < 500) return
    const fps = Math.round((this.fpsFrames * 1000) / (now - this.fpsStamp))
    this.canvas.dataset.fps = String(fps)
    this.fpsFrames = 0
    this.fpsStamp = now
  }
}

function seedWalkers(): Walker[] {
  const spec = RENDER.town
  return [0, 1, 2, 3].map((index) => ({
    x: spec.origin + index * spec.spacing,
    dir: index % 2 === 0 ? 1 : -1,
    phase: index * 40,
    tint: index,
  }))
}

function seedEmbers(): Ember[] {
  return Array.from({ length: 14 }, (_, index) => ({
    x: index,
    y: 20 + index * 3,
    life: 200 + index * 80,
  }))
}

function readLook(): Look {
  try {
    const saved = localStorage.getItem(RENDER.lookKey)
    if (saved === 'full' || saved === 'light') return saved
  } catch {
    /* private mode */
  }
  return 'full'
}
