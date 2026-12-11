import { ACESFilmicToneMapping, BoxGeometry, Color, DirectionalLight, HemisphereLight, Mesh, PerspectiveCamera, PointLight, Scene, SRGBColorSpace, WebGLRenderer } from 'three'
import { MONSTERS, type MonsterId } from '../../data/monsters'
import { material } from '../blocks'
import { makeFigure } from '../figures'
import { gearForSlot, tierOf, type ItemId } from '../../data/items'
import type { SpeciesId } from '../../data/species'
import { RENDER } from '../config'
import { buildMock } from './creatures2'
import { makeMonster, preloadMonsters, type Monster } from './monsters'

/**
 * A line-up of every dungeon monster, for checking the models against docs/ART-STYLE.md.
 * Open it with `?monsters` (add `&strike=1` to loop the strike clip, `&spin=0` for a fixed 3/4 view,
 * `&only=rat,king` to pick some).
 */
export function startMonsterGallery(root: HTMLElement): void {
  const params = new URLSearchParams(location.search)
  const spin = params.get('spin') !== '0'
  const striking = params.get('strike') === '1'
  const only = params.get('only')?.split(',')
  const ids = (Object.keys(MONSTERS) as MonsterId[]).filter((id) => !only || only.includes(id))
  root.innerHTML = ''
  root.style.cssText = 'position:fixed;inset:0;background:#141a24;'
  const renderer = new WebGLRenderer({ antialias: true, preserveDrawingBuffer: true })
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio))
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.outputColorSpace = SRGBColorSpace
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.95
  renderer.domElement.dataset.testid = 'gallery-canvas'
  root.append(renderer.domElement)

  const scene = new Scene()
  scene.background = new Color(0x141a24)
  const card = RENDER.portrait
  scene.add(new HemisphereLight(card.hemiSky, card.hemiGround, card.hemi))
  const sun = new DirectionalLight(card.sun, card.sunPower)
  sun.position.set(-2, 4, 3)
  scene.add(sun)
  const lamp = new PointLight(card.lamp, card.lampPower, 14, 2)
  lamp.position.set(0, 3, 3)
  scene.add(lamp)

  const perRow = Math.min(ids.length, 5)
  const rowCount = Math.ceil(ids.length / perRow)
  const gap = 2.5
  const floor = new Mesh(new BoxGeometry(perRow * gap + 2, 0.1, rowCount * 3 + 2), material({ color: 0x3a3028, roughness: 0.9 }))
  floor.position.y = -0.05
  scene.add(floor)
  preloadMonsters(ids)

  const mock = params.get('v') === '2'
  const monsters: Monster[] = ids.map((id, i) => {
    const m = makeMonster(id)
    const alt = mock ? buildMock(id) : null
    if (alt) {
      // Silhouette mocks stand in for the model: static, same placement and framing.
      m.root.clear()
      m.root.add(alt.body)
      Object.defineProperty(m, 'height', { value: alt.size[2] * (MONSTERS[id].scale > 1.2 ? 1 : 1) })
      Object.defineProperty(m, 'reach', { value: alt.size[1] / 2 })
      m.pose = (): void => undefined
    }
    const col = i % perRow
    const row = Math.floor(i / perRow)
    m.root.position.set((col - (perRow - 1) / 2) * gap, 0, (row - (rowCount - 1) / 2) * 3)
    scene.add(m.root)
    return m
  })

  const camera = new PerspectiveCamera(32, window.innerWidth / window.innerHeight, 0.1, 80)
  camera.position.set(0, 4.6 + rowCount * 0.4, perRow * 1.5 + rowCount * 1.6 + 2)
  camera.lookAt(0, 0.9, 0)

  if (monsters.length === 1) {
    // One monster, framed on its own for the review sheets.
    const m = monsters[0]
    m.root.position.set(0, 0, 0)
    const size = Math.max(m.height, m.reach * 2, 0.6)
    camera.position.set(0, size * 0.55 + 0.2, size * 2.6 + 1.2)
    camera.lookAt(0, size * 0.45, 0)
    floor.scale.set(0.2, 1, 0.5)
    // `&hero=goblin` stands a kitted hero beside it, for like-for-like detail comparisons.
    const hero = params.get('hero')
    if (hero) {
      const kit = (slot: 'weapon' | 'armour' | 'helm' | 'offhand'): ItemId | null => gearForSlot(slot).find((id) => tierOf(id) === 3) ?? null
      const fig = makeFigure({ species: hero as SpeciesId, seed: 7, weapon: kit('weapon'), armour: kit('armour'), helm: kit('helm'), offhand: kit('offhand'), classId: 'striker' })
      fig.root.position.set(-size * 0.75 - 0.3, 0, 0.2)
      fig.root.rotation.y = 0.35
      scene.add(fig.root)
      camera.position.x = -size * 0.3
      floor.scale.set(0.4, 1, 0.5)
    }
  }

  let frames = 0
  function frame(now: number): void {
    const t = now / 1000
    monsters.forEach((m, i) => {
      const cycle = (t / 1.6 + i * 0.13) % 1
      m.root.rotation.y = spin ? Math.sin(t / 1.8 + i) * 0.7 : 0.35
      m.pose({ time: t + i, hp: 1, fallen: 0, strike: striking && cycle < 0.5 ? cycle / 0.5 : 0, hurt: 0, showBar: false })
    })
    renderer.render(scene, camera)
    frames += 1
    renderer.domElement.dataset.frames = String(frames)
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
  window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight)
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
  })
}
