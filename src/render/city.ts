import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  InstancedMesh,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  PlaneGeometry,
  Points,
  PointsMaterial,
  BoxGeometry,
} from 'three'

export interface CityLayer {
  group: Group
  lag: number
}

export interface City {
  root: Group
  layers: CityLayer[]
  sky: Mesh
  stars: Points
}

const dummy = new Object3D()
const box = new BoxGeometry(1, 1, 1)

function hash(i: number, salt: number): number {
  const n = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453
  return n - Math.floor(n)
}

/** Three silhouette rows plus a sky. Each house is hashed from its place, so the line does not repeat. */
export function buildCity(length: number, night: boolean): City {
  const root = new Group()
  const specs = [
    { z: -7.5, wall: 0x3a485c, roof: 0x2a3342, lag: 0.1, scale: 6.2, seed: 1 },
    { z: -16, wall: 0x2a384a, roof: 0x1c2836, lag: 0.26, scale: 4.6, seed: 2 },
    { z: -28, wall: 0x1a2432, roof: 0x121820, lag: 0.44, scale: 3.2, seed: 3 },
  ]
  const layers = specs.map((spec) => {
    const group = silhouette(length, spec.z, spec.wall, spec.roof, night, spec.seed, spec.scale)
    root.add(group)
    return { group, lag: spec.lag }
  })
  const sky = skyPlane()
  const stars = starField(length)
  stars.visible = night
  sky.add(stars)
  root.add(sky)
  return { root, layers, sky, stars }
}

function silhouette(length: number, z: number, wall: number, roof: number, night: boolean, seed: number, heightScale: number): Group {
  const bodies: number[][] = []
  const caps: number[][] = []
  const chimneys: number[][] = []
  const windows: number[][] = []
  let x = -36
  let i = 0
  while (x < length + 36) {
    const w = 1.8 + hash(i, seed) * 3.6
    const tower = hash(i, seed + 4) > 0.94
    const h = (1.6 + hash(i, seed + 1) * heightScale) * (tower ? 1.65 : 1)
    const d = 1.5 + hash(i, seed + 2) * 1.6
    bodies.push([x + w / 2, h / 2, z, w, h, d])
    const rw = w * (0.5 + hash(i, seed + 6) * 0.35)
    const rh = 0.3 + hash(i, seed + 7) * 0.7
    caps.push([x + w / 2, h + rh / 2, z, rw, rh, d * 0.72])
    if (hash(i, seed + 8) > 0.6) {
      chimneys.push([x + w * 0.72, h + rh + 0.4, z - d * 0.1, 0.26, 0.85, 0.26])
    }
    if (night && hash(i, seed + 11) > 0.55) {
      const count = 1 + Math.floor(hash(i, seed + 12) * 2)
      for (let n = 0; n < count; n++) {
        const wx = x + 0.4 + hash(i * 3 + n, seed) * (w - 0.8)
        const wy = 0.7 + hash(i * 5 + n, seed + 2) * Math.max(0.4, h - 1.4)
        windows.push([wx, wy, z + d * 0.5 + 0.04, 0.18, 0.28, 0.05])
      }
    }
    x += w + 0.2 + hash(i, seed + 3) * 1.8
    i += 1
  }
  const group = new Group()
  group.add(blocks(bodies, wall))
  group.add(blocks(caps, roof))
  if (chimneys.length) group.add(blocks(chimneys, roof))
  if (windows.length) group.add(glowBlocks(windows))
  return group
}

function blocks(items: number[][], color: number): InstancedMesh {
  const mesh = new InstancedMesh(box, new MeshStandardMaterial({
    color,
    roughness: 1,
    metalness: 0,
  }), items.length)
  place(mesh, items)
  return mesh
}

function glowBlocks(items: number[][]): InstancedMesh {
  const mesh = new InstancedMesh(box, new MeshStandardMaterial({
    color: 0x3a2414,
    emissive: new Color(0xffb15a),
    emissiveIntensity: 1.8,
    roughness: 0.45,
  }), items.length)
  place(mesh, items)
  return mesh
}

function place(mesh: InstancedMesh, items: number[][]): void {
  items.forEach((item, index) => {
    dummy.position.set(item[0], item[1], item[2])
    dummy.scale.set(item[3], item[4], item[5])
    dummy.rotation.set(0, 0, 0)
    dummy.updateMatrix()
    mesh.setMatrixAt(index, dummy.matrix)
  })
  mesh.instanceMatrix.needsUpdate = true
  mesh.frustumCulled = false
}

function skyPlane(): Mesh {
  const geo = new PlaneGeometry(280, 100)
  const color = new BufferAttribute(new Float32Array(4 * 3), 3)
  const top = new Color(0x1a2840)
  const bottom = new Color(0xc4a07a)
  for (let i = 0; i < 2; i++) color.setXYZ(i, top.r, top.g, top.b)
  for (let i = 2; i < 4; i++) color.setXYZ(i, bottom.r, bottom.g, bottom.b)
  geo.setAttribute('color', color)
  const mesh = new Mesh(geo, new MeshBasicMaterial({ vertexColors: true, fog: false, depthWrite: false }))
  mesh.position.set(0, 18, -48)
  mesh.frustumCulled = false
  mesh.renderOrder = -2
  return mesh
}

function starField(length: number): Points {
  const count = 70
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    positions[i * 3] = -50 + hash(i, 21) * (length + 100)
    positions[i * 3 + 1] = 6 + hash(i, 22) * 36
    positions[i * 3 + 2] = -1
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', new BufferAttribute(positions, 3))
  return new Points(geo, new PointsMaterial({
    color: 0xf6f1e6,
    size: 0.14,
    transparent: true,
    opacity: 0.8,
    depthWrite: false,
    sizeAttenuation: true,
  }))
}

export function paintSky(sky: Mesh, topHex: number, bottomHex: number): void {
  const attr = sky.geometry.getAttribute('color') as BufferAttribute
  const top = new Color(topHex)
  const bottom = new Color(bottomHex)
  for (let i = 0; i < 2; i++) attr.setXYZ(i, top.r, top.g, top.b)
  for (let i = 2; i < 4; i++) attr.setXYZ(i, bottom.r, bottom.g, bottom.b)
  attr.needsUpdate = true
}
