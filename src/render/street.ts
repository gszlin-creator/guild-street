import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  ClampToEdgeWrapping,
  Color,
  FogExp2,
  GLSL3,
  Group,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  OrthographicCamera,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  PointLight,
  Raycaster,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  UnsignedByteType,
  Vector2,
  Vector3,
  WebGLRenderer,
  WebGLRenderTarget,
  DirectionalLight,
  Points,
  PointsMaterial,
} from 'three'
import { RUN } from '../data/balance'
import type { BuildingId } from '../data/buildings'
import type { SeasonId, WeatherId } from '../data/weather'
import { hourOf, seasonOf } from '../sim/time'
import type { GameState, Hero } from '../sim/types'
import { U, put, stampGroup, type Stamp } from './blocks'
import { FOOT, PLOTS, STREET_END, buildingModel, scaffoldModel } from './buildings'
import { BUILDING_VOX, instantiate, modelEpoch } from './modelFiles'
import { buildCity, paintSky, type City } from './city'
import { makeFigure, type Figure } from './figures'

export type Look = 'full' | 'light'

const LOOK_KEY = 'guild-street-look'

function hash(x: number, z: number): number {
  const n = Math.sin(x * 127.1 + z * 311.7) * 43758.5453
  return n - Math.floor(n)
}

/** Detail unless this browser has already stored a choice. Reduced motion and deviceMemory are ignored: iOS often reports both, and Safari has no deviceMemory. */
function detectLook(): Look {
  try {
    const saved = localStorage.getItem(LOOK_KEY)
    if (saved === 'full' || saved === 'light') return saved
  } catch {
    /* private mode */
  }
  return 'full'
}

interface Actor {
  figure: Figure
  key: string
  x: number
  z: number
  dir: number
  phase: number
}

interface Motes {
  points: Points
  positions: Float32Array
  count: number
}

export class Street {
  private readonly canvas: HTMLCanvasElement
  private readonly onSelect: (id: BuildingId) => void
  private readonly renderer: WebGLRenderer
  private readonly scene = new Scene()
  private readonly camera: PerspectiveCamera
  private readonly raycaster = new Raycaster()
  private readonly pointer = new Vector2()
  private readonly ground = new Plane(new Vector3(0, 1, 0), 0)
  private readonly hit = new Vector3()
  private readonly world = new Group()
  private readonly actors = new Group()
  private readonly sun: DirectionalLight
  private readonly hemi: HemisphereLight
  private readonly fill: PointLight
  private readonly lamps: PointLight[] = []
  private readonly fog: FogExp2
  private readonly rt: WebGLRenderTarget
  private readonly postScene = new Scene()
  private readonly postCam = new OrthographicCamera(-1, 1, 1, -1, 0, 1)
  private readonly postMat: ShaderMaterial
  private readonly motes: Motes
  private builtKey = ''
  private roots = new Map<BuildingId, { model: Group; scaffold: Group }>()
  private heroActors = new Map<string, Actor>()
  private towns: Actor[] = []
  private look: Look
  private cam = 0
  private velocity = 0
  private dragging = false
  private moved = false
  private lastX = 0
  private downX = 0
  private downY = 0
  private cssW = 0
  private cssH = 0
  private lastNow = 0
  private fpsFrames = 0
  private fpsStamp = 0
  private city: City | null = null
  private cityKey = ''
  private postActive = true
  private postChecked = false
  private postNote = 'on · tilt-shift and bloom'

  constructor(canvas: HTMLCanvasElement, onSelect: (id: BuildingId) => void) {
    this.canvas = canvas
    this.onSelect = onSelect
    this.look = detectLook()
    this.renderer = new WebGLRenderer({
      canvas,
      antialias: this.look === 'full',
      alpha: false,
      powerPreference: 'high-performance',
      stencil: false,
    })
    this.renderer.outputColorSpace = SRGBColorSpace
    this.renderer.toneMapping = ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.22
    this.renderer.setClearColor(0x141c2c, 1)
    this.camera = new PerspectiveCamera(36, 1, 0.1, 240)
    this.fog = new FogExp2(0x1a2433, 0.038)
    this.scene.fog = this.fog
    this.scene.add(this.world, this.actors)
    this.hemi = new HemisphereLight(0xd5e2f4, 0x5a4034, 0.85)
    this.sun = new DirectionalLight(0xfff0dc, 1.7)
    this.sun.position.set(-8, 14, 10)
    this.fill = new PointLight(0xffc080, 18, 18, 2)
    this.scene.add(this.hemi, this.sun, this.fill)
    for (let i = 0; i < 4; i++) {
      const lamp = new PointLight(0xffb060, 0, 8, 2)
      this.lamps.push(lamp)
      this.scene.add(lamp)
    }
    this.rt = new WebGLRenderTarget(2, 2, { type: UnsignedByteType, samples: 0, depthBuffer: true, stencilBuffer: false })
    this.rt.texture.colorSpace = SRGBColorSpace
    this.rt.texture.wrapS = ClampToEdgeWrapping
    this.rt.texture.wrapT = ClampToEdgeWrapping
    this.postMat = postMaterial()
    const quad = new Mesh(new PlaneGeometry(2, 2), this.postMat)
    quad.frustumCulled = false
    this.postScene.add(quad)
    this.motes = makeMotes(this.look === 'full' ? 90 : 28)
    this.scene.add(this.motes.points)
    this.seedTowns()
    const guild = PLOTS.find((plot) => plot.id === 'guild')
    const tavern = PLOTS.find((plot) => plot.id === 'tavern')
    this.cam = guild && tavern ? (guild.x + tavern.x + tavern.w) * 0.5 : 4
    canvas.style.touchAction = 'none'
    canvas.addEventListener('pointerdown', this.down)
    canvas.addEventListener('pointermove', this.move)
    canvas.addEventListener('wheel', this.wheel, { passive: false })
    window.addEventListener('pointerup', this.up)
    window.addEventListener('pointercancel', this.up)
    this.resize()
  }

  destroy(): void {
    this.canvas.removeEventListener('pointerdown', this.down)
    this.canvas.removeEventListener('pointermove', this.move)
    this.canvas.removeEventListener('wheel', this.wheel)
    window.removeEventListener('pointerup', this.up)
    window.removeEventListener('pointercancel', this.up)
    this.renderer.dispose()
    this.rt.dispose()
  }

  setLook(look: Look): void {
    this.look = look
    try {
      localStorage.setItem(LOOK_KEY, look)
    } catch {
      /* ignore */
    }
    this.cssW = 0
    this.applyPostUniforms()
    this.resize()
  }

  lookMode(): Look {
    return this.look
  }

  /** What the debug panel should say about the effect tier. */
  postReport(): string {
    const tier = this.look === 'full' ? 'Detail' : 'Simple'
    return `${tier} · ${this.postNote}`
  }

  resize(): void {
    const rect = this.canvas.getBoundingClientRect()
    const width = Math.max(1, rect.width)
    const height = Math.max(1, rect.height)
    const ratio = this.look === 'light' ? 1 : Math.min(1.35, window.devicePixelRatio || 1)
    this.renderer.setPixelRatio(ratio)
    this.renderer.setSize(width, height, false)
    this.camera.aspect = width / height
    this.aim()
    this.cssW = width
    this.cssH = height
    this.mountTarget(Math.floor(width * ratio), Math.floor(height * ratio))
    this.clamp()
  }

  /** About 34° across the frame, looked down at 38°, so cobbles sit in front of the houses. */
  private aim(): void {
    const aspect = Math.max(0.45, this.camera.aspect || 1)
    const hFov = (34 * Math.PI) / 180
    const vFov = 2 * Math.atan(Math.tan(hFov / 2) / aspect)
    this.camera.fov = (vFov * 180) / Math.PI
    const span = aspect > 1.05 ? 15 : aspect > 0.8 ? 12 : 10.5
    const dist = (span / 2) / Math.tan(hFov / 2)
    const pitch = (38 * Math.PI) / 180
    const lookY = 1.55
    const lookZ = 4.2
    this.camera.position.set(this.cam, lookY + Math.sin(pitch) * dist, lookZ + Math.cos(pitch) * dist)
    this.camera.lookAt(this.cam, lookY, lookZ)
    this.camera.updateProjectionMatrix()
  }

  nudge(dir: number): void {
    this.velocity += dir * 0.35
  }

  private applyPostUniforms(): void {
    this.postMat.uniforms.dof.value = this.look === 'full' && this.postActive ? 1 : 0
    this.postMat.uniforms.bloom.value = this.postActive ? (this.look === 'full' ? 1 : 0.4) : 0
  }

  /** Unsigned-byte target, no MSAA. Half-float and multisample targets fail on some iOS GPUs. */
  private mountTarget(width: number, height: number): void {
    try {
      this.rt.setSize(Math.max(2, width), Math.max(2, height))
      this.postChecked = false
      this.postActive = true
      this.postNote = this.look === 'full' ? 'on · tilt-shift and bloom' : 'on · bloom only'
    } catch {
      this.postActive = false
      this.postNote = 'off · render target failed, scene drawn direct'
    }
    this.applyPostUniforms()
  }

  private confirmTarget(): boolean {
    if (this.postChecked) return this.postActive
    this.postChecked = true
    const gl = this.renderer.getContext()
    const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER)
    if (status === gl.FRAMEBUFFER_COMPLETE) return true
    this.postActive = false
    this.postNote = `off · framebuffer ${status}, scene drawn direct`
    this.applyPostUniforms()
    return false
  }

  focus(id: BuildingId): void {
    const plot = PLOTS.find((spot) => spot.id === id)
    if (!plot) return
    this.cam = plot.x + plot.w * 0.5
    this.velocity = 0
    this.clamp()
  }

  frame(state: GameState, now: number): void {
    const dt = this.lastNow ? Math.min(48, now - this.lastNow) : 16
    this.lastNow = now
    if (!this.dragging) {
      this.cam += this.velocity
      this.velocity *= 0.9
      if (Math.abs(this.velocity) < 0.0008) this.velocity = 0
      this.clamp()
    }
    const rect = this.canvas.getBoundingClientRect()
    if (Math.abs(rect.width - this.cssW) > 1 || Math.abs(rect.height - this.cssH) > 1) this.resize()
    const hour = hourOf(state.timeMs)
    const season = seasonOf(state.timeMs)
    const night = hour < 5.6 || hour >= 18.4
    this.ensureWorld(state, night, season)
    this.syncCity(night)
    this.layoutActors(state, dt)
    this.sky(hour, season, state.weather, night)
    this.fill.position.set(this.cam, 2.4, 4.2)
    this.fill.intensity = night ? 14 : 6
    this.drift(state, dt, night)
    this.aim()
    if (this.city) {
      for (const layer of this.city.layers) layer.group.position.x = this.cam * layer.lag
      this.city.sky.position.x = this.cam
    }
    if (!this.postActive) {
      this.renderer.setRenderTarget(null)
      this.renderer.render(this.scene, this.camera)
    } else {
      this.renderer.setRenderTarget(this.rt)
      this.renderer.render(this.scene, this.camera)
      if (!this.confirmTarget()) {
        this.renderer.setRenderTarget(null)
        this.renderer.render(this.scene, this.camera)
      } else {
        this.renderer.setRenderTarget(null)
        this.postMat.uniforms.tDiffuse.value = this.rt.texture
        this.renderer.render(this.postScene, this.postCam)
      }
    }
    this.noteFps(now)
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

  private clamp(): void {
    const min = PLOTS[0].x + 1.2
    const max = PLOTS[PLOTS.length - 1].x + 1.4
    if (this.cam < min) {
      this.cam = min
      this.velocity = 0
    }
    if (this.cam > max) {
      this.cam = max
      this.velocity = 0
    }
  }

  private ensureWorld(state: GameState, night: boolean, season: SeasonId): void {
    const wet = state.weather === 'rain' || state.weather === 'storm'
    const snowy = state.weather === 'snow'
    const parts = PLOTS.map((plot) => {
      const built = state.buildings[plot.id]
      return `${plot.id}:${built.level}:${built.upgradingTo}`
    }).join(',')
    const key = `${parts}|${night ? 1 : 0}|${season}|${wet ? 1 : 0}|${snowy ? 1 : 0}|${state.innName}|${modelEpoch()}`
    if (key === this.builtKey) {
      this.raise(state)
      return
    }
    this.builtKey = key
    this.world.clear()
    this.roots.clear()
    const winter = season === 'winter' || snowy
    const stamps: Stamp[] = []
    this.layStreet(stamps, wet || night, snowy, season)
    this.world.add(stampGroup(stamps))
    const lamps: { x: number; y: number; z: number; color: number; intensity: number; distance: number }[] = []
    for (const plot of PLOTS) {
      const built = state.buildings[plot.id]
      const rising = built.upgradingTo > 0
      const level = rising ? built.upgradingTo : built.level
      const model = buildingModel(plot.id, level, night, winter)
      const group = new Group()
      group.position.x = plot.x
      const authored = placeAuthored(plot.id, level)
      const mesh = authored ?? stampGroup(model.stamps)
      const scaffold = stampGroup(scaffoldModel(plot.id).stamps)
      scaffold.position.x = plot.x
      scaffold.visible = rising
      group.add(mesh)
      this.world.add(group, scaffold)
      this.roots.set(plot.id, { model: group, scaffold })
      if (authored) {
        lamps.push({
          x: plot.x + FOOT[plot.id].w * U * 0.32,
          y: 1.7,
          z: 2.7,
          color: 0xffb060,
          intensity: 7,
          distance: 8,
        })
      } else {
        for (const lamp of model.lamps) {
          lamps.push({
            x: plot.x + lamp.x * U,
            y: lamp.y * U,
            z: lamp.z * U,
            color: lamp.color,
            intensity: lamp.intensity,
            distance: lamp.distance,
          })
        }
      }
      if (plot.id === 'tavern' && level > 0) this.hangSign(state.innName, plot.x)
    }
    const keep = this.look === 'full' ? 4 : 2
    lamps.sort((a, b) => b.intensity - a.intensity)
    this.lamps.forEach((light, index) => {
      const lamp = lamps[index]
      if (!lamp || index >= keep) {
        light.intensity = 0
        return
      }
      light.color.setHex(lamp.color)
      light.position.set(lamp.x, lamp.y, lamp.z)
      light.intensity = lamp.intensity
      light.distance = lamp.distance
    })
    this.raise(state)
  }

  private syncCity(night: boolean): void {
    const key = `${night ? 1 : 0}|${this.look}|${Math.round(STREET_END)}`
    if (key === this.cityKey && this.city) return
    this.cityKey = key
    if (this.city) this.scene.remove(this.city.root)
    const city = buildCity(STREET_END, night && this.look === 'full')
    if (this.look !== 'full') {
      for (const layer of city.layers) layer.group.visible = false
    }
    this.scene.add(city.root)
    this.city = city
  }

  private raise(state: GameState): void {
    for (const plot of PLOTS) {
      const node = this.roots.get(plot.id)
      if (!node) continue
      const built = state.buildings[plot.id]
      if (built.upgradingTo > 0) {
        const remain = Math.max(0, built.upgradeDoneAt - state.timeMs)
        const t = 1 - Math.min(1, remain / RUN.upgradeMs)
        node.model.scale.y = 0.2 + 0.8 * t
        node.scaffold.visible = true
      } else {
        node.model.scale.y = 1
        node.scaffold.visible = false
      }
    }
  }

  private hangSign(name: string, plotX: number): void {
    const mesh = signMesh(name)
    mesh.position.set(plotX + 0.7, 1.55, 2.7)
    this.world.add(mesh)
  }

  private layStreet(stamps: Stamp[], wet: boolean, snowy: boolean, season: SeasonId): void {
    const gate = PLOTS.find((plot) => plot.id === 'gate')
    const cols = Math.ceil(STREET_END / U) + 8
    put(stamps, -120, -0.9, -80, cols + 280, 0.9, 520, 0x241f1c, { roughness: 0.96, metalness: 0 })
    put(stamps, -20, 0, 108, cols + 40, 2.6, 2.2, 0x3c3832, { roughness: 0.92 })
    put(stamps, -20, 0.04, 104, cols + 40, 0.4, 2.4, 0x1a1714, { roughness: 0.75 })
    const glossy = wet
    for (let x = -8; x < cols; x += 2.7) {
      for (let z = 12; z < 108; z += 2.7) {
        const worldX = x * U
        if (gate && worldX > gate.x + 0.3 && worldX < gate.x + gate.w - 0.2 && z > 18 && z < 40) continue
        const n = hash(Math.round(x), Math.round(z))
        const color = snowy ? 0xe7eef6 : wet ? 0x4e5964 : n > 0.5 ? 0x7a736c : 0x645e57
        put(stamps, x, 0, z, 2.35, 0.62, 2.35, color, {
          roughness: glossy ? 0.2 : 0.58,
          metalness: glossy ? 0.24 : 0.04,
        })
      }
    }
    const tuft = season === 'autumn' ? 0xc47a3a : season === 'spring' ? 0x3f7a3a : season === 'summer' ? 0x4d8a40 : 0xdfe7ef
    for (let i = 0; i < 6; i++) {
      const x = Math.floor(hash(i, 3) * cols)
      put(stamps, x, 1, 12, 1, 1, 1, tuft, { roughness: 1 })
    }
  }

  private seedTowns(): void {
    const species = ['human', 'burrowkin', 'mirefolk', 'corvi'] as const
    species.forEach((kind, index) => {
      const figure = makeFigure({ species: kind, seed: index + 2, weapon: null, armour: null, classId: 'scout', town: true })
      this.actors.add(figure.root)
      this.towns.push({
        figure,
        key: kind,
        x: 2 + index * 4.5,
        z: 4.7 + (index % 2) * 0.4,
        dir: index % 2 === 0 ? 1 : -1,
        phase: index,
      })
    })
  }

  private layoutActors(state: GameState, dt: number): void {
    const tavern = PLOTS.find((plot) => plot.id === 'tavern') ?? PLOTS[0]
    const gate = PLOTS.find((plot) => plot.id === 'gate') ?? PLOTS[PLOTS.length - 1]
    const seen = new Set<string>()
    for (const hero of state.heroes) {
      if (hero.status === 'dead' || hero.status === 'retired') continue
      seen.add(hero.id)
      const key = `${hero.species}:${hero.weapon ?? ''}:${hero.armour ?? ''}:${hero.classId}`
      let actor = this.heroActors.get(hero.id)
      if (!actor || actor.key !== key) {
        if (actor) this.actors.remove(actor.figure.root)
        const figure = makeFigure({
          species: hero.species,
          seed: hero.seed,
          weapon: hero.weapon,
          armour: hero.armour,
          classId: hero.classId,
        })
        this.actors.add(figure.root)
        actor = { figure, key, x: tavern.x, z: 3.5, dir: 1, phase: hero.seed }
        this.heroActors.set(hero.id, actor)
      }
      const spot = placeHero(hero, state, tavern, gate)
      actor.figure.root.visible = !spot.hidden
      actor.figure.root.position.set(spot.x, spot.y, spot.z)
      actor.figure.root.rotation.y = spot.face
      actor.phase += dt * (spot.moving ? 0.01 : 0.0025)
      actor.figure.setStep(actor.phase, spot.moving)
      actor.figure.setCarry(spot.carry)
    }
    for (const [id, actor] of this.heroActors) {
      if (seen.has(id)) continue
      this.actors.remove(actor.figure.root)
      this.heroActors.delete(id)
    }
    const limit = STREET_END - 7
    for (const town of this.towns) {
      town.x += town.dir * dt * 0.00085
      if (town.x < 1.2 || town.x > limit) town.dir *= -1
      town.phase += dt * 0.009
      town.figure.root.position.set(town.x, 0, town.z)
      town.figure.root.rotation.y = town.dir > 0 ? Math.PI / 2 : -Math.PI / 2
      town.figure.setStep(town.phase, true)
      town.figure.setCarry(false)
    }
  }

  private sky(hour: number, season: SeasonId, weather: WeatherId, night: boolean): void {
    const dusk = hour >= 16.5 && hour < 20
    const dawn = hour >= 5 && hour < 8
    let top = night ? 0x24344e : dusk ? 0x6e4e72 : dawn ? 0xf0b48a : 0x87b7df
    let horizon = night ? 0x4a5c78 : dusk ? 0xf2b48a : dawn ? 0xf8d2b0 : 0xf6d2a4
    let sun = night ? 0xb7c8e4 : dusk || dawn ? 0xffc48a : 0xfff6e4
    let sunPower = night ? 0.5 : dusk ? 1.25 : 2.6
    if (weather === 'rain' || weather === 'storm' || weather === 'fog') {
      top = night ? 0x101820 : 0x5c6a78
      horizon = night ? 0x1a222c : 0x8a94a0
      sunPower *= weather === 'storm' ? 0.35 : 0.55
    }
    if (season === 'winter' && !night) sun = 0xd5e4f4
    if (season === 'autumn' && !night && !dusk) sun = 0xffe0c0
    this.scene.background = new Color(top)
    this.fog.color.setHex(horizon)
    if (this.city) {
      paintSky(this.city.sky, top, horizon)
      this.city.stars.visible = night && weather !== 'rain' && weather !== 'storm'
    }
    this.fog.density = weather === 'fog' ? 0.055 : weather === 'storm' ? 0.04 : night ? 0.022 : 0.012
    this.hemi.color.setHex(night ? 0x8aa4c8 : dusk ? 0xd7c4b0 : 0xfff3df)
    this.hemi.groundColor.setHex(0x8a6248)
    this.hemi.intensity = night ? 0.7 : dusk ? 0.72 : 0.45
    this.sun.color.setHex(sun)
    this.sun.intensity = sunPower
    this.renderer.toneMappingExposure = night ? 1.25 : dusk ? 1.32 : 1.35
    this.sun.position.set(dusk ? 10 : -6, night ? 6 : 14, 8)
  }

  private drift(state: GameState, dt: number, night: boolean): void {
    const positions = this.motes.positions
    const count = positions.length / 3
    const rain = state.weather === 'rain' || state.weather === 'storm'
    const snow = state.weather === 'snow'
    const forge = PLOTS.find((plot) => plot.id === 'forge')
    const forgeOn = forge && (state.buildings.forge.level > 0 || state.buildings.forge.upgradingTo > 0)
    const mat = this.motes.points.material as PointsMaterial
    mat.color.setHex(rain ? 0xb7c8dc : snow ? 0xf4f7fb : 0xffb060)
    mat.size = rain ? 0.09 : snow ? 0.08 : 0.055
    mat.opacity = rain ? 0.75 : 0.8
    for (let i = 0; i < count; i++) {
      const ember = !rain && !snow && i < count * 0.45
      let x = positions[i * 3]
      let y = positions[i * 3 + 1]
      let z = positions[i * 3 + 2]
      if (rain || snow) {
        y -= dt * (snow ? 0.0015 : 0.01)
        x += dt * (snow ? 0.0002 : 0.0012)
        if (y < 0) {
          y = 6 + hash(i, 1) * 3
          x = this.cam - 6 + hash(i, 2) * 12
          z = 1 + hash(i, 4) * 5
        }
      } else if (ember && forgeOn && forge) {
        y += dt * 0.0018
        x += Math.sin(y * 4 + i) * 0.004
        if (y > 4.5) {
          y = 1.2
          x = forge.x + forge.w * 0.5 + (hash(i, 5) - 0.5) * 1.2
          z = 2.2
        }
      } else {
        y += dt * 0.00035
        x += dt * 0.00015
        if (y > 5 || x > this.cam + 8) {
          y = 0.4 + hash(i, 6) * 3
          x = this.cam - 5 + hash(i, 7) * 10
          z = 1 + hash(i, 8) * 4
        }
      }
      if (!night && ember && !forgeOn) y = -2
      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z
    }
    this.motes.points.geometry.attributes.position.needsUpdate = true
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
    const dx = event.clientX - this.lastX
    if (Math.abs(event.clientX - this.downX) > 8 || Math.abs(event.clientY - this.downY) > 8) this.moved = true
    const world = this.worldPerPixel() * dx
    this.cam -= world
    this.velocity = -world
    this.lastX = event.clientX
    this.clamp()
  }

  private up = (event: PointerEvent): void => {
    if (!this.dragging) return
    this.dragging = false
    if (this.moved) return
    const rect = this.canvas.getBoundingClientRect()
    this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
    this.raycaster.setFromCamera(this.pointer, this.camera)
    if (!this.raycaster.ray.intersectPlane(this.ground, this.hit)) return
    const plot = PLOTS.find((spot) => this.hit.x >= spot.x - 0.3 && this.hit.x <= spot.x + spot.w + 0.3)
    if (plot) this.onSelect(plot.id)
  }

  private wheel = (event: WheelEvent): void => {
    event.preventDefault()
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
    this.velocity += delta * this.worldPerPixel() * 0.35
  }

  private worldPerPixel(): number {
    const dist = 11
    const fov = (this.camera.fov * Math.PI) / 180
    const height = 2 * Math.tan(fov / 2) * dist
    const width = height * Math.max(0.4, this.camera.aspect)
    return width / Math.max(1, this.cssW)
  }
}

function placeAuthored(id: BuildingId, level: number): Group | null {
  const file = BUILDING_VOX[id]?.[level]
  if (!file) return null
  const placed = instantiate(file)
  if (!placed) return null
  placed.group.scale.setScalar((FOOT[id].w * U) / placed.size[0])
  return placed.group
}

function placeHero(
  hero: Hero,
  state: GameState,
  tavern: { x: number; w: number },
  gate: { x: number; w: number },
): { x: number; y: number; z: number; face: number; moving: boolean; carry: boolean; hidden: boolean } {
  const party = state.parties.find((item) => item.heroIds.includes(hero.id))
  const index = party ? Math.max(0, party.heroIds.indexOf(hero.id)) : state.heroes.indexOf(hero)
  const homeX = tavern.x + 0.8 + (index % 4) * 0.48
  const homeZ = 5.1 + (index % 2) * 0.45
  const gateX = gate.x + gate.w * 0.5
  const gateZ = 5.3
  if (!party || hero.status !== 'away') {
    return { x: homeX, y: 0, z: homeZ, face: 0.2, moving: false, carry: false, hidden: false }
  }
  const going = party.phase !== 'returning'
  const along = party.phase === 'marching' ? party.travelled : party.phase === 'returning' ? 1 - party.travelled : 1
  const x = homeX + (gateX - homeX) * along + index * 0.18
  const z = homeZ + (gateZ - homeZ) * along
  let y = 0
  if (party.phase === 'marching' && party.travelled > 0.78) y = -((party.travelled - 0.78) / 0.22) * 1.3
  if (party.phase === 'returning' && party.travelled < 0.22) y = -(1 - party.travelled / 0.22) * 1.3
  const carry = party.phase === 'returning' && (party.gold > 0 || party.loot.length > 0)
  return {
    x,
    y,
    z,
    face: going ? Math.PI / 2 : -Math.PI / 2,
    moving: party.phase !== 'delving',
    carry,
    hidden: party.phase === 'delving',
  }
}

function signMesh(name: string): Mesh {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = '#3a2618'
    ctx.fillRect(0, 0, 512, 256)
    ctx.strokeStyle = '#e0c48a'
    ctx.lineWidth = 14
    ctx.strokeRect(16, 16, 480, 224)
    ctx.fillStyle = '#f6edd8'
    ctx.font = '600 64px "Avenir Next", "Segoe UI", "Helvetica Neue", sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const label = name.length > 18 ? `${name.slice(0, 17)}…` : name
    ctx.fillText(label, 256, 136)
  }
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  const mesh = new Mesh(
    new PlaneGeometry(2.05, 0.72),
    new MeshStandardMaterial({ map: texture, roughness: 0.62 }),
  )
  return mesh
}

function makeMotes(count: number): Motes {
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    positions[i * 3] = hash(i, 9) * 20
    positions[i * 3 + 1] = hash(i, 10) * 4
    positions[i * 3 + 2] = 1 + hash(i, 11) * 4
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(positions, 3))
  const points = new Points(
    geometry,
    new PointsMaterial({
      color: 0xffb060,
      size: 0.06,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: AdditiveBlending,
      sizeAttenuation: true,
    }),
  )
  points.frustumCulled = false
  return { points, positions, count }
}

function postMaterial(): ShaderMaterial {
  return new ShaderMaterial({
    glslVersion: GLSL3,
    uniforms: {
      tDiffuse: { value: null },
      bloom: { value: 1 },
      dof: { value: 1 },
    },
    vertexShader: /* glsl */ `
      out vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform sampler2D tDiffuse;
      uniform float bloom;
      uniform float dof;
      in vec2 vUv;
      out vec4 fragColor;
      vec3 sampleAt(vec2 uv) {
        return texture(tDiffuse, clamp(uv, vec2(0.001), vec2(0.999))).rgb;
      }
      void main() {
        vec3 base = sampleAt(vUv);
        vec3 glow = vec3(0.0);
        for (int i = 0; i < 10; i++) {
          float a = float(i) * 0.628318;
          vec2 dir = vec2(cos(a), sin(a));
          vec3 near = sampleAt(vUv + dir * 0.008);
          vec3 wide = sampleAt(vUv + dir * 0.02);
          glow += max(near - vec3(0.38), 0.0);
          glow += max(wide - vec3(0.5), 0.0) * 0.65;
        }
        glow *= bloom * 0.22;
        float along = abs(vUv.y - 0.42);
        float amount = smoothstep(0.08, 0.34, along) * dof;
        vec3 soft = base;
        if (amount > 0.02) {
          float spread = 0.14 * amount;
          soft = sampleAt(vUv) * 0.18;
          soft += sampleAt(vUv + vec2(0.0, spread)) * 0.14;
          soft += sampleAt(vUv + vec2(0.0, -spread)) * 0.14;
          soft += sampleAt(vUv + vec2(0.0, spread * 1.8)) * 0.1;
          soft += sampleAt(vUv + vec2(0.0, -spread * 1.8)) * 0.1;
          soft += sampleAt(vUv + vec2(spread * 0.7, spread * 0.45)) * 0.09;
          soft += sampleAt(vUv + vec2(-spread * 0.7, -spread * 0.45)) * 0.09;
          soft += sampleAt(vUv + vec2(spread, 0.0)) * 0.08;
          soft += sampleAt(vUv + vec2(-spread, 0.0)) * 0.08;
        }
        vec3 color = mix(base, soft, amount) + glow;
        float vig = smoothstep(0.95, 0.38, length((vUv - 0.5) * vec2(1.05, 1.2)));
        color *= mix(0.62, 1.0, vig);
        fragColor = vec4(color, 1.0);
      }
    `,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
  })
}
