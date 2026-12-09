import {
  ACESFilmicToneMapping,
  DirectionalLight,
  HemisphereLight,
  PerspectiveCamera,
  PointLight,
  Scene,
  SRGBColorSpace,
  WebGLRenderer,
} from 'three'
import type { Hero } from '../sim/types'
import { makeFigure } from './figures'
import { modelEpoch } from './modelFiles'

const cache = new Map<string, HTMLCanvasElement>()
let renderer: WebGLRenderer | null = null
let scene: Scene | null = null
let camera: PerspectiveCamera | null = null

function stage(): { renderer: WebGLRenderer; scene: Scene; camera: PerspectiveCamera } {
  if (renderer && scene && camera) return { renderer, scene, camera }
  renderer = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true })
  renderer.setPixelRatio(1)
  renderer.setSize(320, 420, false)
  renderer.setClearColor(0x000000, 0)
  renderer.outputColorSpace = SRGBColorSpace
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.15
  scene = new Scene()
  camera = new PerspectiveCamera(30, 320 / 420, 0.05, 20)
  const hemi = new HemisphereLight(0xc5d4e8, 0x3a2a22, 0.7)
  const sun = new DirectionalLight(0xffe0c0, 1.7)
  sun.position.set(-2, 4, 3)
  const lamp = new PointLight(0xffb060, 8, 8, 2)
  lamp.position.set(1.2, 1.4, 2)
  scene.add(hemi, sun, lamp)
  return { renderer, scene, camera }
}

/** A still of the same voxel figure the street uses, for the hero card. */
export function portrait(hero: Pick<Hero, 'species' | 'seed' | 'weapon' | 'armour' | 'classId'>, full: boolean): HTMLCanvasElement {
  const key = `${hero.species}:${hero.seed % 17}:${hero.weapon ?? ''}:${hero.armour ?? ''}:${hero.classId}:${full ? 'f' : 'b'}:${modelEpoch()}`
  const hit = cache.get(key)
  if (hit) return hit
  const view = stage()
  const figure = makeFigure({
    species: hero.species,
    seed: hero.seed,
    weapon: hero.weapon,
    armour: hero.armour,
    classId: hero.classId,
  })
  figure.setStep(0.4, false)
  view.scene.add(figure.root)
  view.camera.position.set(0.7, full ? 1.35 : 1.7, full ? 4.8 : 3.1)
  view.camera.lookAt(0, full ? 1.05 : 1.25, 0)
  view.renderer.render(view.scene, view.camera)
  view.scene.remove(figure.root)
  const canvas = document.createElement('canvas')
  canvas.width = 320
  canvas.height = 420
  canvas.getContext('2d')?.drawImage(view.renderer.domElement, 0, 0)
  cache.set(key, canvas)
  return canvas
}
