/** A small WebGL2 sprite batch. Normals and up to four point lights per quad. */

export interface SpriteDraw {
  albedo: CanvasImageSource
  normal?: CanvasImageSource | null
  x: number
  y: number
  w: number
  h: number
  rot?: number
  pivotX?: number
  pivotY?: number
  flip?: boolean
  alpha?: number
  tint?: [number, number, number]
  mode?: number
  lights?: Light[]
  additive?: boolean
  /** Re-upload the image. Used for the sky gradient. */
  fresh?: boolean
}

export interface Light {
  x: number
  y: number
  z: number
  r: number
  g: number
  b: number
  radius: number
}

const VERT = `#version 300 es
layout(location=0) in vec2 aPos;
uniform vec4 uRect;
uniform vec2 uView;
uniform float uRot;
uniform vec2 uPivot;
uniform float uFlip;
out vec2 vUv;
out vec2 vScreen;
void main() {
  vec2 local = (aPos - uPivot) * uRect.zw;
  float c = cos(uRot);
  float s = sin(uRot);
  local = vec2(c * local.x - s * local.y, s * local.x + c * local.y);
  vec2 screen = local + uPivot * uRect.zw + uRect.xy;
  vScreen = screen;
  float u = uFlip > 0.5 ? 1.0 - aPos.x : aPos.x;
  vUv = vec2(u, aPos.y);
  vec2 clip = vec2(screen.x / uView.x * 2.0 - 1.0, 1.0 - screen.y / uView.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
}`

const FRAG = `#version 300 es
precision mediump float;
uniform sampler2D uAlbedo;
uniform sampler2D uNormal;
uniform vec3 uTint;
uniform float uAlpha;
uniform int uMode;
uniform vec3 uAmbient;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform int uLightCount;
uniform vec3 uLightPos[4];
uniform vec3 uLightColor[4];
uniform float uLightRadius[4];
uniform float uFade;
in vec2 vUv;
in vec2 vScreen;
out vec4 fragColor;
void main() {
  vec4 albedo = texture(uAlbedo, vUv);
  if (albedo.a < 0.08) discard;
  vec3 color = albedo.rgb * uTint;
  if (uMode == 1) {
    color *= uAmbient + uSunColor * 0.35;
  } else if (uMode == 0 || uMode == 3) {
    vec3 N = texture(uNormal, vUv).rgb * 2.0 - 1.0;
    if (uMode == 3) N = vec3(0.0, 0.15, 1.0);
    if (length(N) < 0.2) N = vec3(0.0, 0.0, 1.0);
    N = normalize(N);
    float ndl = clamp(dot(N, normalize(uSunDir)) * 0.55 + 0.62, 0.2, 1.0);
    vec3 lit = uAmbient + uSunColor * ndl;
    for (int i = 0; i < 4; i++) {
      if (i >= uLightCount) break;
      vec2 delta = uLightPos[i].xy - vScreen;
      float dist = length(delta);
      float reach = uLightRadius[i];
      float att = clamp(1.0 - dist / reach, 0.0, 1.0);
      att *= att;
      vec3 L = normalize(vec3(delta, uLightPos[i].z));
      float lambert = clamp(dot(N, L), 0.0, 1.0);
      lit += uLightColor[i] * lambert * att;
      if (uMode == 3 && abs(delta.x) < reach * 0.35) {
        float streak = smoothstep(reach * 0.35, 0.0, abs(delta.x));
        lit += uLightColor[i] * streak * att * 1.4;
      }
    }
    color *= lit;
  }
  float fade = uMode == 2 ? smoothstep(0.05, 0.95, 1.0 - vUv.y) : 1.0;
  fragColor = vec4(color, albedo.a * uAlpha * fade * uFade);
}`

const POST = `#version 300 es
precision mediump float;
uniform sampler2D uScene;
uniform vec2 uSize;
uniform float uBlur;
in vec2 vUv;
out vec4 fragColor;
vec3 tap(vec2 uv) {
  vec2 snapped = (floor(uv * uSize) + 0.5) / uSize;
  return texture(uScene, clamp(snapped, vec2(0.0), vec2(1.0))).rgb;
}
void main() {
  vec2 snapped = (floor(vUv * uSize) + 0.5) / uSize;
  vec3 base = texture(uScene, clamp(snapped, vec2(0.0), vec2(1.0))).rgb;
  float along = abs(vUv.y - 0.46);
  float amount = smoothstep(0.18, 0.42, along) * uBlur;
  vec3 soft = base;
  if (amount > 0.02) {
    vec2 step = vec2(0.0, 2.0) / uSize;
    soft = base * 0.4;
    soft += tap(vUv + step) * 0.2;
    soft += tap(vUv - step) * 0.2;
    soft += tap(vUv + step * 2.0) * 0.1;
    soft += tap(vUv - step * 2.0) * 0.1;
  }
  fragColor = vec4(mix(base, soft, amount), 1.0);
}`

const POST_VERT = `#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos;
  gl_Position = vec4(aPos * 2.0 - 1.0, 0.0, 1.0);
}`

export class Batch {
  private readonly gl: WebGL2RenderingContext
  private readonly program: WebGLProgram
  private readonly post: WebGLProgram
  private readonly quad: WebGLBuffer
  private readonly target: WebGLFramebuffer
  private readonly sceneTex: WebGLTexture
  private readonly textures = new Map<CanvasImageSource, WebGLTexture>()
  private readonly flat: WebGLTexture
  private viewW = 2
  private viewH = 2
  private scale = 1
  cssW = 2
  cssH = 2

  constructor(canvas: HTMLCanvasElement) {
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, premultipliedAlpha: false })
    if (!gl) throw new Error('webgl2')
    this.gl = gl
    this.program = program(gl, VERT, FRAG)
    this.post = program(gl, POST_VERT, POST)
    this.quad = gl.createBuffer() ?? (() => { throw new Error('buffer') })()
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1]), gl.STATIC_DRAW)
    this.sceneTex = gl.createTexture() ?? (() => { throw new Error('tex') })()
    this.target = gl.createFramebuffer() ?? (() => { throw new Error('fb') })()
    this.flat = this.makeFlat()
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
  }

  resize(cssW: number, cssH: number, scale: number): void {
    this.cssW = Math.max(2, Math.round(cssW))
    this.cssH = Math.max(2, Math.round(cssH))
    this.scale = scale
    this.viewW = this.cssW
    this.viewH = this.cssH
    const gl = this.gl
    gl.bindTexture(gl.TEXTURE_2D, this.sceneTex)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, this.cssW, this.cssH, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.target)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.sceneTex, 0)
  }

  begin(color: [number, number, number]): void {
    const gl = this.gl
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.target)
    gl.viewport(0, 0, this.cssW, this.cssH)
    gl.clearColor(color[0], color[1], color[2], 1)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
  }

  draw(sprite: SpriteDraw, sun: { ambient: [number, number, number]; dir: [number, number, number]; color: [number, number, number] }): void {
    const gl = this.gl
    gl.blendFunc(sprite.additive ? gl.ONE : gl.SRC_ALPHA, sprite.additive ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA)
    gl.useProgram(this.program)
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    const albedo = this.texture(sprite.albedo, sprite.mode === 2, sprite.fresh === true)
    const normal = sprite.normal ? this.texture(sprite.normal, false, false) : this.flat
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, albedo)
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, normal)
    const lights = (sprite.lights ?? []).slice(0, 4)
    set1i(gl, this.program, 'uAlbedo', 0)
    set1i(gl, this.program, 'uNormal', 1)
    set2f(gl, this.program, 'uView', this.viewW, this.viewH)
    set4f(gl, this.program, 'uRect', sprite.x, sprite.y, sprite.w, sprite.h)
    set1f(gl, this.program, 'uRot', sprite.rot ?? 0)
    set2f(gl, this.program, 'uPivot', sprite.pivotX ?? 0, sprite.pivotY ?? 0)
    set1f(gl, this.program, 'uFlip', sprite.flip ? 1 : 0)
    set1f(gl, this.program, 'uAlpha', sprite.alpha ?? 1)
    set1f(gl, this.program, 'uFade', 1)
    const tint = sprite.tint ?? [1, 1, 1]
    set3f(gl, this.program, 'uTint', tint[0], tint[1], tint[2])
    set1i(gl, this.program, 'uMode', sprite.mode ?? 0)
    set3f(gl, this.program, 'uAmbient', sun.ambient[0], sun.ambient[1], sun.ambient[2])
    set3f(gl, this.program, 'uSunDir', sun.dir[0], sun.dir[1], sun.dir[2])
    set3f(gl, this.program, 'uSunColor', sun.color[0], sun.color[1], sun.color[2])
    set1i(gl, this.program, 'uLightCount', lights.length)
    for (let i = 0; i < 4; i++) {
      const light = lights[i]
      set3f(gl, this.program, `uLightPos[${i}]`, light?.x ?? 0, light?.y ?? 0, light?.z ?? 28)
      set3f(gl, this.program, `uLightColor[${i}]`, light?.r ?? 0, light?.g ?? 0, light?.b ?? 0)
      set1f(gl, this.program, `uLightRadius[${i}]`, light?.radius ?? 1)
    }
    gl.drawArrays(gl.TRIANGLES, 0, 6)
  }

  present(blur: boolean): void {
    const gl = this.gl
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.viewport(0, 0, this.cssW * this.scale, this.cssH * this.scale)
    gl.disable(gl.BLEND)
    gl.useProgram(this.post)
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, this.sceneTex)
    set1i(gl, this.post, 'uScene', 0)
    set2f(gl, this.post, 'uSize', this.cssW, this.cssH)
    set1f(gl, this.post, 'uBlur', blur ? 1 : 0)
    gl.drawArrays(gl.TRIANGLES, 0, 6)
    gl.enable(gl.BLEND)
  }

  destroy(): void {
    const gl = this.gl
    gl.deleteProgram(this.program)
    gl.deleteProgram(this.post)
    gl.deleteBuffer(this.quad)
    gl.deleteFramebuffer(this.target)
    gl.deleteTexture(this.sceneTex)
    gl.deleteTexture(this.flat)
    for (const texture of this.textures.values()) gl.deleteTexture(texture)
    this.textures.clear()
  }

  private texture(source: CanvasImageSource, smooth: boolean, fresh: boolean): WebGLTexture {
    const gl = this.gl
    const cached = this.textures.get(source)
    if (cached && !fresh) return cached
    const texture = cached ?? gl.createTexture()
    if (!texture) throw new Error('tex')
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source as TexImageSource)
    if (!cached) {
      const filter = smooth ? gl.LINEAR : gl.NEAREST
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      this.textures.set(source, texture)
    }
    return texture
  }

  private makeFlat(): WebGLTexture {
    const gl = this.gl
    const texture = gl.createTexture()
    if (!texture) throw new Error('flat')
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([128, 128, 255, 255]))
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
    return texture
  }
}

function program(gl: WebGL2RenderingContext, vert: string, frag: string): WebGLProgram {
  const shader = (type: number, source: string): WebGLShader => {
    const compiled = gl.createShader(type)
    if (!compiled) throw new Error('shader')
    gl.shaderSource(compiled, source)
    gl.compileShader(compiled)
    if (!gl.getShaderParameter(compiled, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(compiled) ?? 'shader')
    }
    return compiled
  }
  const linked = gl.createProgram()
  if (!linked) throw new Error('program')
  gl.attachShader(linked, shader(gl.VERTEX_SHADER, vert))
  gl.attachShader(linked, shader(gl.FRAGMENT_SHADER, frag))
  gl.linkProgram(linked)
  if (!gl.getProgramParameter(linked, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(linked) ?? 'link')
  }
  return linked
}

function set1f(gl: WebGL2RenderingContext, shader: WebGLProgram, name: string, value: number): void {
  gl.uniform1f(gl.getUniformLocation(shader, name), value)
}
function set1i(gl: WebGL2RenderingContext, shader: WebGLProgram, name: string, value: number): void {
  gl.uniform1i(gl.getUniformLocation(shader, name), value)
}
function set2f(gl: WebGL2RenderingContext, shader: WebGLProgram, name: string, x: number, y: number): void {
  gl.uniform2f(gl.getUniformLocation(shader, name), x, y)
}
function set3f(gl: WebGL2RenderingContext, shader: WebGLProgram, name: string, x: number, y: number, z: number): void {
  gl.uniform3f(gl.getUniformLocation(shader, name), x, y, z)
}
function set4f(gl: WebGL2RenderingContext, shader: WebGLProgram, name: string, x: number, y: number, z: number, w: number): void {
  gl.uniform4f(gl.getUniformLocation(shader, name), x, y, z, w)
}
