import { Color, Mesh, PlaneGeometry, ShaderMaterial } from 'three'
import { RENDER } from './config'
import { put, U, type Stamp } from './blocks'

export interface Water {
  mesh: Mesh
  /** `seconds` is any running clock. `night` dims the water and warms its glints. */
  step(seconds: number, night: boolean, frozen: boolean): void
}

/** Blocks (stamp units) the channel covers across the street, so the cobbles can leave room for it. */
export function channelRows(): [number, number] {
  const spec = RENDER.water
  return [spec.z0 / U, spec.z1 / U]
}

/** Stone lips either side of the runnel, and a dark bed under the water. */
export function channelStamps(length: number): Stamp[] {
  const spec = RENDER.water
  const out: Stamp[] = []
  const [z0, z1] = channelRows()
  const x0 = -spec.reach / U
  const x1 = (length + spec.reach) / U
  put(out, x0, -0.4, z0, x1 - x0, 0.3, z1 - z0, spec.bed, { roughness: 1 })
  for (let x = x0, n = 0; x < x1; x += 2.6, n++) {
    const tone = spec.lip[n % spec.lip.length]
    put(out, x, 0, z0 - 1.1, 2.4, 0.9, 1.1, tone)
    put(out, x + 1.3, 0, z1, 2.4, 0.9, 1.1, spec.lip[(n + 1) % spec.lip.length])
  }
  return out
}

/**
 * A runnel along the street. The surface is one plane with a shader: flow lines
 * drift downstream on a voxel-sized grid, foam gathers at the stone lips, and
 * glints flicker. No lighting, so it costs almost nothing.
 */
export function createWater(length: number): Water {
  const spec = RENDER.water
  const width = spec.z1 - spec.z0
  const span = length + spec.reach * 2
  const geo = new PlaneGeometry(span, width)
  geo.rotateX(-Math.PI / 2)
  const material = new ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      light: { value: 1 },
      deep: { value: new Color(spec.deep) },
      shallow: { value: new Color(spec.shallow) },
      foam: { value: new Color(spec.foam) },
      glint: { value: new Color(spec.glint) },
      ice: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vWorld;
      varying float vAcross;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xz;
        vAcross = uv.y;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float time;
      uniform float light;
      uniform float ice;
      uniform vec3 deep;
      uniform vec3 shallow;
      uniform vec3 foam;
      uniform vec3 glint;
      varying vec2 vWorld;
      varying float vAcross;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main() {
        // Snap to a voxel grid so the water reads as blocks, like everything else.
        vec2 cell = floor(vWorld / ${spec.cell.toFixed(3)});
        float across = abs(vAcross - 0.5) * 2.0;
        vec3 color = mix(deep, shallow, across * 0.7);
        // Flow lines: stripes drifting downstream, broken up per row.
        float row = cell.y;
        float flow = fract(cell.x * 0.11 + hash(vec2(row, 3.0)) - time * ${spec.speed.toFixed(3)} * (0.8 + hash(vec2(row, 7.0)) * 0.4));
        float streak = step(0.86, flow) * (1.0 - ice);
        color = mix(color, shallow * 1.25, streak * 0.6);
        // Foam where the water meets the stone.
        float edge = step(0.78, across + hash(cell + floor(time * 3.0)) * 0.12);
        color = mix(color, foam, edge * 0.55 * (1.0 - ice));
        // Glints that blink in and out.
        float g = hash(cell + floor(time * ${spec.glintRate.toFixed(2)}));
        color += glint * step(0.985, g) * (1.0 - ice);
        color = mix(color, vec3(0.82, 0.88, 0.95), ice);
        gl_FragColor = vec4(color * light, 1.0);
      }
    `,
  })
  const mesh = new Mesh(geo, material)
  mesh.position.set(length / 2, spec.y, (spec.z0 + spec.z1) / 2)
  mesh.frustumCulled = false
  return {
    mesh,
    step(seconds, night, frozen) {
      material.uniforms.time.value = frozen ? 0 : seconds
      material.uniforms.light.value = night ? spec.nightLight : 1
      material.uniforms.ice.value = frozen ? 1 : 0
      ;(material.uniforms.glint.value as Color).setHex(night ? spec.nightGlint : spec.glint)
    },
  }
}
