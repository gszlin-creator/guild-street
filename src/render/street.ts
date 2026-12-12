import { foreground } from './kesh/foreground'
import { rampart } from './kesh/walls'
import { hd } from './kesh/art'
import { paving } from './kesh/paving'
import { createGateLight, type GateLight } from './gatelight'
import { Group, PerspectiveCamera, Scene, WebGLRenderer } from 'three'
import type { BuildingId } from '../data/buildings'
import type { SeasonId } from '../data/weather'
import { hourOf, seasonOf } from '../sim/time'
import type { GameState } from '../sim/types'
import { stampGroup } from './blocks'
import { archEpoch, archModel, archOn, archUniforms } from './arch'
import { PLOTS, STREET_END } from './buildings'
import { buildCity, type City } from './city'
import { StreetCamera } from './camera'
import { RENDER, type Look } from './config'
import { Avoidance, type Walker } from './avoid'
import { groundStamps, streetLamps } from './ground'
import { edgeStamps, edgeTrees, streetBounds, torchFlames } from './edges'
import { createFlames, flicker, type Flames } from './flames'
import { canalStamps, createCanal, type Canal } from './canal'
import { applyLighting, createLights, isNightHour, type StreetLights } from './lighting'
import { modelEpoch } from './modelFiles'
import { BAKED_YARDS, bargeSpot, quaySpot, yardStamps } from './yards'
import { plotCentre } from './layout'
import { createMotes, stepMotes, type Motes } from './particles'
import { assemblePlots, raisePlots, type PlacedLamp, type PlotNode } from './plots'
import { PostPass } from './post'
import { createRenderer } from './scene'
import { stepHeroes, type HeroActor } from './heroes'
import { createTownsfolk, stepTownsfolk, type Town } from './townsfolk'

export type { Look } from './config'

/**
 * The street view. It only reads GameState. Input, lighting, models, and
 * people live in the neighbouring modules.
 */
export class Street {
  private readonly renderer: WebGLRenderer
  private readonly scene = new Scene()
  private readonly camera: PerspectiveCamera
  private readonly view: StreetCamera
  private readonly lights: StreetLights
  private readonly post: PostPass
  private readonly world = new Group()
  private readonly canal: Canal = createCanal()
  private readonly flames: Flames = createFlames()
  private readonly gateLight: GateLight = createGateLight()
  private slots: { lamp: PlacedLamp | null; fade: number }[] = []
  private wantedLamps = new Set<PlacedLamp>()
  private waterFrozen = false
  private readonly actors = new Group()
  private readonly motes: Motes
  private roots = new Map<BuildingId, PlotNode>()
  private heroActors = new Map<string, HeroActor>()
  private readonly towns: Town[]
  private readonly avoid = new Avoidance()
  private builtKey = ''
  private placedLamps: PlacedLamp[] = []
  private lampNight = false
  private lampCam = Number.NaN
  private city: City | null = null
  private cityKey = ''
  private cssW = 0
  private cssH = 0
  private lastNow = 0
  private fpsFrames = 0
  private panelOpen = false
  private lastDraw = 0
  private lastGov = 0
  private govStamp = 0
  private avgMs = 16
  private tier = 0
  private tierAt = 0
  private calm: number = RENDER.perf.calmMs
  private shadowTick = 0
  private fpsStamp = 0

  constructor(canvas: HTMLCanvasElement, onSelect: (id: BuildingId) => void) {
    const look = detectLook()
    const shadows = look === 'full' && new URLSearchParams(location.search).get('shadow') !== '0'
    if (hd) canvas.style.imageRendering = 'pixelated'
    this.renderer = createRenderer(canvas, false, shadows)
    this.camera = new PerspectiveCamera(36, 1, RENDER.camera.near, RENDER.camera.far)
    this.scene.add(this.world, this.actors, this.canal.group, this.flames.group, this.gateLight.group)
    this.lights = createLights(this.scene)
    this.post = new PostPass(this.renderer, look)
    this.motes = createMotes(look === 'full' ? RENDER.fullMoteCount : RENDER.lightMoteCount)
    this.scene.add(this.motes.points)
    this.towns = createTownsfolk()
    this.view = new StreetCamera(canvas, this.camera, onSelect, ray => {
      // Ground projection alone misses upper storeys in an oblique view.
      let nearest = Infinity
      let picked: BuildingId | undefined
      for (const [id, root] of this.roots) {
        const hit = ray.intersectObject(root.model, true)[0]
        if (hit && hit.distance < nearest) {
          nearest = hit.distance
          picked = id
        }
      }
      return picked
    })
    this.resize()
  }

  destroy(): void {
    this.view.destroy()
    this.post.dispose()
    this.renderer.dispose()
  }

  setLook(look: Look): void {
    try {
      localStorage.setItem(RENDER.lookKey, look)
    } catch {
      /* private mode */
    }
    this.post.setLook(look)
    this.renderer.shadowMap.enabled = look === 'full'
    this.scene.traverse((node) => {
      const mat = (node as { material?: { needsUpdate: boolean } | { needsUpdate: boolean }[] }).material
      if (Array.isArray(mat)) mat.forEach((m) => (m.needsUpdate = true))
      else if (mat) mat.needsUpdate = true
    })
    this.builtKey = ''
    this.cssW = 0
    this.resize()
  }

  lookMode(): Look {
    return this.post.look
  }

  postReport(): string {
    return this.post.report()
  }

  /** One pixel grid for the entire scene, independent of the screen's native DPR. */
  private pixelRatio(width: number, height: number): number {
    const k = RENDER.kesh
    const visibleHeight = Math.max(RENDER.glide.minHeight, RENDER.camera.spanPhone * RENDER.glide.zoomOut * height / width)
    const native = k.pixelsPerUnit * visibleHeight / height
    return Math.max(k.minRatio, Math.min(k.maxRatio, native) * RENDER.perf.scales[this.tier])
  }

  resize(): void {
    const rect = this.renderer.domElement.getBoundingClientRect()
    const width = Math.max(1, rect.width)
    const height = Math.max(1, rect.height)
    const ratio = hd ? this.pixelRatio(width, height) : this.post.look === 'light' ? 1 : Math.min(RENDER.pixelRatioCap, window.devicePixelRatio || 1) * RENDER.perf.scales[this.tier]
    this.renderer.setPixelRatio(ratio)
    this.renderer.setSize(width, height, false)
    this.camera.aspect = width / height
    this.view.cssW = width
    this.view.cssH = height
    this.view.aim()
    this.cssW = width
    this.cssH = height
    this.post.resize(Math.floor(width * ratio), Math.floor(height * ratio))
  }

  focus(id: BuildingId): void {
    this.view.focus(id)
  }

  nudge(dir: number): void {
    this.view.nudge(dir)
  }

  /**
   * Frame pacing. The dungeon panel draws on its own canvas; while it is open both canvases share one GPU, so
   * the street drops to `RENDER.perf.panelFps` and skips any tick the panel just drew on. Returns false when the
   * street skipped the tick (the sim still ran in the caller).
   */
  setPanelOpen(open: boolean): void {
    this.panelOpen = open
  }

  frame(state: GameState, now: number, panelDrew = false): boolean {
    if (this.panelOpen && this.lastDraw) {
      const since = now - this.lastDraw
      const gap = 1000 / RENDER.perf.panelFps - 2
      if (since < gap || (panelDrew && since < RENDER.perf.maxSkipMs)) return false
    }
    this.lastDraw = now
    this.govern(now)
    this.paint(state, now)
    return true
  }

  /** Quality governor: steps the render scale down when frames run long, and back up after a long calm. */
  private govern(now: number): void {
    const P = RENDER.perf
    if (this.lastGov) {
      const dt = Math.min(250, now - this.lastGov)
      this.avgMs += (dt - this.avgMs) * 0.08
    }
    this.lastGov = now
    if (now - this.govStamp < P.govEveryMs) return
    this.govStamp = now
    const target = this.panelOpen ? 1000 / P.panelFps : 1000 / 50
    let next = this.tier
    if (this.avgMs > target * P.slowFactor && next < P.scales.length - 1) {
      next += 1
      // Stepping back up too soon would flap: each time a step up is reverted, wait twice as long.
      if (now - this.tierAt < this.calm) this.calm = Math.min(this.calm * 2, 160000)
    } else if (this.avgMs < target * P.fastFactor && next > 0 && now - this.tierAt > this.calm) next -= 1
    if (next !== this.tier) {
      this.tier = next
      this.tierAt = now
      this.cssW = 0
      this.renderer.domElement.dataset.tier = String(this.tier)
    }
  }

  private paint(state: GameState, now: number): void {
    const dt = this.lastNow ? Math.min(RENDER.camera.maxDt, now - this.lastNow) : RENDER.camera.defaultDt
    this.lastNow = now
    this.view.tick()
    const rect = this.renderer.domElement.getBoundingClientRect()
    if (Math.abs(rect.width - this.cssW) > 1 || Math.abs(rect.height - this.cssH) > 1) this.resize()
    const hour = hourOf(state.timeMs)
    const season = seasonOf(state.timeMs)
    const night = isNightHour(hour)
    this.ensureWorld(state, night, season)
    this.syncCity(night)
    this.aimLamps()
    stepHeroes(this.actors, this.heroActors, state, dt)
    stepTownsfolk(this.towns, dt, this.actors)
    this.avoid.step(this.walkers(), dt)
    applyLighting(this.lights, this.renderer, this.scene, hour, season, state.weather, night, this.city, this.view.cam)
    this.post.setHaze(this.lights.fog.color.getHex())
    stepMotes(this.motes, state, dt, night, this.view.cam)
    this.canal.step(now / 1000, night, this.waterFrozen)
    this.flames.step(now / 1000, night)
    this.gateLight.step(now / 1000, night)
    this.flickerLamps(now / 1000, dt)
    this.view.aim()
    if (this.city) {
      for (const layer of this.city.layers) layer.group.position.x = this.view.cam * layer.lag
      this.city.sky.position.x = this.view.cam
    }
    this.renderer.info.autoReset = false
    this.renderer.info.reset()
    // The sun's shadow map follows the camera; redrawing it every frame doubled the street's triangles.
    this.shadowTick += 1
    this.renderer.shadowMap.needsUpdate = this.shadowTick % RENDER.perf.shadowEvery === 0
    this.post.render(this.scene, this.camera, this.view.blur)
    if (hd) this.renderer.domElement.dataset.glide = this.view.blur ? 'moving' : 'still'
    this.renderer.domElement.dataset.calls = String(this.renderer.info.render.calls)
    this.renderer.domElement.dataset.tris = String(this.renderer.info.render.triangles)
    this.renderer.domElement.dataset.art = 'ready'
    this.renderer.domElement.dataset.cam = this.view.cam.toFixed(3)
    this.noteFps(now)
  }

  /** Everyone who walks the street, heroes and villagers alike, for the sidestep pass. */
  private walkers(): Walker[] {
    const out: Walker[] = []
    for (const [id, actor] of this.heroActors) out.push({ id: `h:${id}`, root: actor.figure.root, free: actor.free, ground: actor.ground, radius: RENDER.avoid.radii[actor.species] })
    this.towns.forEach((town, i) => out.push({ id: `t:${i}`, root: town.figure.root, free: true, ground: true, radius: RENDER.avoid.radii[town.species] }))
    return out
  }

  private ensureWorld(state: GameState, night: boolean, season: SeasonId): void {
    const wet = state.weather === 'rain' || state.weather === 'storm'
    const snowy = state.weather === 'snow'
    const parts = PLOTS.map((plot) => {
      const built = state.buildings[plot.id]
      return `${plot.id}:${built.level}:${built.upgradingTo}`
    }).join(',')
    const key = `${parts}|${night ? 1 : 0}|${season}|${wet ? 1 : 0}|${snowy ? 1 : 0}|${state.innName}|${modelEpoch()}|${archEpoch()}`
    if (key === this.builtKey) {
      raisePlots(this.roots, state)
      return
    }
    this.builtKey = key
    this.world.clear()
    if (hd) this.world.add(paving(wet || night, snowy), foreground())
    this.world.add(stampGroup(groundStamps(wet || night, snowy)))
    // Baked sculpted trees replace the block ones once they have loaded (the key carries archEpoch).
    const trees = archOn() ? edgeTrees().map((t) => ({ t, m: archModel('tree', t.variant) })) : []
    const baked = trees.length > 0 && trees.every((e) => e.m)
    // Baked town walls (scripts/arch/townwall.ts) at both street ends once both have loaded.
    const walls = !hd && archOn() ? [archModel('town-wall', 1), archModel('town-wall', 2)] : []
    const bakedWalls = walls.length === 2 && walls.every((w) => w)
    if (hd) {
      const { left, right } = streetBounds()
      this.world.add(rampart(-1, left), rampart(1, right))
    } else if (bakedWalls) {
      const { left, right } = streetBounds()
      walls[0]?.group.position.set(left, 0, 0)
      walls[1]?.group.position.set(right, 0, 0)
      for (const w of walls) if (w) this.world.add(w.group)
    }
    this.world.add(stampGroup(edgeStamps(season, snowy, night, baked, hd || bakedWalls)))
    if (baked) for (const { t, m } of trees) {
      if (!m) continue
      m.group.position.set(t.x, 0, t.z)
      m.group.scale.setScalar(t.size * RENDER.arch.treeScale)
      this.world.add(m.group)
    }
    this.world.add(stampGroup(canalStamps()))
    this.waterFrozen = snowy
    const placed = assemblePlots(this.world, state)
    this.roots = placed.roots
    const posts = streetLamps(night)
    this.world.add(stampGroup(posts.stamps))
    const standing = new Set(PLOTS.filter((plot) => state.buildings[plot.id].level > 0 && state.buildings[plot.id].upgradingTo === 0).map((plot) => plot.id))
    const barge = archOn() ? archModel('barge', 1) : null
    const yardModels = archOn() ? BAKED_YARDS.filter((id) => standing.has(id)).map((id) => ({ id, m: archModel(`yard-${id}`, 1) })) : []
    const bakedYards = new Set(yardModels.filter((e) => e.m).map((e) => e.id))
    for (const { id, m } of yardModels) {
      if (!m) continue
      m.group.position.set(plotCentre(id), RENDER.hero.groundY - 0.01, 0)
      this.world.add(m.group)
    }
    const quayModel = archOn() ? archModel('quay', 1) : null
    if (quayModel) {
      const at = quaySpot()
      quayModel.group.position.set(at.x, at.y, 0)
      this.world.add(quayModel.group)
    }
    const yards = yardStamps(standing, barge !== null, bakedYards, quayModel !== null)
    // The gate square's fountain, events stage, notice board and benches (scripts/arch/square.ts).
    const square = archOn() ? archModel('square', 1) : null
    if (square) {
      square.group.position.set(streetBounds().left, RENDER.hero.groundY - 0.01, 0)
      this.world.add(square.group)
    }
    if (barge) {
      const at = bargeSpot()
      barge.group.position.set(at.x, at.y, at.z)
      this.world.add(barge.group)
      if (hd) {
        const skiff = barge.group.clone()
        skiff.rotation.y = Math.PI / 2
        skiff.position.set(at.x - 1.55, at.y, RENDER.kesh.basin.near + 2.23)
        this.world.add(skiff)
      }
    }
    this.world.add(stampGroup(yards.stamps))
    this.placedLamps = [...placed.lamps, ...posts.lamps, ...yards.lamps]
    this.flames.set([...posts.flames, ...torchFlames()])
    this.lampNight = night
    archUniforms.archLamp.value = night ? RENDER.arch.lampNight : RENDER.arch.lampDay
    this.lampCam = Number.NaN
    this.slots = []
    this.wantedLamps = new Set()
    raisePlots(this.roots, state)
  }

  /**
   * Point lights are few, so they go to the lamps nearest the middle of the screen. A light keeps its lamp while
   * that lamp stays among the nearest; when the camera pans on, the old light fades out and the new lamp's light
   * fades in on a freed slot, so lamps never switch on or off in one frame (that read as a flash of the whole street).
   */
  private aimLamps(): void {
    const cam = this.view.cam
    if (Math.abs(cam - this.lampCam) < RENDER.lampReaim) return
    this.lampCam = cam
    const keep = this.post.look === 'full' ? RENDER.fullLampKeep : RENDER.lightLampKeep
    const near = [...this.placedLamps].sort((a, b) => Math.abs(a.x - cam) - Math.abs(b.x - cam))
    this.wantedLamps = new Set(near.slice(0, keep))
  }

  /** Fades lamp lights in and out, and gives each a small waver out of step with its neighbours, so the pools breathe like firelight. */
  private flickerLamps(seconds: number, dt: number): void {
    const sway = RENDER.flames.lightSway
    const step = dt / RENDER.lampFadeMs
    const gain = this.lampNight ? RENDER.lampGain.night : RENDER.lampGain.day
    const slots = this.lights.lamps
    while (this.slots.length < slots.length) this.slots.push({ lamp: null, fade: 0 })
    const held = new Set<PlacedLamp>()
    this.slots.forEach((slot, index) => {
      if (!slot.lamp) return
      if (this.wantedLamps.has(slot.lamp)) {
        slot.fade = Math.min(1, slot.fade + step)
        held.add(slot.lamp)
      } else {
        slot.fade = Math.max(0, slot.fade - step)
        if (slot.fade === 0) {
          slot.lamp = null
          slots[index].intensity = 0
        }
      }
    })
    const keep = this.post.look === 'full' ? RENDER.fullLampKeep : RENDER.lightLampKeep
    for (const lamp of this.wantedLamps) {
      if (held.has(lamp)) continue
      const index = this.slots.findIndex((slot, i) => i < keep && !slot.lamp)
      if (index < 0) break
      const light = slots[index]
      this.slots[index] = { lamp, fade: 0 }
      light.color.setHex(lamp.color)
      light.position.set(lamp.x, lamp.y, lamp.z)
      light.distance = lamp.distance
    }
    this.slots.forEach((slot, index) => {
      const light = slots[index]
      if (!slot.lamp) {
        light.intensity = 0
        return
      }
      const phase = slot.lamp.x * 3.7 + slot.lamp.z
      light.intensity = slot.lamp.intensity * gain * slot.fade * (1 + flicker(seconds, phase) * sway)
    })
  }

  private syncCity(night: boolean): void {
    const key = `${night ? 1 : 0}|${this.post.look}|${Math.round(STREET_END)}|${archEpoch()}`
    if (key === this.cityKey && this.city) return
    this.cityKey = key
    if (this.city) this.scene.remove(this.city.root)
    const city = buildCity(STREET_END, night && (hd || this.post.look === 'full'))
    if (!hd && this.post.look !== 'full') {
      for (const layer of city.layers) layer.group.visible = false
    }
    // The far city sits outside the shadow span but its blocks are big meshes, so culling never drops them:
    // keep them out of the shadow pass (about half the frame's triangles) and off the receiving side.
    city.root.traverse((node) => {
      const mesh = node as { isMesh?: boolean; castShadow: boolean; receiveShadow: boolean }
      if (mesh.isMesh) {
        mesh.castShadow = false
        mesh.receiveShadow = false
      }
    })
    this.scene.add(city.root)
    this.city = city
  }

  private noteFps(now: number): void {
    this.fpsFrames += 1
    if (!this.fpsStamp) this.fpsStamp = now
    if (now - this.fpsStamp < 500) return
    const fps = Math.round((this.fpsFrames * 1000) / (now - this.fpsStamp))
    this.renderer.domElement.dataset.fps = String(fps)
    this.fpsFrames = 0
    this.fpsStamp = now
  }
}

function detectLook(): Look {
  try {
    const saved = localStorage.getItem(RENDER.lookKey)
    if (saved === 'full' || saved === 'light') return saved
  } catch {
    /* private mode */
  }
  return 'full'
}
