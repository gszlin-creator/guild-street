import { BoxGeometry, Color, Group, Mesh, MeshBasicMaterial, MeshToonMaterial, type Object3D } from 'three'
import { MONSTERS, type MonsterId } from '../../data/monsters'
import { buildCreature, hasSculpt } from './creatures'
import { instantiateRig, modelState, requestModel } from '../modelFiles'
import { DUNGEON_LOOK as L } from './look'

const BAR_GEO = new BoxGeometry(1, 1, 1)
const BAR_BACK = new MeshBasicMaterial({ color: 0x1a0e0c, toneMapped: false })
const BAR_FILL = new MeshBasicMaterial({ color: 0xe04a38, toneMapped: false })
const BAR_BOSS = new MeshBasicMaterial({ color: 0xf0b040, toneMapped: false })
const FLASH = new Color(0xffd8b0)
const BLACK = new Color(0x000000)

export interface MonsterPose {
  /** Seconds, for idle motion. */
  time: number
  hp: number
  fallen: number
  /** 0 to 1 through its own strike, 0 when not striking. */
  strike: number
  /** 0 to 1, how hard it was just hit. */
  hurt: number
  showBar: boolean
}

export interface Monster {
  id: MonsterId
  /** Place and turn this. */
  root: Group
  /** Model height in world units, once loaded. */
  height: number
  /** Half its length front to back, so big ones stand further off. */
  reach: number
  pose(p: MonsterPose): void
  dispose(): void
}

export function preloadMonsters(ids: MonsterId[]): void {
  for (const id of ids) {
    const file = MONSTERS[id].file
    if (modelState(file) === 'idle') requestModel(file)
  }
}

export function makeMonster(id: MonsterId): Monster {
  const def = MONSTERS[id]
  const root = new Group()
  const fall = new Group()
  const body = new Group()
  root.add(fall)
  fall.add(body)
  const back = new Mesh(BAR_GEO, BAR_BACK)
  const fill = new Mesh(BAR_GEO, def.toughness >= 3 ? BAR_BOSS : BAR_FILL)
  const bar = new Group()
  bar.add(back, fill)
  root.add(bar)
  back.scale.set(L.bar.width + 0.04, L.bar.height + 0.04, 0.02)
  fill.position.z = 0.015
  fill.scale.set(L.bar.width, L.bar.height, 0.02)

  let joints: Record<string, Group> = {}
  let mats: MeshToonMaterial[] = []
  let height = 0.8
  let reach = 0.3
  let built = false
  const sculpted0 = hasSculpt(id)
  const voxel = L.voxel * def.scale

  const tryBuild = (): void => {
    if (built) return
    if (hasSculpt(id)) {
      const creature = buildCreature(id)
      if (creature) {
        built = true
        const [w, d, h] = creature.size
        const holder = new Group()
        holder.scale.setScalar(def.scale)
        holder.add(creature.body)
        body.add(holder)
        joints = creature.joints
        height = h * def.scale
        const turn = Math.abs(Math.sin(L.foes.turn))
        reach = (w * turn + d * Math.sqrt(1 - turn * turn)) * def.scale * 0.5
        return
      }
    }
    const rig = instantiateRig(def.file)
    if (!rig) {
      if (modelState(def.file) === 'missing') built = true
      return
    }
    built = true
    const [sx, sy, sz] = rig.size
    rig.base.scale.setScalar(voxel)
    rig.base.position.set(-sx * voxel * 0.5, 0, -sz * voxel * 0.5)
    body.add(rig.base)
    joints = rig.joints
    height = sy * voxel
    // Half its extent along the corridor, as turned toward the party: width and depth both count.
    const turn = Math.abs(Math.sin(L.foes.turn))
    reach = (sx * turn + sz * Math.sqrt(1 - turn * turn)) * voxel * 0.5
    mats = []
    rig.base.traverse((node: Object3D) => {
      const mat = (node as Mesh).material
      if (mat instanceof MeshToonMaterial) mats.push(mat)
    })
  }
  tryBuild()

  const monster: Monster = {
    id,
    root,
    get height() {
      return height
    },
    get reach() {
      return reach
    },
    pose(p) {
      tryBuild()
      const t = p.time
      const s = p.strike > 0 ? Math.sin(p.strike * Math.PI) : 0
      body.position.set(0, def.hover ?? 0, 0)
      body.rotation.set(0, 0, 0)
      body.scale.set(1, 1, 1)
      switch (def.gait) {
        case 'scurry':
          body.position.y += Math.abs(Math.sin(t * 9)) * 0.03
          body.position.z += s * 0.35
          if (joints.tail) joints.tail.rotation.y = Math.sin(t * 5) * 0.5
          if (joints.head) joints.head.rotation.x = -s * 0.5 + Math.sin(t * 7) * 0.05
          break
        case 'hop': {
          const squash = Math.sin(t * 3.2) * 0.07 - s * 0.18
          body.scale.set(1 - squash * 0.6, 1 + squash, 1 - squash * 0.6)
          body.position.y += s * 0.25
          body.position.z += s * 0.3
          break
        }
        case 'stride':
          if (joints.armR) joints.armR.rotation.x = -s * 2.1 + Math.sin(t * 1.6) * 0.08
          if (joints.armL) joints.armL.rotation.x = Math.sin(t * 1.6 + 1) * 0.12
          if (joints.head) joints.head.rotation.z = Math.sin(t * 0.9) * 0.08
          body.rotation.x = s * 0.15
          body.position.z += s * 0.18
          break
        case 'lurk':
          if (joints.lid) joints.lid.rotation.x = -(0.25 + Math.max(0, Math.sin(t * 2.4)) * 0.25 + s * 0.6)
          body.position.y += Math.abs(Math.sin(t * 2.4)) * 0.02 + s * 0.12
          body.position.z += s * 0.25
          break
        case 'sway':
          body.rotation.z = Math.sin(t * 1.4) * 0.08
          body.rotation.x = Math.sin(t * 1.1) * 0.06 + s * 0.35
          if (joints.head) joints.head.rotation.x = s * 0.5 + Math.sin(t * 2.2) * 0.06
          break
        case 'float':
          body.position.y += Math.sin(t * 2) * 0.08
          body.rotation.y = Math.sin(t * 0.8) * 0.3
          body.position.z += s * 0.35
          body.scale.setScalar(1 + Math.sin(t * 6) * 0.03)
          break
        case 'loom':
          body.scale.set(1 + Math.sin(t * 1.3) * 0.02, 1 + Math.sin(t * 1.3 + 1) * 0.025, 1)
          if (joints.armR) joints.armR.rotation.x = -s * 1.6
          if (joints.head) joints.head.rotation.x = Math.sin(t * 0.7) * 0.06 - s * 0.15
          body.rotation.x = s * 0.12
          body.position.z += s * 0.15
          break
      }
      // Knocked back a little when hit, and a white flash.
      body.position.z -= p.hurt * 0.12
      if (sculpted0) body.scale.multiplyScalar(1 + p.hurt * 0.06)
      for (const mat of mats) mat.emissive.copy(p.hurt > 0.05 ? FLASH : BLACK).multiplyScalar(p.hurt * 0.2)
      // The fall: tip away from the party, sink, and shrink out.
      const f = p.fallen
      fall.rotation.x = -f * 1.25
      fall.position.y = -Math.max(0, f - 0.5) * 0.6
      const fade = f > 0.75 ? Math.max(0.001, 1 - (f - 0.75) * 4) : 1
      fall.scale.setScalar(fade)
      root.visible = f < 1

      bar.visible = p.showBar && p.hp > 0
      bar.position.set(0, height + (def.hover ?? 0) + L.bar.lift, 0)
      bar.rotation.y = -root.rotation.y
      fill.scale.x = Math.max(0.0001, L.bar.width * p.hp)
      fill.position.x = -(L.bar.width * (1 - p.hp)) / 2
    },
    dispose() {
      root.traverse((node: Object3D) => {
        const mesh = node as Mesh
        if (mesh.isMesh && mesh.geometry !== BAR_GEO) {
          mesh.geometry.dispose()
          const mat = mesh.material
          if (mat !== BAR_BACK && mat !== BAR_FILL && mat !== BAR_BOSS && !Array.isArray(mat)) mat.dispose()
        }
      })
    },
  }
  return monster
}
