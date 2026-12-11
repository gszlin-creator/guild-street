import { Group } from 'three'
import { capsule, ellipsoid, eyeSlit, rbox, sculpt, type Field, type V3 } from '../sculpt'
import { eyesAt, sh, speckle, union, type Creature, type Shape } from './creatures'

/**
 * MOCK v3: monsters with the corvi / stonebound recipe (docs/ART-STYLE.md): one clear signature silhouette,
 * confident rounded massing (never blocky), a few strong features, surface pattern (bands, plates, scallops)
 * instead of spikes and rows of teeth. Static poses only, for `?monsters&v=2`.
 */

const smooth = (a: number, b: number, x: number): number => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

// ------------------------------------------------------------------ rat: a hunched, long, scruffy brute with a huge tail

const RAT = { fur: 0x8c7258, tuft: 0x6e5842, belly: 0xc4ac8a, pink: 0xd88a88, pinkDk: 0xb06a6c, tooth: 0xf0e4bc, eye: 0xff7a40, dark: 0x2a1c14, whisker: 0xe8e0cc }

function rat(): Creature {
  const body = new Group()
  const trunk: Field = (p) => {
    const shapes: Shape[] = []
    // Arched: a big rump, a tall back, shoulders dropping low.
    shapes.push(sh(ellipsoid(p, [0, 0.34, -0.3], [0.2, 0.22, 0.3]), 0))
    shapes.push(sh(ellipsoid(p, [0, 0.36, 0.0], [0.17, 0.2, 0.26]), 0))
    shapes.push(sh(ellipsoid(p, [0, 0.27, 0.27], [0.14, 0.15, 0.2]), 0))
    let [d] = union(0.1, ...shapes)
    // Scruffy tufts: backward-pointing scallops in dark rows along the back and flanks.
    const row = Math.floor((p[2] + 0.6) * 16)
    const along = ((p[2] + 0.6) * 16) % 1
    const tip = along < 0.35 && p[1] > 0.3 + (row % 2) * 0.02
    d -= tip ? 0.012 : 0
    const c = p[1] < 0.2 ? RAT.belly : tip && speckle(p, 14) > 0.45 ? RAT.tuft : speckle(p, 22) > 0.85 ? RAT.tuft : RAT.fur
    // Stubby legs, pink paws.
    const legs: Shape[] = []
    for (const sx of [-1, 1]) {
      legs.push(sh(capsule(p, [sx * 0.11, 0.2, 0.22], [sx * 0.13, 0.04, 0.3], 0.055, 0.045)[0], RAT.fur))
      legs.push(sh(ellipsoid(p, [sx * 0.13, 0.025, 0.32], [0.055, 0.03, 0.07]), RAT.pink))
      legs.push(sh(ellipsoid(p, [sx * 0.15, 0.17, -0.36], [0.09, 0.15, 0.16]), RAT.fur))
      legs.push(sh(ellipsoid(p, [sx * 0.15, 0.025, -0.28], [0.06, 0.03, 0.11]), RAT.pink))
    }
    const [dl, cl] = union(0.04, sh(d, c), ...legs)
    // A long, thick, ringed tail: the signature.
    const pts: V3[] = [[0, 0.3, -0.52], [0, 0.12, -0.8], [0.14, 0.04, -1.08], [0.3, 0.16, -1.3]]
    const rs = [0.065, 0.055, 0.042, 0.026]
    let tail = 1
    for (let i = 0; i < 3; i++) tail = Math.min(tail, capsule(p, pts[i], pts[i + 1], rs[i], rs[i + 1])[0])
    const ring = Math.floor(p[2] * 18) % 2 === 0
    if (tail < dl) return [tail, ring ? RAT.pinkDk : RAT.pink]
    return [dl, cl]
  }
  body.add(sculpt('v3:rat:trunk', trunk, [-0.4, -0.02, -1.45], [0.5, 0.65, 0.6]))
  const head: Field = (p) => {
    const shapes: Shape[] = [
      sh(ellipsoid(p, [0, 0.24, 0.38], [0.11, 0.11, 0.13]), RAT.fur),
      sh(capsule(p, [0, 0.23, 0.42], [0, 0.16, 0.64], 0.08, 0.03)[0], RAT.fur),
      sh(ellipsoid(p, [0, 0.15, 0.665], [0.038, 0.032, 0.032]), RAT.pink),
    ]
    // Big round ears, the left one bitten.
    shapes.push(sh(Math.max(ellipsoid(p, [-0.1, 0.36, 0.32], [0.075, 0.09, 0.022]), -ellipsoid(p, [-0.15, 0.4, 0.32], [0.035, 0.035, 0.06])), RAT.pinkDk))
    shapes.push(sh(ellipsoid(p, [0.1, 0.37, 0.32], [0.08, 0.1, 0.022]), RAT.pink))
    // Two big incisors, nothing more.
    shapes.push(sh(rbox(p, [-0.014, 0.1, 0.63], [0.013, 0.045, 0.01], 0.006), RAT.tooth))
    shapes.push(sh(rbox(p, [0.014, 0.1, 0.63], [0.013, 0.045, 0.01], 0.006), RAT.tooth))
    // Whiskers.
    for (const sx of [-1, 1]) for (const dy of [-0.02, 0.02, 0.05]) shapes.push(sh(capsule(p, [sx * 0.04, 0.19 + dy, 0.62], [sx * 0.2, 0.2 + dy * 2.2, 0.55], 0.004, 0.002)[0], RAT.whisker))
    const [d, c0] = union(0.03, ...shapes)
    const c = eyesAt(p, d, c0, 0.3, 0.075, 0.38, (ex, ey, side) => eyeSlit(ex, ey, side, RAT.eye, RAT.dark, 1.15))
    return [d, c]
  }
  body.add(sculpt('v3:rat:head', head, [-0.3, 0.0, 0.15], [0.3, 0.55, 0.8]))
  body.position.z = 0.3
  return { body, joints: {}, size: [0.5, 1.3, 0.65] }
}

// ------------------------------------------------------------------ acolyte: a bell of wet robe, a crook of cowl, a barnacle mantle

const ACO = { robe: 0x4f7f7a, hem: 0x6fa09a, hood: 0x35605e, barn: 0xe8dec4, barnDk: 0x9ab0b8, skin: 0x9cb8a6, glow: 0xffc050, hollow: 0x0c1616, brass: 0xd4a444, brassDk: 0x8a6a28, rope: 0x6a5030 }

function acolyte(): Creature {
  const body = new Group()
  const field: Field = (p0) => {
    const p: V3 = [p0[0], p0[1], p0[2] - 0.2 * smooth(0.4, 1.5, p0[1])]
    const shapes: Shape[] = []
    // The robe is a smooth bell: broad wavy hem narrowing to rounded shoulders.
    shapes.push(sh(ellipsoid(p, [0, 0.38, 0], [0.42, 0.4, 0.36]), p[1] < 0.2 ? ACO.hem : ACO.robe))
    shapes.push(sh(ellipsoid(p, [0, 0.85, 0.02], [0.29, 0.5, 0.25]), ACO.robe))
    shapes.push(sh(ellipsoid(p, [0, 1.22, 0.02], [0.27, 0.2, 0.22]), ACO.robe))
    let [d, c] = union(0.14, ...shapes)
    const ang = Math.atan2(p[2], p[0])
    const wave = 0.05 + 0.035 * Math.sin(ang * 6)
    d = Math.max(d, wave - p[1])
    if (p[1] < wave + 0.08) c = ACO.hem
    // The cowl: a heavy hood that crooks forward over a dark hollow.
    const cowl = ellipsoid(p, [0, 1.36, 0.1], [0.2, 0.22, 0.22])
    const crook = capsule(p, [0, 1.42, 0.0], [0, 1.3, 0.3], 0.17, 0.1)[0]
    const [dh, ch] = union(0.08, sh(cowl, ACO.hood), sh(crook, ACO.hood))
    // The mantle of barnacles over the left shoulder: rounded lumps.
    const lumps: Shape[] = []
    for (const [x, y, z, r] of [[-0.24, 1.18, 0.0, 0.09], [-0.3, 1.04, 0.05, 0.08], [-0.2, 1.1, -0.1, 0.075], [-0.33, 0.9, -0.02, 0.07], [-0.16, 1.28, -0.04, 0.065], [-0.28, 0.78, 0.04, 0.06]] as const) {
      lumps.push(sh(ellipsoid(p, [x, y, z], [r, r * 0.85, r]), speckle(p, 40) > 0.7 ? ACO.barnDk : ACO.barn))
    }
    // The right arm, thick, with the censer swinging on a chain; the left arm long with a heavy hand.
    const rarm = capsule(p, [0.24, 1.2, 0.02], [0.34, 0.7, 0.26], 0.075, 0.055)[0]
    const rhand = ellipsoid(p, [0.34, 0.66, 0.28], [0.07, 0.065, 0.07])
    const chain = capsule(p, [0.34, 0.62, 0.28], [0.36, 0.3, 0.34], 0.012, 0.012)[0]
    const censer = ellipsoid(p, [0.36, 0.2, 0.34], [0.11, 0.12, 0.11])
    const larm = capsule(p, [-0.24, 1.0, 0.02], [-0.42, 0.45, 0.2], 0.08, 0.06)[0]
    const lhand = ellipsoid(p, [-0.44, 0.35, 0.22], [0.1, 0.1, 0.08])
    const fingers = Math.min(...[-0.05, 0, 0.05].map((dx) => capsule(p, [-0.44 + dx, 0.3, 0.24], [-0.45 + dx, 0.14, 0.3], 0.022, 0.016)[0]))
    const [da, ca] = union(0.04, sh(d, c), sh(dh, ch), ...lumps, sh(rarm, ACO.robe), sh(rhand, ACO.skin), sh(chain, ACO.brassDk), sh(censer, p[1] > 0.22 ? ACO.brass : ACO.brassDk), sh(larm, ACO.robe), sh(lhand, ACO.skin), sh(fingers, ACO.skin))
    let col = ca
    if (da < 0.014 && p[2] > 0.2 && p[1] > 1.2 && p[1] < 1.42 && Math.abs(p[0]) < 0.11) col = ACO.hollow
    col = eyesAt(p, da, col, 1.33, 0.05, 0.27, (ex, ey, side) => eyeSlit(ex, ey, side, ACO.glow, ACO.hollow, 1.5))
    return [da, col]
  }
  body.add(sculpt('v3:acolyte', field, [-0.65, -0.02, -0.5], [0.65, 1.65, 0.75]))
  return { body, joints: {}, size: [1.0, 1.1, 1.6] }
}

// ------------------------------------------------------------------ eel: a fat banded moray with a sail fin and an underbite

const EEL = { olive: 0x7c8c3c, band: 0x3c4020, belly: 0xe2d6a2, fin: 0xdc8a3c, finDk: 0xa8582c, tusk: 0xf2ecd0, gape: 0x4a1c24, amber: 0xffc040, dark: 0x1a1a0c, iron: 0x6a6e76 }

function eel(): Creature {
  const body = new Group()
  const trunk: Field = (p) => {
    const pts: V3[] = [[0, 0.06, -0.1], [-0.28, 0.36, -0.05], [0.22, 0.66, 0.0], [-0.12, 0.96, 0.08], [0.0, 1.1, 0.2]]
    const rs = [0.18, 0.16, 0.14, 0.13, 0.14]
    let seg = 1
    let t = 0
    for (let i = 0; i < pts.length - 1; i++) {
      const [e, tt] = capsule(p, pts[i], pts[i + 1], rs[i], rs[i + 1])
      if (e < seg) {
        seg = e
        t = i + tt
      }
    }
    const banded = Math.floor(t * 4.5) % 2 === 0
    const shapes: Shape[] = [sh(seg, p[2] > 0.12 && p[1] < 0.7 && Math.abs(p[0]) < 0.12 ? EEL.belly : banded ? EEL.band : EEL.olive)]
    // A soft sail fin along the back: smooth, no spikes.
    for (let i = 0; i < 4; i++) {
      const a = pts[i], b = pts[i + 1]
      const x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, z = (a[2] + b[2]) / 2 - rs[i] * 0.95
      shapes.push(sh(ellipsoid(p, [x, y, z], [0.02, 0.17, 0.12]), i % 2 ? EEL.fin : EEL.finDk))
    }
    const grate = Math.hypot(Math.hypot(p[0], p[2]) - 0.34, p[1] - 0.03) - 0.045
    const bars = Math.min(rbox(p, [0, 0.03, 0], [0.34, 0.025, 0.025], 0.01), rbox(p, [0, 0.03, 0], [0.025, 0.025, 0.34], 0.01))
    const [d, c] = union(0.06, ...shapes)
    const m = Math.min(grate, bars)
    return m < d ? [m, EEL.iron] : [d, c]
  }
  body.add(sculpt('v3:eel:trunk', trunk, [-0.55, -0.02, -0.5], [0.55, 1.4, 0.45]))
  const head: Field = (p) => {
    const shapes: Shape[] = [
      sh(ellipsoid(p, [0, 1.2, 0.34], [0.18, 0.16, 0.26]), EEL.olive),
      sh(ellipsoid(p, [0, 1.04, 0.38], [0.15, 0.07, 0.24]), EEL.belly),
      // Two heavy lower tusks, jutting up.
      sh(capsule(p, [-0.1, 1.08, 0.56], [-0.11, 1.28, 0.6], 0.028, 0.008)[0], EEL.tusk),
      sh(capsule(p, [0.1, 1.08, 0.56], [0.11, 1.26, 0.6], 0.028, 0.008)[0], EEL.tusk),
      // Bulging eyes.
      sh(ellipsoid(p, [-0.13, 1.3, 0.3], [0.055, 0.055, 0.055]), EEL.olive),
      sh(ellipsoid(p, [0.13, 1.3, 0.3], [0.055, 0.055, 0.055]), EEL.olive),
    ]
    const [d, c0] = union(0.05, ...shapes)
    let c = c0
    // The dark gape between the jaws.
    if (d < 0.015 && p[2] > 0.45 && Math.abs(p[1] - 1.11) < 0.025) c = EEL.gape
    if (d < 0.014 && p[2] > 0.3 && p[1] > 1.24) {
      for (const side of [-1, 1]) {
        const e = eyeSlit(p[0] - side * 0.13, p[1] - 1.3, side, EEL.amber, EEL.dark, 1.5)
        if (e !== null && Math.abs(p[0] - side * 0.13) < 0.06) c = e
      }
    }
    return [d, c]
  }
  body.add(sculpt('v3:eel:head', head, [-0.3, 0.9, 0.0], [0.3, 1.5, 0.75]))
  return { body, joints: {}, size: [0.8, 1.2, 1.5] }
}

// ------------------------------------------------------------------ abbess: the bell itself, with a small hood on top

const ABB = { bronze: 0xa87a3c, verd: 0x5a9a86, verdLo: 0x3c7466, rim: 0xd8b058, veil: 0xcfd4c0, void: 0x0a1418, glow: 0xa8f0e0, skin: 0x9ab8ae, kelp: 0x4a7a3c, rope: 0xb09a68 }

function abbess(): Creature {
  const body = new Group()
  const field: Field = (p0) => {
    const p: V3 = [p0[0], p0[1], p0[2] - 0.22 * smooth(0.8, 2.4, p0[1])]
    // The robe is a great bell: wide flared lip, rounded crown.
    const H = 2.15
    const r = 0.3 + 0.62 * Math.pow(Math.max(0, 1 - p[1] / H), 2.2)
    const q = Math.hypot(p[0], p[2])
    let bell = Math.max(q - r, -p[1], p[1] - 2.0)
    const crown = ellipsoid(p, [0, 1.95, 0.0], [0.33, 0.26, 0.3])
    const [dB] = union(0.12, sh(bell, 0), sh(crown, 0))
    bell = dB
    // Bands of bronze and verdigris like a cast bell, a flared lip on the rim.
    let col = Math.abs(p[1] - 0.5) < 0.04 || Math.abs(p[1] - 1.1) < 0.03 ? ABB.rim : p[1] > 1.3 && speckle(p, 14) > 0.4 ? ABB.verd : ABB.bronze
    if (p[1] < 0.1) col = ABB.rim
    if (p[1] < 1.3 && speckle(p, 18) > 0.8) col = ABB.verdLo
    // The hood: a pale veil over a dark void, two big cold eyes.
    const hood = ellipsoid(p, [0, 2.32, 0.1], [0.22, 0.28, 0.22])
    // Long arms out of the shoulders, hanging; one holds a bell rope.
    const rarm = capsule(p, [0.3, 1.9, 0.0], [0.5, 1.2, 0.3], 0.085, 0.06)[0]
    const rhand = ellipsoid(p, [0.5, 1.12, 0.32], [0.09, 0.09, 0.08])
    const rope = capsule(p, [0.5, 1.1, 0.32], [0.52, 0.45, 0.4], 0.018, 0.018)[0]
    const knot = ellipsoid(p, [0.52, 0.4, 0.4], [0.065, 0.065, 0.065])
    const larm = capsule(p, [-0.3, 1.9, 0.0], [-0.52, 1.1, 0.24], 0.085, 0.06)[0]
    const lhand = ellipsoid(p, [-0.54, 1.0, 0.26], [0.1, 0.12, 0.08])
    const kelp = Math.min(capsule(p, [-0.2, 2.0, -0.2], [-0.3, 0.7, -0.5], 0.05, 0.03)[0], capsule(p, [0.2, 2.0, -0.2], [0.34, 0.8, -0.5], 0.05, 0.03)[0])
    const [d, c0] = union(0.05, sh(bell, col), sh(hood, ABB.veil), sh(rarm, ABB.verd), sh(rhand, ABB.skin), sh(rope, ABB.rope), sh(knot, ABB.rope), sh(larm, ABB.verd), sh(lhand, ABB.skin), sh(kelp, ABB.kelp))
    let c = c0
    const hollow = ellipsoid(p, [0, 2.3, 0.26], [0.13, 0.15, 0.08])
    if (d < 0.015 && hollow < 0.012 && p[2] > 0.25) c = ABB.void
    c = eyesAt(p, d, c, 2.34, 0.055, 0.3, (ex, ey, side) => eyeSlit(ex, ey, side, ABB.glow, ABB.void, 1.7))
    return [d, c]
  }
  body.add(sculpt('v3:abbess', field, [-1.0, -0.02, -0.85], [1.0, 2.75, 1.15], 80))
  return { body, joints: {}, size: [1.8, 1.6, 2.7] }
}

const MOCKS: Record<string, () => Creature> = { rat, acolyte, eel, abbess }

export function buildMock(id: string): Creature | null {
  return MOCKS[id]?.() ?? null
}
