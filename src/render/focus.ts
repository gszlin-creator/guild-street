import { DataTexture, LinearFilter, RedFormat, Vector4 } from 'three'
import { streetBounds } from './edges'
import { lane } from './kesh/route'

// A single row of road depths keeps the focal strip on the walking route,
// including both bridges. Encode the actual range for sub-pixel precision.
export function streetFocus() {
  const { left, right } = streetBounds()
  const width = 1024
  const depths = Array.from({length: width}, (_, i) => lane(left + (right - left) * (i + .5) / width))
  const low = Math.min(...depths)
  const span = Math.max(.001, Math.max(...depths) - low)
  const data = Uint8Array.from(depths, z => Math.round(255 * (z - low) / span))
  const texture = new DataTexture(data, width, 1, RedFormat)
  texture.magFilter = texture.minFilter = LinearFilter
  texture.needsUpdate = true
  return { texture, range: new Vector4(left, 1 / (right - left), low, span) }
}
