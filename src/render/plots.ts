import { hd } from './kesh/art'
import { house } from './kesh/houses'
import { CanvasTexture, Group, Mesh, PlaneGeometry, SRGBColorSpace } from 'three'
import { toonMaterial } from './toon'
import { RUN } from '../data/balance'
import type { BuildingId } from '../data/buildings'
import type { GameState } from '../sim/types'
import { U, stampGroup } from './blocks'
import { PLOTS, buildingLamps, placeholderModel, plotModel, scaffoldModel } from './buildings'
import { RENDER } from './config'
import { archModel, archOn } from './arch'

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

/** The plots: the baked model once it has loaded, an empty plot at level 0, a plain block placeholder until then. */
export function assemblePlots(
  world: Group,
  state: GameState,
): { roots: Map<BuildingId, PlotNode>; lamps: PlacedLamp[] } {
  const roots = new Map<BuildingId, PlotNode>()
  const lamps: PlacedLamp[] = []
  for (const plot of PLOTS) {
    const built = state.buildings[plot.id]
    const rising = built.upgradingTo > 0
    const level = rising ? built.upgradingTo : built.level
    const group = new Group()
    group.position.set(plot.x, 0, -RENDER.yard.setBack)
    const arch = !hd && archOn() ? archModel(plot.id, level) : null
    if (hd && level > 0) group.add(house(plot.id, level, plot.w))
    else if (arch) {
      // Baked buildings are drawn in world units; fit the plot's width.
      const k = Math.min(1, plot.w / arch.width)
      arch.group.scale.setScalar(k)
      arch.group.position.x = arch.offset * k
      group.add(arch.group)
    } else group.add(stampGroup((level > 0 ? placeholderModel(plot.id) : plotModel(plot.id)).stamps))
    const scaffold = stampGroup(scaffoldModel(plot.id).stamps)
    scaffold.position.set(plot.x, 0, -RENDER.yard.setBack)
    scaffold.visible = rising
    world.add(group, scaffold)
    roots.set(plot.id, { model: group, scaffold })
    for (const lamp of buildingLamps(plot.id, level)) {
      lamps.push({
        x: plot.x + lamp.x * U,
        y: lamp.y * U,
        z: lamp.z * U + RENDER.lanternOut - RENDER.yard.setBack,
        color: lamp.color,
        intensity: lamp.intensity,
        distance: lamp.distance,
      })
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
  mesh.position.set(plotX + spec.x, spec.y, spec.z - RENDER.yard.setBack)
  return mesh
}
