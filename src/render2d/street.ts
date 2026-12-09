import type { BuildingId } from '../data/buildings'
import { PLOTS, STREET_END } from '../render/buildings'
import { RENDER, type Look } from '../render/config'
import { hourOf } from '../sim/time'
import type { GameState } from '../sim/types'
import { loadArt, type Art } from './assets'
import { helmetSprite, knifeSprite, propSprites, shadowSprite, shieldSprite } from './gear'
import { gradeFor } from './grade'
import { Batch } from './gl'
import { heroSpot } from './people'
import { paintFrame, type Actor, type Ember, type Walker } from './scene'
import { StreetScroll } from './scroll'

/**
 * Pixel-art street. Same public methods as the 3D view, and it only reads
 * GameState. Selected with ?r=2d. The 3D renderer stays the default.
 */
export class Street2D {
  private readonly scroll: StreetScroll
  private readonly batch: Batch | null
  private readonly gear = {
    knife: knifeSprite(),
    shield: shieldSprite(),
    helmet: helmetSprite(),
    shadow: shadowSprite(),
  }
  private readonly props = propSprites()
  private look: Look
  private art: Art | null = null
  private alive = true
  private frameMs = 0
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
    let batch: Batch | null = null
    try {
      batch = new Batch(canvas)
    } catch {
      batch = null
    }
    this.batch = batch
    void this.boot()
    this.resize()
  }

  destroy(): void {
    this.alive = false
    this.scroll.destroy()
    this.batch?.destroy()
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
    const tier = this.look === 'full' ? 'Detail' : 'Simple'
    return `2D · ${tier} · ${this.frameMs.toFixed(1)}ms`
  }

  resize(): void {
    const rect = this.canvas.getBoundingClientRect()
    const width = Math.max(1, rect.width)
    const height = Math.max(1, rect.height)
    this.scale = Math.max(1, Math.min(3, Math.round(window.devicePixelRatio || 1)))
    this.canvas.width = Math.round(width * this.scale)
    this.canvas.height = Math.round(height * this.scale)
    this.cssW = width
    this.cssH = height
    this.scroll.cssW = width
    this.scroll.cssH = height
    this.batch?.resize(width, height, this.scale)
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
    const started = performance.now()
    if (this.batch && this.art) {
      paintFrame(
        this.batch,
        this.art,
        gradeFor(hourOf(state.timeMs), state.weather),
        hourOf(state.timeMs),
        state,
        this.heroList(state, dt),
        this.walkers,
        this.embers,
        this.gear,
        this.props,
        {
          width: this.cssW,
          height: this.cssH,
          cam: this.scroll.cam,
          pixels: 1 / this.scroll.worldPerPixel(),
          now,
          full: this.look === 'full',
        },
      )
    }
    this.frameMs = performance.now() - started
    this.canvas.dataset.art = this.art ? 'ready' : 'loading'
    this.canvas.dataset.cam = this.scroll.cam.toFixed(3)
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
    const world = this.scroll.cam * 0.9 + (x - this.cssW / 2) * this.scroll.worldPerPixel()
    const pad = RENDER.camera.hitPad
    const plot = PLOTS.find((spot) => world >= spot.x - pad && world <= spot.x + spot.w + pad)
    if (plot) this.onSelect(plot.id)
  }

  private heroList(state: GameState, dt: number): Actor[] {
    if (new URLSearchParams(location.search).get('strip') === '1') {
      return [0, 1, 2, 3].map((index) => ({
        spot: { x: 1.2 + index * 1.5, y: 0, faceRight: true, moving: true, hidden: false },
        phase: index * 131,
        weapon: null,
        armour: null,
        tint: [1, 1, 1] as [number, number, number],
      }))
    }
    const living = new Set<string>()
    const list: Actor[] = []
    for (const hero of state.heroes) {
      if (hero.status === 'dead' || hero.status === 'retired') continue
      living.add(hero.id)
      const spot = heroSpot(hero, state)
      const phase = (this.phases.get(hero.id) ?? hero.seed) + dt * (spot.moving ? 1 : 0.25)
      this.phases.set(hero.id, phase)
      list.push({ spot, phase, weapon: hero.weapon, armour: hero.armour, tint: [1, 1, 1] })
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
    lane: index % 2,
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
