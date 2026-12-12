import { RENDER } from './config'

/**
 * Low-res pixel pass. The 3D canvases (street and dungeon panel) draw into a small backbuffer, one buffer pixel per
 * `RENDER.pixel.cssPx` CSS pixels, and the browser upscales it nearest-neighbour (`canvas.pixelated`). Scene,
 * shadows and post (DOF, bloom) all run at that size, so it is also the cheapest look. The UI stays native.
 * Independent of Detail/Simple. `?pixel=0`, `?pixel=1` (on, default size) or `?pixel=<cssPx above 1>` overrides the saved choice for a screenshot.
 */
let size: number = RENDER.pixel.cssPx
let epoch = 0
let on = readSaved()

function readSaved(): boolean {
  const q = new URLSearchParams(location.search).get('pixel')
  if (q !== null) {
    const n = Number(q)
    if (n > 1) size = n
    return q !== '0'
  }
  try {
    const saved = localStorage.getItem(RENDER.pixel.key)
    if (saved === '1') return true
    if (saved === '0') return false
  } catch {
    /* private mode */
  }
  return RENDER.pixel.byDefault
}

export function pixelOn(): boolean {
  return on
}

/** Bumps whenever the choice changes, so a canvas can tell it must resize. */
export function pixelEpoch(): number {
  return epoch
}

export function setPixelOn(next: boolean): void {
  on = next
  epoch += 1
  try {
    localStorage.setItem(RENDER.pixel.key, next ? '1' : '0')
  } catch {
    /* private mode */
  }
}

/**
 * Renderer pixel ratio for the pixel pass. One virtual pixel is a whole number of device pixels, so every pixel on
 * screen is the same size; `scale` (the quality governor's tier, 1 down to 0.5) makes the pixels coarser, not blurry.
 */
export function pixelRatio(scale = 1): number {
  const dpr = window.devicePixelRatio || 1
  const device = Math.max(1, Math.round((dpr * size) / Math.max(0.25, scale)))
  return dpr / device
}

/** Nearest-neighbour upscale for a canvas while the pass is on. */
export function markPixelCanvas(canvas: HTMLCanvasElement): void {
  canvas.classList.toggle('pixelated', on)
}
