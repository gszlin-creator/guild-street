import {
  ACESFilmicToneMapping,
  Box3,
  BoxGeometry,
  DirectionalLight,
  Fog,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PointLight,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three'
import { MONSTERS, wavesFor, type MonsterId } from '../../data/monsters'
import type { GameState, Hero, Party } from '../../sim/types'
import { makeFigure, type Figure } from '../figures'
import { buildCorridor, THEMES, themeForFloor, type Corridor, type ThemeId } from './corridor'
import { DUNGEON_LOOK as L } from './look'
import { markPixelCanvas, pixelEpoch, pixelOn, pixelRatio } from '../pixel'
import { makeMonster, preloadMonsters, type Monster } from './monsters'
import { beatFor, type Beat } from './script'

interface HeroSlot {
  id: string
  key: string
  figure: Figure
  holder: Group
  /** Distance behind the leader along the corridor (see line()). */
  back: number
  /** Furthest forward this hero may lunge (stays out of the hero ahead). */
  slack: number
}

interface FoeSlot {
  key: string
  monster: Monster
}

const SPARK_GEO = new BoxGeometry(0.06, 0.06, 0.06)
const SPARK_MAT = new MeshBasicMaterial({ color: 0xffe0a0, toneMapped: false })
const COIN_GEO = new BoxGeometry(0.09, 0.09, 0.03)
const COIN_MAT = new MeshBasicMaterial({ color: 0xffc84a, toneMapped: false })
const FLARE_MAT = new MeshBasicMaterial({ color: 0xff5a40, toneMapped: false })
const HURT_MAT = new MeshBasicMaterial({ color: 0xff6050, toneMapped: false })

function figureKey(hero: Hero): string {
  return `${hero.species}:${hero.seed}:${hero.weapon ?? ''}:${hero.armour ?? ''}:${hero.helm ?? ''}:${hero.offhand ?? ''}:${hero.classId}`
}

function frac(v: number): number {
  return v - Math.floor(v)
}

/**
 * The live view of one party in the Cellars. Own small WebGL canvas, no post
 * pass, no shadows, capped frame rate. Reads sim state only.
 */
export class DungeonStage {
  private readonly renderer: WebGLRenderer
  private readonly scene = new Scene()
  private readonly camera: PerspectiveCamera
  private corridor: Corridor
  private readonly corridors = new Map<ThemeId, Corridor>()
  private readonly torches: PointLight[]
  private readonly lantern: PointLight
  private readonly flareLight: PointLight
  private readonly flareStick: Mesh
  private readonly cast = new Group()
  private readonly sparks: { mesh: Mesh; vx: number; vy: number; life: number }[] = []
  private readonly coins: Mesh[] = []
  private heroes: HeroSlot[] = []
  private foes: FoeSlot[] = []
  private partyId = ''
  private floorKey = ''
  private lastDraw = 0
  private lastPeak: number[] = []
  private cssW = 0
  private pixelSeen = -1
  private cssH = 0
  private lastBeat: Beat | null = null
  private cameraBase = { x: 0, y: 0, z: 0 }

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'low-power', stencil: false })
    this.renderer.outputColorSpace = SRGBColorSpace
    this.renderer.toneMapping = ACESFilmicToneMapping
    this.renderer.toneMappingExposure = L.exposure
    this.renderer.setClearColor(L.clear, 1)
    this.scene.fog = new Fog(L.fog.color, L.fog.near, L.fog.far)
    const cam = L.camera
    this.camera = new PerspectiveCamera(cam.fov, 16 / 9, 0.1, 40)
    this.camera.position.set(cam.x, cam.y, cam.z)
    this.camera.lookAt(cam.lookX, cam.lookY, cam.lookZ)
    // Idle-time warm-up of every monster, earliest floor first, so no boss build lands on a frame.
    const order: MonsterId[] = []
    for (let f = 1; f <= 14; f++) for (const id of wavesFor(f).flat() as MonsterId[]) if (!order.includes(id)) order.push(id)
    preloadMonsters(order)

    this.scene.add(new HemisphereLight(L.hemi.sky, L.hemi.ground, L.hemi.power))
    const key = new DirectionalLight(L.key.color, L.key.power)
    key.position.set(L.key.x, L.key.y, L.key.z)
    this.scene.add(key)
    this.corridor = buildCorridor(THEMES.cellar)
    this.corridors.set('cellar', this.corridor)
    this.scene.add(this.corridor.group, this.cast)
    this.torches = [0, 1].map(() => {
      const light = new PointLight(L.torch.color, L.torch.power, L.torch.distance, L.torch.decay)
      this.scene.add(light)
      return light
    })
    this.lantern = new PointLight(L.lantern.color, L.lantern.power, L.lantern.distance, L.lantern.decay)
    this.scene.add(this.lantern)
    this.flareLight = new PointLight(L.flare.color, 0, L.flare.distance, 1.4)
    this.flareStick = new Mesh(new BoxGeometry(0.08, 0.2, 0.08), FLARE_MAT)
    this.scene.add(this.flareLight, this.flareStick)
    for (let i = 0; i < L.sparks; i++) {
      const mesh = new Mesh(SPARK_GEO, SPARK_MAT)
      mesh.visible = false
      this.scene.add(mesh)
      this.sparks.push({ mesh, vx: 0, vy: 0, life: 0 })
    }
    for (let i = 0; i < L.coins; i++) {
      const mesh = new Mesh(COIN_GEO, COIN_MAT)
      mesh.visible = false
      this.scene.add(mesh)
      this.coins.push(mesh)
    }
  }

  dispose(): void {
    this.clearCast()
    this.renderer.dispose()
  }

  private readonly probe = new Vector3()

  /** Where a hero's head is on the canvas, 0 to 1 from the top left, for speech bubbles. Null if not in the party. */
  headAt(heroId: string): { x: number; y: number } | null {
    const slot = this.heroes.find((item) => item.id === heroId)
    if (!slot) return null
    this.probe.copy(slot.holder.position)
    this.probe.y += L.bubbleLift
    this.probe.project(this.camera)
    return { x: (this.probe.x + 1) / 2, y: (1 - this.probe.y) / 2 }
  }

  /** The beat drawn last, for the panel's captions. */
  beat(): Beat | null {
    return this.lastBeat
  }

  private resize(): void {
    const rect = this.canvas.getBoundingClientRect()
    const w = Math.max(1, Math.round(rect.width))
    const hgt = Math.max(1, Math.round(rect.height))
    if (w === this.cssW && hgt === this.cssH && this.pixelSeen === pixelEpoch()) return
    this.cssW = w
    this.cssH = hgt
    this.pixelSeen = pixelEpoch()
    markPixelCanvas(this.canvas)
    // Same virtual pixel size as the street, so the two views read as one picture.
    this.renderer.setPixelRatio(pixelOn() ? pixelRatio() : Math.min(L.pixelRatioCap, window.devicePixelRatio || 1))
    this.renderer.setSize(w, hgt, false)
    this.camera.aspect = w / hgt
    // Keep the corridor's height in frame on narrow panels by pulling back.
    const base = L.camera
    const pull = Math.max(1, (16 / 9) / this.camera.aspect)
    this.camera.position.set(base.x, base.y, base.z * pull)
    this.camera.lookAt(base.lookX, base.lookY, base.lookZ)
    this.cameraBase = { x: base.x, y: base.y, z: base.z * pull }
    this.camera.updateProjectionMatrix()
  }

  private clearCast(): void {
    for (const slot of this.heroes) this.cast.remove(slot.holder)
    for (const slot of this.foes) {
      this.cast.remove(slot.monster.root)
      slot.monster.dispose()
    }
    this.heroes = []
    this.foes = []
  }

  /** Draws the party if enough time has passed. Returns true when a frame was drawn. */
  frame(state: GameState, party: Party, nowMs: number, force = false): boolean {
    if (!force && nowMs - this.lastDraw < 1000 / L.fps - 2) return false
    const dt = this.lastDraw ? Math.min(0.1, (nowMs - this.lastDraw) / 1000) : 1 / L.fps
    this.lastDraw = nowMs
    this.resize()
    const t = nowMs / 1000
    if (party.id !== this.partyId) {
      this.clearCast()
      this.partyId = party.id
      this.floorKey = ''
    }
    const beat = beatFor(party)
    this.lastBeat = beat
    this.useTheme(themeForFloor(beat.floor))
    this.syncHeroes(state, party)
    this.syncFoes(beat)

    // Offset so fights happen between torches; standing under one washes the foes out.
    const along = beat.scroll + L.torchPhase
    this.corridor.group.position.x = -(((along % L.period) + L.period) % L.period)
    ;(this.corridor.water.uniforms.uTime as { value: number }).value = t
    this.aimTorches(t)

    const fighting = beat.mode === 'fight'
    const flaring = Boolean(party.flare)
    this.poseHeroes(beat, t, fighting, flaring, party)
    this.poseFoes(beat, t, fighting)
    this.stepSparks(dt)
    this.poseCoins(beat)
    this.poseFlare(flaring, t)

    this.shake(beat, t, fighting)
    this.renderer.render(this.scene, this.camera)
    return true
  }

  /** Swap the corridor when the party reaches a floor with a different look. Built once per look. */
  private useTheme(id: ThemeId): void {
    if (this.corridor.theme.id === id) return
    let next = this.corridors.get(id)
    if (!next) {
      next = buildCorridor(THEMES[id])
      this.corridors.set(id, next)
    }
    this.scene.remove(this.corridor.group)
    this.scene.add(next.group)
    this.corridor = next
    this.renderer.setClearColor(next.theme.clear, 1)
    ;(this.scene.fog as Fog).color.setHex(next.theme.clear)
    for (const light of this.torches) light.color.setHex(next.theme.torchLight)
  }

  private syncHeroes(state: GameState, party: Party): void {
    const members = party.heroIds
      .map((id) => state.heroes.find((h) => h.id === id))
      .filter((h): h is Hero => Boolean(h && h.status !== 'dead'))
    const want = members.map((hero) => `${hero.id}|${figureKey(hero)}`).join(',')
    const have = this.heroes.map((slot) => `${slot.id}|${slot.key}`).join(',')
    if (want === have) return
    for (const slot of this.heroes) this.cast.remove(slot.holder)
    this.heroes = members.map((hero) => {
      const figure = makeFigure({ species: hero.species, seed: hero.seed, weapon: hero.weapon, armour: hero.armour, helm: hero.helm, offhand: hero.offhand, classId: hero.classId })
      const holder = new Group()
      holder.add(figure.root)
      this.cast.add(holder)
      return { id: hero.id, key: figureKey(hero), figure, holder, back: 0, slack: Infinity }
    })
    this.line()
    this.lastPeak = this.heroes.map(() => -1)
  }

  /**
   * Space the party along the corridor: P.spacing apart, or more when two neighbours are wide
   * enough to stand in each other (a sculpted stonebound is twice a goblin's width).
   */
  private line(): void {
    const P = L.party
    const box = new Box3()
    const size = new Vector3()
    const reach = this.heroes.map((slot) => {
      slot.figure.setStep(0, false)
      box.setFromObject(slot.figure.root).getSize(size)
      return (Math.max(size.x, size.z) / 2) * P.footprint
    })
    let back = 0
    this.heroes.forEach((slot, i) => {
      const gap = i > 0 ? Math.max(P.spacing, reach[i - 1] + reach[i]) : 0
      back += gap
      slot.back = back
      // How far this hero can step forward before it stands inside the one ahead.
      slot.slack = i > 0 ? Math.max(0.05, gap - (reach[i - 1] + reach[i]) * 0.75) : Infinity
    })
  }

  private syncFoes(beat: Beat): void {
    const key = `${beat.floor}:${beat.waveIndex}:${beat.foes.map((f) => f.id).join('+')}`
    if (key === this.floorKey) return
    this.floorKey = key
    for (const slot of this.foes) {
      this.cast.remove(slot.monster.root)
      slot.monster.dispose()
    }
    this.foes = beat.foes.map((foe) => {
      const monster = makeMonster(foe.id)
      this.cast.add(monster.root)
      return { key: foe.id, monster }
    })
    // Warm the next floor's models so the next wave does not pop in.
    const next = wavesFor(beat.floor + 1).flat() as MonsterId[]
    preloadMonsters([...new Set([...beat.foes.map((f) => f.id), ...next])])
  }

  private aimTorches(t: number): void {
    const offset = this.corridor.group.position.x
    const near = this.corridor.torchX
      .map((x) => x + offset)
      .sort((a, b) => Math.abs(a) - Math.abs(b))
    this.torches.forEach((light, i) => {
      const x = near[i] ?? 0
      light.position.set(x, this.corridor.torchY + 0.1, this.corridor.torchZ + 0.3)
      light.intensity = L.torch.power * (0.88 + Math.sin(t * 11 + i * 3) * 0.07 + Math.sin(t * 23 + i) * 0.05)
    })
  }

  private poseHeroes(beat: Beat, t: number, fighting: boolean, flaring: boolean, party: Party): void {
    const P = L.party
    const n = this.heroes.length
    const face = beat.homeward ? -Math.PI / 2 + P.turn : Math.PI / 2 - P.turn
    const dir = beat.homeward ? -1 : 1
    const walking = beat.walking && !flaring
    const carry = beat.homeward && (party.gold > 0 || party.loot.length > 0)
    this.heroes.forEach((slot, i) => {
      const x = (P.frontX - slot.back) * dir
      const z = (i % 2 ? -P.zigzag : P.zigzag * 0.3) + 0.15
      let lunge = 0
      let strike = 0
      if (fighting) {
        const cycle = frac(t / L.swing.period + i / Math.max(1, n))
        strike = cycle < 0.45 ? cycle / 0.45 : 0
        lunge = Math.min(slot.slack, Math.sin(strike * Math.PI) * L.swing.lunge * (i < 2 ? 1 : 0.4))
        // Count the strike once, at its peak, for the hit spark.
        const peakAt = Math.floor(t / L.swing.period + i / Math.max(1, n))
        if (i < 2 && strike >= L.swing.contact && this.lastPeak[i] !== peakAt) {
          this.lastPeak[i] = peakAt
          this.onHeroHit(i)
        }
      }
      // A foe's strike lands on the front hero.
      const foeCycle = frac(t / L.swing.foePeriod)
      const hitT = fighting && i === 0 && foeCycle > 0.45 && foeCycle < 0.7 ? (foeCycle - 0.45) / 0.25 : 0
      const hurt = hitT > 0 ? Math.sin(hitT * Math.PI) : 0
      if (hitT > 0.3) this.foeStrike(t)
      slot.holder.position.set(x + lunge - hurt * 0.1, 0, z)
      slot.holder.rotation.y = face
      const phase = walking ? t * 9 + i * 1.7 : t * 2 + i
      slot.figure.setStep(phase, walking)
      if (strike > 0) slot.figure.setPose('attack', strike)
      else if (hitT > 0) slot.figure.setPose('hit', hitT)
      else if (beat.mode === 'loot' && beat.loot < 0.6) slot.figure.setPose('cheer', frac(beat.loot * 2.5))
      else if (flaring && i === 0) slot.figure.setPose('block', 0.5)
      else slot.figure.setPose('none', 0)
      slot.figure.setGlow(t)
      slot.figure.setCarry(carry)
    })
    const lead = this.heroes[0]
    if (lead) this.lantern.position.set(lead.holder.position.x + 0.3 * dir, L.lantern.y, lead.holder.position.z + 0.6)
    this.lantern.intensity = this.heroes.length ? L.lantern.power * (0.94 + Math.sin(t * 7) * 0.04) : 0
  }

  /** Shrinks a crowded wave so the whole queue fits the corridor. 1 means no shrinking. */
  private foeFit(beat: Beat): number {
    const F = L.foes
    let total = 0
    beat.foes.forEach((foe, j) => {
      const reach = this.foes[j]?.monster.reach ?? 0.3
      const alive = 1 - Math.min(1, foe.fallen * 1.5)
      total += (reach * 2 + F.pad) * alive
    })
    return total <= F.budget ? 1 : Math.max(F.minFit, F.budget / total)
  }

  /**
   * Foes queue up front to back, each one a full body length behind the last,
   * so big ones never sink into each other. A falling foe gives up its place.
   * A crowded queue is scaled down to fit (see foeFit).
   */
  private foeX(beat: Beat, index: number): number {
    const F = L.foes
    const fit = this.foeFit(beat)
    let edge = F.engageX - F.front
    let x = edge
    for (let j = 0; j <= index; j++) {
      const reach = (this.foes[j]?.monster.reach ?? 0.3) * fit
      x = edge + reach
      const alive = 1 - Math.min(1, beat.foes[j].fallen * 1.5)
      edge += (reach * 2 + F.pad * fit) * alive
    }
    return x + beat.gap
  }



  private poseFoes(beat: Beat, t: number, fighting: boolean): void {
    const F = L.foes
    beat.foes.forEach((foe, i) => {
      const slot = this.foes[i]
      if (!slot) return
      const def = MONSTERS[foe.id]
      const m = slot.monster
      const inWater = def.gait === 'sway'
      const z = inWater ? (L.waterZ[0] + L.waterZ[1]) / 2 - 0.25 : (i % 2 ? -F.zigzag : F.zigzag * 0.3) + 0.15
      m.root.position.set(this.foeX(beat, i), inWater ? L.waterY - 0.05 : 0, z)
      m.root.rotation.y = -Math.PI / 2 + F.turn
      m.root.scale.setScalar(this.foeFit(beat))
      const foeCycle = frac(t / L.swing.foePeriod + i * 0.37)
      const strike = fighting && foe.engaged && foeCycle > 0.3 && foeCycle < 0.6 ? (foeCycle - 0.3) / 0.3 : 0
      const hurtAge = foe.engaged ? t - this.hurtAt : 99
      m.pose({
        time: t + i * 1.3,
        hp: foe.hp,
        fallen: foe.fallen,
        strike,
        hurt: hurtAge < 0.22 ? 1 - hurtAge / 0.22 : 0,
        showBar: beat.mode !== 'walk' || beat.gap < 2.5,
      })
    })
  }

  private hurtAt = -99
  private lastFoePeak = -1

  /** A boss's blows rattle the camera. */
  private shake(beat: Beat, t: number, fighting: boolean): void {
    const base = this.cameraBase
    let dx = 0
    let dy = 0
    if (fighting && beat.boss) {
      const cycle = frac(t / L.swing.foePeriod)
      if (cycle > 0.45 && cycle < 0.6) {
        const k = 1 - (cycle - 0.45) / 0.15
        dx = Math.sin(t * 90) * 0.06 * k
        dy = Math.cos(t * 77) * 0.04 * k
      }
    }
    this.camera.position.set(base.x + dx, base.y + dy, base.z)
  }

  private foeStrike(t: number): void {
    const peak = Math.floor(t / L.swing.foePeriod)
    if (peak === this.lastFoePeak) return
    this.lastFoePeak = peak
    const lead = this.heroes[0]
    if (!lead) return
    let spawned = 0
    for (const spark of this.sparks) {
      if (spark.life > 0) continue
      spark.mesh.visible = true
      spark.mesh.material = HURT_MAT
      spark.mesh.position.set(lead.holder.position.x + 0.2, 0.8, lead.holder.position.z + 0.2)
      const a = (spawned / 5) * Math.PI + Math.PI * 0.5
      spark.vx = Math.cos(a) * 1.4
      spark.vy = Math.sin(a) * 1.2 + 0.6
      spark.life = 0.28
      if (++spawned >= 5) break
    }
  }

  private onHeroHit(heroIndex: number): void {
    const beat = this.lastBeat
    if (!beat) return
    const index = beat.foes.findIndex((f) => f.engaged)
    if (index < 0) return
    this.hurtAt = this.lastDraw / 1000
    const x = this.foeX(beat, index) - 0.35
    const y = 0.55 + (heroIndex % 2) * 0.25
    let spawned = 0
    for (const spark of this.sparks) {
      if (spark.life > 0) continue
      spark.mesh.visible = true
      spark.mesh.material = SPARK_MAT
      spark.mesh.position.set(x, y, 0.3)
      const a = (spawned / 6) * Math.PI * 2 + heroIndex
      spark.vx = Math.cos(a) * 1.6
      spark.vy = Math.sin(a) * 1.6 + 0.8
      spark.life = 0.28
      if (++spawned >= 6) break
    }
  }

  private stepSparks(dt: number): void {
    for (const spark of this.sparks) {
      if (spark.life <= 0) continue
      spark.life -= dt
      spark.vy -= 6 * dt
      spark.mesh.position.x += spark.vx * dt
      spark.mesh.position.y += spark.vy * dt
      spark.mesh.scale.setScalar(Math.max(0.01, spark.life / 0.28))
      if (spark.life <= 0) spark.mesh.visible = false
    }
  }

  private poseCoins(beat: Beat): void {
    const show = beat.mode === 'loot' && beat.foes.length > 0
    const fromX = show ? this.foeX(beat, beat.foes.length - 1) : 0
    const toX = L.party.frontX
    this.coins.forEach((coin, i) => {
      if (!show) {
        coin.visible = false
        return
      }
      const delay = (i / this.coins.length) * 0.35
      const k = Math.min(1, Math.max(0, (beat.loot - delay) / 0.55))
      coin.visible = k > 0 && k < 1
      const spread = ((i * 37) % 11) / 11 - 0.5
      coin.position.set(fromX + (toX - fromX) * k + spread * 0.2, 0.3 + Math.sin(k * Math.PI) * (1 + spread * 0.4), 0.2 + spread * 0.3)
      coin.rotation.y = k * 12 + i
    })
  }

  private poseFlare(on: boolean, t: number): void {
    this.flareStick.visible = on
    const lead = this.heroes[0]
    if (!on || !lead) {
      this.flareLight.intensity = 0
      return
    }
    const k = frac(t / 1.6)
    const x = lead.holder.position.x - 0.2
    this.flareStick.position.set(x, 1.4 + k * 1.6, 0.1)
    this.flareStick.rotation.z = t * 6
    this.flareLight.position.copy(this.flareStick.position)
    this.flareLight.intensity = L.flare.power * (0.6 + Math.sin(t * 18) * 0.15) * (1 - k * 0.5)
  }
}
