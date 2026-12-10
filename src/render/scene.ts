import { ACESFilmicToneMapping, PCFShadowMap, SRGBColorSpace, WebGLRenderer } from 'three'
import { RENDER } from './config'

/** The drawing surface. Tone mapping and the clear colour live here, not in the frame loop. */
export function createRenderer(canvas: HTMLCanvasElement, antialias: boolean, shadows: boolean): WebGLRenderer {
  const renderer = new WebGLRenderer({
    canvas,
    antialias,
    alpha: false,
    powerPreference: 'high-performance',
    stencil: false,
  })
  renderer.outputColorSpace = SRGBColorSpace
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = RENDER.exposureBase
  renderer.setClearColor(RENDER.clear, 1)
  renderer.shadowMap.enabled = shadows
  renderer.shadowMap.type = PCFShadowMap
  return renderer
}
