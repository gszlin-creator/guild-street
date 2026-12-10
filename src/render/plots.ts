import { CanvasTexture, Group, Mesh, PlaneGeometry, SRGBColorSpace } from 'three'
import { toonMaterial } from './toon'
import { RUN } from '../data/balance'
import type { BuildingId } from '../data/buildings'
import type { GameState } from '../sim/types'
import { U, stampGroup } from './blocks'
import { FOOT, PLOTS, buildingModel, scaffoldModel } from './buildings'
import { RENDER } from './config'
import { BUILDING_VOX, instantiate } from './modelFiles'

export interface PlotNode {
  model: Group
  scaffold: Group
}

export interface PlacedLamp {
  x: number
  y: number
  z: number
  color: number
  intensity: number
  distance: number
}

/** One frame of the plots: authored .vox when it has loaded, otherwise the procedural fallback. */
export function assemblePlots(
  world: Group,
  state: GameState,
  night: boolean,
  winter: boolean,
): { roots: Map<BuildingId, PlotNode>; lamps: PlacedLamp[] } {
  const roots = new Map<BuildingId, PlotNode>()
  const lamps: PlacedLamp[] = []
  for (const plot of PLOTS) {
    const built = state.buildings[plot.id]
    const rising = built.upgradingTo > 0
    const level = rising ? built.upgradingTo : built.level
    const model = buildingModel(plot.id, level, night, winter)
    const group = new Group()
    group.position.x = plot.x
    const authored = placeAuthored(plot.id, level)
    group.add(authored ?? stampGroup(model.stamps))
    const scaffold = stampGroup(scaffoldModel(plot.id).stamps)
    scaffold.position.x = plot.x
    scaffold.visible = rising
    world.add(group, scaffold)
    roots.set(plot.id, { model: group, scaffold })
    if (authored) {
      const lamp = RENDER.authoredLamp
      lamps.push({
        x: plot.x + FOOT[plot.id].w * U * lamp.xScale,
        y: lamp.y,
        z: lamp.z,
        color: lamp.color,
        intensity: lamp.intensity,
        distance: lamp.distance,
      })
    } else {
      for (const lamp of model.lamps) {
        lamps.push({
          x: plot.x + lamp.x * U,
          y: lamp.y * U,
          z: lamp.z * U + RENDER.lanternOut,
          color: lamp.color,
          intensity: lamp.intensity,
          distance: lamp.distance,
        })
      }
    }
    if (plot.id === 'tavern' && level > 0) world.add(signMesh(state.innName, plot.x))
  }
  return { roots, lamps }
}

export function raisePlots(roots: Map<BuildingId, PlotNode>, state: GameState): void {
  for (const plot of PLOTS) {
    const node = roots.get(plot.id)
    if (!node) continue
    const built = state.buildings[plot.id]
    if (built.upgradingTo > 0) {
      const remain = Math.max(0, built.upgradeDoneAt - state.timeMs)
      const t = 1 - Math.min(1, remain / RUN.upgradeMs)
      node.model.scale.y = RENDER.scaffold.min + RENDER.scaffold.span * t
      node.scaffold.visible = true
    } else {
      node.model.scale.y = 1
      node.scaffold.visible = false
    }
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

function signMesh(name: string, plotX: number): Mesh {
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
  const spec = RENDER.sign
  const mesh = new Mesh(
    new PlaneGeometry(spec.width, spec.height),
    toonMaterial({ map: texture }),
  )
  mesh.position.set(plotX + spec.x, spec.y, spec.z)
  return mesh
}
