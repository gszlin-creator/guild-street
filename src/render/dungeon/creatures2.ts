import { Group } from 'three'
import { capsule, ellipsoid, rbox, sculpt, type Field, type V3 } from '../sculpt'
import { eyeSlit } from '../sculpt'
import { eyesAt, sh, speckle, union, type Creature, type Shape } from './creatures'

/**
 * MOCK: silhouette-first monsters (docs/ART-STYLE.md, Monsters). Where heroes are soft and round, these are
 * angular and hard-edged: gaunt, elongated, hunched, spiked, asymmetric, one clear shape each.
 * Static poses only, for the old-vs-new review in `?monsters&v=2`.
 */

const smooth = (a: number, b: number, x: number): number => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

function min3(...n: number[]): number {
  return Math.min(...n)
}

// ------------------------------------------------------------------ rat: a starved, arched, spiny hunter

const RAT = { fur: 0x9a8268, dark: 0x5e4a3a, bone: 0xcbbfa0, mange: 0xb86a68, eye: 0xff5030, tooth: 0xeee2bc, claw: 0xd8ccae }

function rat(): Creature {
  const body = new Group()
  const field: Field = (p) => {
    const shapes: Shape[] = []
    // A narrow arched trunk: rump, high spine, shoulders dropping to the head.
    const spine: V3[] = [[0, 0.3, -0.42], [0, 0.4, -0.12], [0, 0.42, 0.1], [0, 0.3, 0.3]]
    const rs = [0.1, 0.095, 0.095, 0.08]
    let trunk = 1
    for (let i = 0; i < 3; i++) trunk = Math.min(trunk, capsule(p, spine[i], spine[i + 1], rs[i], rs[i + 1], [0.8, 1, 1])[0])
    const ribBand = Math.floor((p[2] + 0.2) * 22) % 2 === 0 && p[1] < 0.38 && Math.abs(p[0]) > 0.05
    shapes.push(sh(trunk, ribBand ? RAT.dark : speckle(p, 30) > 0.84 ? RAT.mange : RAT.fur))
    // A comb of spines along the back.
    for (let i = 0; i < 8; i++) {
      const z = -0.4 + i * 0.1
      const y = 0.36 + 0.07 * Math.sin((i / 7) * Math.PI)
      shapes.push(sh(capsule(p, [0, y + 0.04, z], [0, y + 0.17, z - 0.07], 0.022, 0.003)[0], RAT.bone))
    }
    // Long thin legs with hooked toes: fore pair reaching, hind pair crouched.
    for (const sx of [-1, 1]) {
      const a = capsule(p, [sx * 0.07, 0.3, 0.22], [sx * 0.11, 0.16, 0.36], 0.028, 0.02)[0]
      const b = capsule(p, [sx * 0.11, 0.16, 0.36], [sx * 0.1, 0.0, 0.42], 0.02, 0.014)[0]
      const c = capsule(p, [sx * 0.1, 0.0, 0.42], [sx * 0.1, 0.0, 0.52], 0.012, 0.003)[0]
      const h1 = capsule(p, [sx * 0.09, 0.3, -0.36], [sx * 0.16, 0.2, -0.5], 0.05, 0.025)[0]
      const h2 = capsule(p, [sx * 0.16, 0.2, -0.5], [sx * 0.12, 0.0, -0.4], 0.025, 0.015)[0]
      const h3 = capsule(p, [sx * 0.12, 0.0, -0.4], [sx * 0.12, 0.0, -0.3], 0.013, 0.003)[0]
      shapes.push(sh(min3(a, b), RAT.fur), sh(min3(c, h3), RAT.claw), sh(min3(h1, h2), RAT.fur))
    }
    // Whip tail.
    const t1 = capsule(p, [0, 0.3, -0.5], [0.0, 0.14, -0.95], 0.03, 0.014)[0]
    const t2 = capsule(p, [0, 0.14, -0.95], [0.12, 0.28, -1.4], 0.014, 0.006)[0]
    shapes.push(sh(min3(t1, t2), RAT.mange))
    const [d, c] = union(0.025, ...shapes)
    return [d, c]
  }
  body.add(sculpt('v2:rat:body', field, [-0.35, -0.02, -1.5], [0.35, 0.75, 0.6]))
  const head: Field = (p) => {
    const shapes: Shape[] = []
    shapes.push(sh(capsule(p, [0, 0.33, 0.3], [0, 0.22, 0.72], 0.095, 0.012, [0.75, 1, 1])[0], RAT.fur))
    // Lower jaw hanging open.
    shapes.push(sh(capsule(p, [0, 0.24, 0.34], [0, 0.1, 0.6], 0.045, 0.01, [0.8, 1, 1])[0], RAT.mange))
    // Needle fangs, top and bottom.
    for (const sx of [-1, 1]) {
      shapes.push(sh(capsule(p, [sx * 0.03, 0.22, 0.58], [sx * 0.035, 0.1, 0.6], 0.011, 0.002)[0], RAT.tooth))
      shapes.push(sh(capsule(p, [sx * 0.025, 0.13, 0.52], [sx * 0.03, 0.22, 0.54], 0.009, 0.002)[0], RAT.tooth))
    }
    // Ragged tall ears, one torn.
    shapes.push(sh(capsule(p, [-0.07, 0.4, 0.28], [-0.12, 0.62, 0.18], 0.04, 0.004, [1, 1, 0.3])[0], RAT.dark))
    shapes.push(sh(capsule(p, [0.07, 0.4, 0.28], [0.1, 0.52, 0.2], 0.035, 0.004, [1, 1, 0.3])[0], RAT.dark))
    const [d, c0] = union(0.02, ...shapes)
    const c = eyesAt(p, d, c0, 0.37, 0.075, 0.34, (ex, ey, side) => eyeSlit(ex, ey, side, RAT.eye, RAT.dark, 0.9))
    return [d, c]
  }
  body.add(sculpt('v2:rat:head', head, [-0.2, 0.0, 0.15], [0.2, 0.75, 0.85]))
  body.position.z = 0.35
  return { body, joints: {}, size: [0.5, 1.3, 0.7] }
}

// ------------------------------------------------------------------ acolyte: a tall stooped husk in a ragged cowl

const ACO = { robe: 0x5a8480, dark: 0x34504e, barn: 0xe6dcc0, skin: 0x8aa89a, glow: 0xffc050, hollow: 0x0c1414, brass: 0xc89a3c, rust: 0x8a5a30 }

function acolyte(): Creature {
  const body = new Group()
  const field: Field = (p0) => {
    // Stoop: everything above the knees leans forward.
    const p: V3 = [p0[0], p0[1], p0[2] - 0.3 * smooth(0.5, 1.6, p0[1])]
    const shapes: Shape[] = []
    const w = 0.34 - 0.18 * Math.min(1, p[1] / 1.4)
    const hem = 0.2 * Math.abs(Math.sin(p[0] * 17 + 0.6)) + 0.03
    let robe = Math.max(Math.abs(p[0]) - w, Math.abs(p[2]) - 0.17, Math.abs(p[1] - 0.78) - 0.78, hem - p[1]) - 0.0
    robe -= 0.01
    shapes.push(sh(robe, speckle(p, 28) > 0.86 ? ACO.dark : ACO.robe))
    // Shoulders: sharp and uneven, right one hiked.
    shapes.push(sh(rbox(p, [-0.14, 1.34, -0.04], [0.16, 0.055, 0.13], 0.025), ACO.robe))
    shapes.push(sh(rbox(p, [0.17, 1.42, -0.04], [0.14, 0.06, 0.12], 0.025), ACO.robe))
    // Hood: a long beak of cloth thrust forward, with a tail hanging behind.
    shapes.push(sh(capsule(p, [0, 1.5, -0.02], [0, 1.44, 0.42], 0.14, 0.012, [0.8, 1, 1])[0], ACO.robe))
    shapes.push(sh(capsule(p, [0, 1.5, -0.06], [0, 1.1, -0.34], 0.12, 0.01, [0.8, 1, 1])[0], ACO.dark))
    // Barnacle spines grown out of the back.
    for (const [x, y, z] of [[-0.14, 1.25, -0.14], [0.1, 1.15, -0.16], [0.0, 1.38, -0.12], [-0.08, 0.95, -0.17], [0.15, 1.3, -0.14]] as const) {
      shapes.push(sh(capsule(p, [x, y, z], [x * 1.4, y + 0.1, z - 0.26], 0.05, 0.004)[0], ACO.barn))
    }
    // The long right arm and the censer; the left arm hangs nearly to the floor, clawed.
    shapes.push(sh(capsule(p, [0.24, 1.36, 0], [0.34, 0.8, 0.22], 0.05, 0.034)[0], ACO.robe))
    shapes.push(sh(capsule(p, [0.34, 0.8, 0.22], [0.3, 0.45, 0.42], 0.034, 0.028)[0], ACO.skin))
    shapes.push(sh(capsule(p, [0.3, 0.45, 0.42], [0.3, 0.12, 0.44], 0.01, 0.01)[0], ACO.rust))
    shapes.push(sh(ellipsoid(p, [0.3, 0.07, 0.44], [0.07, 0.07, 0.07]), ACO.brass))
    shapes.push(sh(capsule(p, [-0.24, 1.32, 0], [-0.42, 0.7, 0.14], 0.05, 0.03)[0], ACO.robe))
    shapes.push(sh(capsule(p, [-0.42, 0.7, 0.14], [-0.44, 0.1, 0.22], 0.03, 0.02)[0], ACO.skin))
    for (const dx of [-0.05, 0, 0.05]) shapes.push(sh(capsule(p, [-0.44 + dx, 0.1, 0.22], [-0.46 + dx * 2, -0.0, 0.4], 0.012, 0.002)[0], ACO.barn))
    const [d, c0] = union(0.02, ...shapes)
    let c = c0
    // The hollow under the beak, with two small hard eyes.
    if (d < 0.014 && p[2] > 0.1 && p[1] > 1.3 && p[1] < 1.5 && Math.abs(p[0]) < 0.09) c = ACO.hollow
    c = eyesAt(p, d, c, 1.41, 0.05, 0.12, (ex, ey, side) => eyeSlit(ex, ey, side, ACO.glow, ACO.hollow, 1.1))
    return [d, c]
  }
  body.add(sculpt('v2:acolyte', field, [-0.7, -0.02, -0.55], [0.7, 1.7, 0.85]))
  return { body, joints: {}, size: [1.0, 1.0, 1.7] }
}

// ------------------------------------------------------------------ eel: a flat, kinked blade with a lure and a hinged jaw

const EEL = { back: 0x2a3a44, dark: 0x1a2630, belly: 0xb4c4a4, bone: 0xc4ccb4, glow: 0xffd070, amber: 0xffb040, tooth: 0xf0ecd4, iron: 0x6a6e76 }

function eel(): Creature {
  const body = new Group()
  const field: Field = (p) => {
    const shapes: Shape[] = []
    const pts: V3[] = [[0, 0.02, -0.12], [-0.26, 0.34, -0.06], [0.2, 0.62, 0.0], [-0.2, 0.92, 0.06], [0.02, 1.18, 0.2]]
    const rs = [0.15, 0.13, 0.115, 0.1, 0.09]
    let seg = 1
    for (let i = 0; i < pts.length - 1; i++) seg = Math.min(seg, capsule(p, pts[i], pts[i + 1], rs[i], rs[i + 1], [0.5, 1, 1.15])[0])
    shapes.push(sh(seg, p[2] > 0.03 + (p[1] > 0.5 ? 0.02 : 0) ? EEL.belly : speckle(p, 28) > 0.85 ? EEL.dark : EEL.back))
    // Serrated blade fin along the spine.
    for (let i = 0; i < 12; i++) {
      const t = i / 11
      const k = Math.min(3, Math.floor(t * 4))
      const a = pts[k], b = pts[k + 1]
      const f = t * 4 - k
      const x = a[0] + (b[0] - a[0]) * f
      const y = a[1] + (b[1] - a[1]) * f
      const z = a[2] + (b[2] - a[2]) * f - rs[k] * 0.8
      shapes.push(sh(capsule(p, [x, y, z], [x, y + 0.05, z - 0.2], 0.022, 0.003, [0.6, 1, 1])[0], EEL.bone))
    }
    // The drain grate.
    const grate = Math.hypot(Math.hypot(p[0], p[2]) - 0.32, p[1] - 0.03) - 0.04
    const bars = Math.min(rbox(p, [0, 0.03, 0], [0.32, 0.025, 0.02], 0.01), rbox(p, [0, 0.03, 0], [0.02, 0.025, 0.32], 0.01))
    const [d, c] = union(0.025, ...shapes)
    const m = Math.min(grate, bars)
    return m < d ? [m, EEL.iron] : [d, c]
  }
  body.add(sculpt('v2:eel:body', field, [-0.45, -0.02, -0.5], [0.45, 1.35, 0.4]))
  const head: Field = (p) => {
    const shapes: Shape[] = []
    // A wedge skull and a long hinged lower jaw, open.
    shapes.push(sh(capsule(p, [0, 1.2, 0.12], [0, 1.15, 0.62], 0.1, 0.012, [0.6, 1, 1])[0], EEL.back))
    shapes.push(sh(capsule(p, [0, 1.07, 0.15], [0, 0.88, 0.6], 0.05, 0.008, [0.6, 1, 1])[0], EEL.belly))
    for (let i = 0; i < 4; i++) {
      const z = 0.3 + i * 0.07
      shapes.push(sh(capsule(p, [0, 1.12 - i * 0.012, z], [0, 0.98 - i * 0.012, z + 0.02], 0.012, 0.002)[0], EEL.tooth))
      shapes.push(sh(capsule(p, [0, 0.98 - i * 0.075, z + 0.03], [0, 1.1 - i * 0.075, z + 0.045], 0.011, 0.002)[0], EEL.tooth))
    }
    // Angler lure on a stalk.
    shapes.push(sh(capsule(p, [0, 1.27, 0.14], [0, 1.52, 0.4], 0.016, 0.01)[0], EEL.dark))
    shapes.push(sh(ellipsoid(p, [0, 1.54, 0.44], [0.04, 0.04, 0.04]), EEL.glow))
    const [d, c0] = union(0.015, ...shapes)
    const c = eyesAt(p, d, c0, 1.22, 0.065, 0.1, (ex, ey, side) => eyeSlit(ex, ey, side, EEL.amber, EEL.dark, 1.1))
    return [d, c]
  }
  body.add(sculpt('v2:eel:head', head, [-0.2, 0.7, 0.0], [0.2, 1.7, 0.8]))
  return { body, joints: {}, size: [0.7, 1.0, 1.7] }
}

// ------------------------------------------------------------------ abbess: stretched, stooped, a spire and a void of teeth

const ABB = { robe: 0x46748a, dark: 0x2c4c5e, hem: 0x34607a, veil: 0xc6ccb8, kelp: 0x44703a, tooth: 0xf0ecd4, glow: 0xa8f0e0, void: 0x0a1418, skin: 0x9ab8ae, brass: 0xd8a844, bone: 0xdcd8c4 }

function abbess(): Creature {
  const body = new Group()
  const field: Field = (p0) => {
    const p: V3 = [p0[0], p0[1], p0[2] - 0.36 * smooth(1.0, 2.6, p0[1])]
    const shapes: Shape[] = []
    const w = 0.5 - 0.3 * Math.min(1, p[1] / 2.3)
    const hem = 0.32 * Math.abs(Math.sin(p[0] * 9 + 0.4)) + 0.04
    let robe = Math.max(Math.abs(p[0]) - w, Math.abs(p[2]) - 0.2, Math.abs(p[1] - 1.2) - 1.2, hem - p[1])
    robe -= 0.012
    shapes.push(sh(robe, speckle(p, 22) > 0.86 ? ABB.dark : p[1] < 0.35 ? ABB.hem : ABB.robe))
    // Sharp shoulders with a spiked epaulette each.
    shapes.push(sh(rbox(p, [0, 2.12, -0.04], [0.3, 0.05, 0.14], 0.02), ABB.robe))
    for (const sx of [-1, 1]) shapes.push(sh(capsule(p, [sx * 0.28, 2.14, -0.04], [sx * 0.36, 2.5, -0.12], 0.05, 0.004)[0], ABB.bone))
    // The veil: a tall blade rising from the head.
    shapes.push(sh(capsule(p, [0, 2.25, 0.0], [0, 3.05, -0.12], 0.17, 0.01, [0.7, 1, 1])[0], ABB.veil))
    shapes.push(sh(capsule(p, [0, 2.2, -0.05], [0, 1.4, -0.4], 0.12, 0.01, [0.7, 1, 1])[0], ABB.dark))
    // Arms: too long, hanging to the knees; one ends in a handbell, one in claws.
    shapes.push(sh(capsule(p, [0.3, 2.1, 0], [0.42, 1.2, 0.28], 0.065, 0.04)[0], ABB.robe))
    shapes.push(sh(capsule(p, [0.42, 1.2, 0.28], [0.36, 0.5, 0.5], 0.04, 0.03)[0], ABB.skin))
    shapes.push(sh(capsule(p, [0.36, 0.5, 0.5], [0.36, 0.3, 0.5], 0.012, 0.012)[0], ABB.bone))
    shapes.push(sh(Math.max(ellipsoid(p, [0.36, 0.2, 0.5], [0.11, 0.1, 0.11]), 0.12 - p[1]), ABB.brass))
    shapes.push(sh(capsule(p, [-0.3, 2.1, 0], [-0.46, 1.2, 0.2], 0.065, 0.04)[0], ABB.robe))
    shapes.push(sh(capsule(p, [-0.46, 1.2, 0.2], [-0.5, 0.45, 0.32], 0.04, 0.026)[0], ABB.skin))
    for (const dx of [-0.05, 0, 0.05]) shapes.push(sh(capsule(p, [-0.5 + dx, 0.45, 0.32], [-0.52 + dx * 2, 0.12, 0.42], 0.014, 0.002)[0], ABB.bone))
    // Kelp ropes trailing from the shoulders.
    for (const x of [-0.34, 0.1, 0.36]) shapes.push(sh(capsule(p, [x, 2.05, -0.12], [x * 1.3, 0.3, -0.25], 0.03, 0.012)[0], ABB.kelp))
    const [d, c0] = union(0.02, ...shapes)
    let c = c0
    // The face: a void with rows of fine teeth, two cold eyes above.
    const voidD = ellipsoid(p, [0, 2.2, 0.17], [0.11, 0.22, 0.09])
    if (d < 0.016 && voidD < 0.015 && p[2] > 0.12) c = Math.floor(p[0] * 70) % 2 === 0 && Math.abs(p[1] - 2.12) < 0.06 || Math.abs(p[1] - 2.3) < 0.04 && Math.floor(p[0] * 70) % 2 !== 0 ? ABB.tooth : ABB.void
    c = eyesAt(p, d, c, 2.42, 0.055, 0.13, (ex, ey, side) => eyeSlit(ex, ey, side, ABB.glow, ABB.void, 1.5))
    return [d, c]
  }
  body.add(sculpt('v2:abbess', field, [-0.9, -0.02, -0.7], [0.9, 3.15, 1.0], 80))
  return { body, joints: {}, size: [1.4, 1.3, 3.1] }
}

const MOCKS: Record<string, () => Creature> = { rat, acolyte, eel, abbess }

export function buildMock(id: string): Creature | null {
  return MOCKS[id]?.() ?? null
}

