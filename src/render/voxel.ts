export type RGB = [number, number, number]

export interface Voxel {
  x: number
  y: number
  z: number
  rgb: RGB
  glow?: boolean
}

export interface Baked {
  canvas: HTMLCanvasElement
  /** Glow points in sprite pixels. */
  windows: { x: number; y: number }[]
  anchorX: number
  anchorY: number
  width: number
  height: number
}

export function shade(c: RGB, f: number): RGB {
  return [
    Math.max(0, Math.min(255, Math.round(c[0] * f))),
    Math.max(0, Math.min(255, Math.round(c[1] * f))),
    Math.max(0, Math.min(255, Math.round(c[2] * f))),
  ]
}

export function css(c: RGB, f = 1): string {
  const s = f === 1 ? c : shade(c, f)
  return `rgb(${s[0]},${s[1]},${s[2]})`
}

export function box(
  out: Voxel[],
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  color: RGB,
  glow = false,
): void {
  for (let ix = 0; ix < w; ix++) {
    for (let iy = 0; iy < h; iy++) {
      for (let iz = 0; iz < d; iz++) {
        const mortar = (ix + iy * 2 + iz) % 5 === 0
        out.push({
          x: x + ix,
          y: y + iy,
          z: z + iz,
          rgb: mortar ? shade(color, 0.84) : color,
          glow,
        })
      }
    }
  }
}

/** A side-on peaked roof. y is the eave. */
export function roof(out: Voxel[], x: number, y: number, z: number, w: number, d: number, color: RGB): void {
  const rise = Math.ceil(w / 2)
  for (let step = 0; step < rise; step++) {
    const inset = step
    const width = w - inset * 2
    if (width <= 0) break
    box(out, x + inset, y + step, z, width, 1, d, step === rise - 1 ? shade(color, 1.08) : color)
  }
}

export function bake(voxels: Voxel[], px: number): Baked {
  const s = Math.max(2, Math.round(px))
  const zx = Math.max(1, Math.round(s * 0.62))
  const zy = Math.max(1, Math.round(s * 0.5))
  const sorted = voxels.slice().sort((a, b) => a.z - b.z || a.y - b.y || a.x - b.x)
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  const project = (x: number, y: number, z: number) => [x * s + z * zx, -(y * s) - z * zy] as const
  for (const v of sorted) {
    const [x, y] = project(v.x, v.y, v.z)
    minX = Math.min(minX, x)
    maxX = Math.max(maxX, x + s + zx)
    minY = Math.min(minY, y - zy)
    maxY = Math.max(maxY, y + s)
  }
  if (!sorted.length) {
    const canvas = document.createElement('canvas')
    canvas.width = 2
    canvas.height = 2
    return { canvas, windows: [], anchorX: 0, anchorY: 0, width: 2, height: 2 }
  }
  const pad = s
  const width = Math.ceil(maxX - minX + pad * 2)
  const height = Math.ceil(maxY - minY + pad * 2)
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, width)
  canvas.height = Math.max(1, height)
  const ctx = canvas.getContext('2d')
  if (!ctx) return { canvas, windows: [], anchorX: 0, anchorY: 0, width, height }
  ctx.imageSmoothingEnabled = false
  const ox = pad - minX
  const oy = pad - minY
  const windows: { x: number; y: number }[] = []
  for (const v of sorted) {
    const [x, y] = project(v.x, v.y, v.z)
    const sx = ox + x
    const sy = oy + y
    ctx.fillStyle = css(v.rgb, 0.58)
    ctx.beginPath()
    ctx.moveTo(sx + s, sy)
    ctx.lineTo(sx + s + zx, sy - zy)
    ctx.lineTo(sx + s + zx, sy + s - zy)
    ctx.lineTo(sx + s, sy + s)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = css(v.rgb, 1.16)
    ctx.beginPath()
    ctx.moveTo(sx, sy)
    ctx.lineTo(sx + s, sy)
    ctx.lineTo(sx + s + zx, sy - zy)
    ctx.lineTo(sx + zx, sy - zy)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = css(v.rgb, 0.9)
    ctx.fillRect(sx, sy, s, s)
    ctx.fillStyle = css(v.rgb, 0.48)
    ctx.fillRect(sx, sy + s - Math.max(1, s * 0.16), s, Math.max(1, s * 0.16))
    ctx.fillRect(sx + s - Math.max(1, s * 0.16), sy, Math.max(1, s * 0.16), s)
    if (v.glow) windows.push({ x: sx + s * 0.5, y: sy + s * 0.55 })
  }
  const [gx, gy] = project(0, 0, 0)
  return {
    canvas,
    windows,
    anchorX: ox + gx,
    anchorY: oy + gy + s,
    width: canvas.width,
    height: canvas.height,
  }
}
