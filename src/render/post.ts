import {
  ClampToEdgeWrapping,
  GLSL3,
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  UnsignedByteType,
  WebGLRenderer,
  WebGLRenderTarget,
} from 'three'
import type { Scene as ThreeScene, Camera } from 'three'
import { RENDER, type Look } from './config'

export class PostPass {
  readonly target: WebGLRenderTarget
  private readonly postScene = new Scene()
  private readonly postCam = new OrthographicCamera(-1, 1, 1, -1, 0, 1)
  private readonly material: ShaderMaterial
  look: Look
  private active = true
  private checked = false
  private note = 'on · tilt-shift and bloom'

  constructor(private readonly renderer: WebGLRenderer, look: Look) {
    this.look = look
    this.target = new WebGLRenderTarget(2, 2, {
      type: UnsignedByteType,
      samples: 0,
      depthBuffer: true,
      stencilBuffer: false,
    })
    this.target.texture.colorSpace = SRGBColorSpace
    this.target.texture.wrapS = ClampToEdgeWrapping
    this.target.texture.wrapT = ClampToEdgeWrapping
    this.material = postMaterial()
    const quad = new Mesh(new PlaneGeometry(2, 2), this.material)
    quad.frustumCulled = false
    this.postScene.add(quad)
    this.apply()
  }

  setLook(look: Look): void {
    this.look = look
    this.apply()
  }

  resize(width: number, height: number): void {
    try {
      this.target.setSize(Math.max(2, width), Math.max(2, height))
      this.target.texture.wrapS = ClampToEdgeWrapping
      this.target.texture.wrapT = ClampToEdgeWrapping
      this.checked = false
      this.active = true
      this.note = this.look === 'full' ? 'on · tilt-shift and bloom' : 'on · bloom only'
    } catch {
      this.active = false
      this.note = 'off · render target failed, scene drawn direct'
    }
    this.apply()
  }

  report(): string {
    const tier = this.look === 'full' ? 'Detail' : 'Simple'
    return `${tier} · ${this.note}`
  }

  render(scene: ThreeScene, camera: Camera): void {
    if (!this.active) {
      this.renderer.setRenderTarget(null)
      this.renderer.render(scene, camera)
      return
    }
    this.renderer.setRenderTarget(this.target)
    this.renderer.render(scene, camera)
    if (!this.confirm()) {
      this.renderer.setRenderTarget(null)
      this.renderer.render(scene, camera)
      return
    }
    this.renderer.setRenderTarget(null)
    this.material.uniforms.tDiffuse.value = this.target.texture
    this.renderer.render(this.postScene, this.postCam)
  }

  dispose(): void {
    this.target.dispose()
  }

  private confirm(): boolean {
    if (this.checked) return this.active
    this.checked = true
    const gl = this.renderer.getContext()
    const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER)
    if (status === gl.FRAMEBUFFER_COMPLETE) return true
    this.active = false
    this.note = `off · framebuffer ${status}, scene drawn direct`
    this.apply()
    return false
  }

  private apply(): void {
    this.material.uniforms.dof.value = this.look === 'full' && this.active ? 1 : 0
    this.material.uniforms.bloom.value = this.active ? (this.look === 'full' ? RENDER.post.fullBloom : RENDER.post.lightBloom) : 0
  }
}

function postMaterial(): ShaderMaterial {
  return new ShaderMaterial({
    glslVersion: GLSL3,
    uniforms: {
      tDiffuse: { value: null },
      bloom: { value: RENDER.post.fullBloom },
      dof: { value: 1 },
    },
    vertexShader: /* glsl */ `
      out vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform sampler2D tDiffuse;
      uniform float bloom;
      uniform float dof;
      in vec2 vUv;
      out vec4 fragColor;
      vec3 sampleAt(vec2 uv) {
        return texture(tDiffuse, clamp(uv, vec2(${RENDER.post.uvClamp}), vec2(${1 - RENDER.post.uvClamp}))).rgb;
      }
      void main() {
        vec3 base = sampleAt(vUv);
        vec3 glow = vec3(0.0);
        for (int i = 0; i < ${RENDER.post.taps}; i++) {
          float a = float(i) * ${RENDER.post.ring};
          vec2 dir = vec2(cos(a), sin(a));
          vec3 near = sampleAt(vUv + dir * ${RENDER.post.nearRadius});
          vec3 wide = sampleAt(vUv + dir * ${RENDER.post.wideRadius});
          glow += max(near - vec3(${RENDER.post.nearThreshold}), 0.0);
          glow += max(wide - vec3(${RENDER.post.wideThreshold}), 0.0) * ${RENDER.post.wideWeight};
        }
        glow *= bloom * ${RENDER.post.bloomGain};
        float along = abs(vUv.y - ${RENDER.post.focusY});
        float amount = smoothstep(${RENDER.post.focusInner}, ${RENDER.post.focusOuter}, along) * dof;
        vec3 soft = base;
        if (amount > ${RENDER.post.blurStart}) {
          float spread = ${RENDER.post.blurSpread} * amount;
          soft = sampleAt(vUv) * 0.18;
          soft += sampleAt(vUv + vec2(0.0, spread)) * 0.14;
          soft += sampleAt(vUv + vec2(0.0, -spread)) * 0.14;
          soft += sampleAt(vUv + vec2(0.0, spread * 1.8)) * 0.1;
          soft += sampleAt(vUv + vec2(0.0, -spread * 1.8)) * 0.1;
          soft += sampleAt(vUv + vec2(spread * 0.7, spread * 0.45)) * 0.09;
          soft += sampleAt(vUv + vec2(-spread * 0.7, -spread * 0.45)) * 0.09;
          soft += sampleAt(vUv + vec2(spread, 0.0)) * 0.08;
          soft += sampleAt(vUv + vec2(-spread, 0.0)) * 0.08;
        }
        vec3 color = mix(base, soft, amount) + glow;
        float vig = smoothstep(${RENDER.post.vignetteFar}, ${RENDER.post.vignetteNear}, length((vUv - 0.5) * vec2(${RENDER.post.vignetteX}, ${RENDER.post.vignetteY})));
        color *= mix(${RENDER.post.vignetteFloor}, 1.0, vig);
        fragColor = vec4(color, 1.0);
      }
    `,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
  })
}
