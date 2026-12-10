// A street building as a list of sculpted parts (fields with tight bounds) and its own lights.
import type { F, V3 } from './kit'

export interface Part {
  field: F
  min: V3
  max: V3
}

export interface BakeLight {
  color: number
  power: number
  dist: number
  at: V3
}

export class Building {
  parts: Part[] = []
  lights: BakeLight[] = []
  add(part: Part): void {
    this.parts.push(part)
  }
  light(color: number, power: number, dist: number, x: number, y: number, z: number): void {
    this.lights.push({ color, power, dist, at: [x, y, z] })
  }
}

export function vox(field: F, min: V3, max: V3): Part {
  return { field, min, max }
}
