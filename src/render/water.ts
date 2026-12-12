import { hd } from './kesh/art'
import { Color, Mesh, PlaneGeometry, ShaderMaterial } from 'three'
import { RENDER } from './config'

export interface Water {
  mesh: Mesh
  /** `seconds` is any running clock. `night` dims the water and warms its glints. */
  step(seconds: number, night: boolean, frozen: boolean): void
}

/**
 * A water surface. One plane with a shader: flow lines drift downstream (+z,
 * towards the viewer) on a voxel-sized grid, foam gathers at the banks, and
 * glints flicker. No lighting, so it costs almost nothing.
 */
export function createWater(width: number, length: number, x: number, y: number, z: number): Water {
  const spec = RENDER.water
  const geo = new PlaneGeometry(width, length)
  geo.rotateX(-Math.PI / 2)
  const material = new ShaderMaterial({
    defines: hd ? { KESH: 1 } : {},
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
        vAcross = uv.x;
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
        float row = cell.x;
        float flow = fract(-cell.y * 0.11 + hash(vec2(row, 3.0)) - time * ${spec.speed.toFixed(3)} * (0.8 + hash(vec2(row, 7.0)) * 0.4));
        float streak = step(0.86, flow) * (1.0 - ice);
        color = mix(color, shallow * 1.25, streak * 0.6);
        // Foam where the water meets the stone.
        float edge = step(0.78, across + hash(cell + floor(time * 3.0)) * 0.12);
        color = mix(color, foam, edge * 0.55 * (1.0 - ice));
        // Glints that blink in and out.
        float g = hash(cell + floor(time * ${spec.glintRate.toFixed(2)}));
        color += glint * step(0.985, g) * (1.0 - ice);
        #ifdef KESH
          vec2 p = floor(vWorld * vec2(32., 46.));
          float ripple = sin(p.y * .83 + time * 3.) * .05 + sin(p.y * .32 - time * 2.) * .06;
          float stripe = abs(vAcross - .24 - ripple);
          float sheen = 1. - smoothstep(.01, .11, stripe);
          float broken = step(.4, hash(vec2(floor(p.x*.3), p.y + floor(time * 3.))));
          color *= vec3(.38,.84,.98);
          color += vec3(1.8,.79,.21) * (1. - ice) * broken * (.12 + sheen)
            * (.55 + .45 * cos(vWorld.y * 1.3)) * (1. - smoothstep(.03,.31,stripe));
        #endif
        color = mix(color, vec3(0.82, 0.88, 0.95), ice);
        gl_FragColor = vec4(color * light, 1.0);
      }
    `,
  })
  const mesh = new Mesh(geo, material)
  mesh.position.set(x, y, z)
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
