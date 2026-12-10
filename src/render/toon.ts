import { DataTexture, MeshToonMaterial, NearestFilter, RedFormat, type MeshToonMaterialParameters } from 'three'
import { RENDER } from './config'

let ramp: DataTexture | null = null

/** The shared light ramp. A few hard steps keep every face a flat band of colour. */
export function toonRamp(): DataTexture {
  if (ramp) return ramp
  const steps = Uint8Array.from(RENDER.toon.steps)
  ramp = new DataTexture(steps, steps.length, 1, RedFormat)
  ramp.minFilter = NearestFilter
  ramp.magFilter = NearestFilter
  ramp.generateMipmaps = false
  ramp.needsUpdate = true
  return ramp
}

export function toonMaterial(params: MeshToonMaterialParameters): MeshToonMaterial {
  return new MeshToonMaterial({ gradientMap: toonRamp(), ...params })
}
