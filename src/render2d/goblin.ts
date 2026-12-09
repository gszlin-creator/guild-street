/** Squat goblin, about three heads tall. Origin at the hip, +y down. */

export type PartName = 'legFar' | 'legNear' | 'armFar' | 'torso' | 'armNear' | 'head' | 'headGrin' | 'knife' | 'shield' | 'helmet'

export interface Bone {
  part: PartName
  x: number
  y: number
  rot: number
  pivotX: number
  pivotY: number
  socket?: 'handR' | 'handL' | 'head'
}

export type GoblinMode = 'idle' | 'walk' | 'attack'

const TORSO = 22

export function poseGoblin(phase: number, mode: GoblinMode, faceRight: boolean): Bone[] {
  const walk = mode === 'walk'
  const attack = mode === 'attack'
  const swing = walk || attack ? Math.sin(phase) : 0
  const bob = walk ? Math.abs(Math.sin(phase * 2)) * 1.6 : Math.sin(phase * 0.4) * 0.7
  const squash = walk ? 1 - Math.abs(Math.sin(phase * 2)) * 0.06 : 1
  const twitch = !walk && Math.sin(phase * 0.17) > 0.93 ? 0.4 : 0
  const sign = faceRight ? 1 : -1
  const hip = -17 - bob
  const shoulderY = hip - Math.round(TORSO * squash) + 4
  const headLag = (walk ? -swing * 0.22 : twitch) * sign

  const bones: Bone[] = [
    bone('armFar', -2 * sign, shoulderY, (walk ? -swing * 0.8 : Math.sin(phase * 0.3) * 0.06) * sign, 0.5, 0.08),
    bone('legFar', -1 * sign, hip + 1, (walk ? -swing * 0.5 : 0) * sign, 0.55, 0),
    bone('torso', 0, hip, (walk ? swing * 0.04 : 0) * sign, 0.5, 1),
    bone('legNear', 2 * sign, hip + 1, (walk ? swing * 0.5 : 0.04) * sign, 0.45, 0),
    bone('armNear', 3 * sign, shoulderY + 1, (attack ? -1.2 + Math.sin(phase * 2) * 0.35 : walk ? swing * 0.8 : -Math.sin(phase * 0.3) * 0.05) * sign, 0.4, 0.08),
    bone(attack ? 'headGrin' : 'head', headLag * 3, shoulderY + 2, headLag, 0.55, 1),
  ]
  const handR = bones.find((item) => item.part === 'armNear')
  const handL = bones.find((item) => item.part === 'armFar')
  const head = bones.find((item) => item.part === 'head' || item.part === 'headGrin')
  if (handR) {
    handR.socket = 'handR'
    bones.push(gear('knife', handR.x + 3 * sign, handR.y + 14, handR.rot, 'handR'))
  }
  if (handL) {
    handL.socket = 'handL'
    bones.push(gear('shield', handL.x - 1 * sign, handL.y + 12, 0, 'handL'))
  }
  if (head) {
    head.socket = 'head'
    bones.push(gear('helmet', head.x, head.y - 4, 0, 'head'))
  }
  return bones
}

function bone(part: PartName, x: number, y: number, rot: number, pivotX: number, pivotY: number): Bone {
  return { part, x: Math.round(x), y: Math.round(y), rot, pivotX, pivotY }
}

function gear(part: 'knife' | 'shield' | 'helmet', x: number, y: number, rot: number, socket: 'handR' | 'handL' | 'head'): Bone {
  return { part, x: Math.round(x), y: Math.round(y), rot, pivotX: 0.5, pivotY: 0.1, socket }
}
