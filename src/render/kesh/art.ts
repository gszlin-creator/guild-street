import {
  BufferGeometry, DoubleSide, Float32BufferAttribute, Group, Mesh, MeshLambertMaterial,
  NearestFilter, NearestMipmapLinearFilter, SRGBColorSpace, TextureLoader, type Texture,
} from 'three'

export const hd = true
type Page = 'guild' | 'materials' | 'shops' | 'skyline' | 'pair'
const textures = new Map<Page, Texture>()
export function art(page: Page): Texture {
  let map = textures.get(page)
  if (!map) {
    map = new TextureLoader().load(import.meta.env.BASE_URL + 'kesh/' + page + '.webp', () => {
      if (page === 'pair') window.dispatchEvent(new Event('kesh-portraits'))
    })
    map.colorSpace = SRGBColorSpace
    map.magFilter = NearestFilter
    map.minFilter = NearestMipmapLinearFilter
    textures.set(page, map)
  }
  return map
}

// Region coordinates start at the top left of the source.
export type Tile = readonly [Page, number, number, number, number]
export const tiles = {
  // Negative U selects solid luminous glass in the same atlas batch.
  amber: ['guild', -.8, 0, .1, 1],
  jade: ['guild', -.5, 0, .1, 1],
  guild: ['guild', 0, 0, 1, 1],
  tavern: ['shops', 0, 0, .5, .5],
  alchemist: ['shops', .5, 0, .5, .5],
  forge: ['shops', 0, .5, .5, .5],
  market: ['shops', .5, .5, .5, .5],
  shrine: ['materials', 0, .5, .5, .5],
  gate: ['materials', .5, .5, .5, .5],
  slate: ['materials', 0, 0, .5, .5],
  stone: ['materials', .5, 0, .5, .5],
  bay: ['guild', .065, .05, .22, .9],
  dormer: ['guild', .068, .12, .2, .29],
  beam: ['guild', .08, .005, .21, .03],
  masonry: ['materials', .502, .506, .085, .16],
  pennant: ['guild', .37, .11, .26, .38],
  awning: ['shops', .018, .205, .167, .082],
  canopy: ['shops', .565, .68, .38, .055],
} satisfies Record<string, Tile>

const materials = new Map<Page, MeshLambertMaterial>()
function painted(page: Page) {
  let mat = materials.get(page)
  if (!mat) {
    mat = new MeshLambertMaterial({ map: art(page), side: DoubleSide, vertexColors: true })
    // Isolate bright glass and lantern cores in linear space. Stone stays moonlit.
    mat.onBeforeCompile = shader => {
      shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', `
        vec3 ink = diffuseColor.rgb;
        float warm = smoothstep(.48, .96, ink.r) * smoothstep(.16, .49, ink.g) * (1. - smoothstep(.1, .46, ink.b));
        float green = smoothstep(.45, .94, ink.g) * (1. - smoothstep(.25, .7, ink.r));
        totalEmissiveRadiance += ink * (.105 + warm * 2.35 + green * .94);
        if (vMapUv.x < 0.) {
          diffuseColor.rgb = vec3(.012);
          vec3 glass = vMapUv.x < -.6 ? vec3(4.8,1.72,.31) : vec3(.26,2.24,1.19);
          totalEmissiveRadiance = glass * (.45 + .65 * vMapUv.y) * vColor.rgb;
        }
      `)
    }
    materials.set(page, mat)
  }
  return mat
}
type Point = [number, number, number]
type Batch = { points: number[]; uv: number[]; shades: number[] }

/** Batch by atlas page, including trim, so added architectural detail costs no extra draws. */
export class Mason {
  private batches = new Map<Page, Batch>()
  quad(tile: Tile, a: Point, b: Point, c: Point, d: Point, shade = 1) {
    const [page, x, y, w, h] = tile
    let batch = this.batches.get(page)
    if (!batch) {
      batch = { points: [], uv: [], shades: [] }
      this.batches.set(page, batch)
    }
    const l = x + .003, r = x + w - .003, top = 1 - y - .003, bot = 1 - y - h + .003
    batch.points.push(...a, ...b, ...c, ...a, ...c, ...d)
    batch.uv.push(l, bot, r, bot, r, top, l, bot, r, top, l, top)
    for (let i = 0; i < 6; i++) batch.shades.push(shade, shade, shade)
  }

  front(tile: Tile, x: number, y: number, z: number, w: number, h: number, shade = 1) {
    this.quad(tile, [x,y,z], [x+w,y,z], [x+w,y+h,z], [x,y+h,z], shade)
  }

  box(tile: Tile, x: number, y: number, z: number, w: number, h: number, depth: number, side: Tile = tile) {
    const back = z - depth, right = x+w, top = y+h
    this.front(tile, x,y,z,w,h)
    this.front(side, right,y,back,-w,h,.72)
    for (const edge of [x,right]) {
      const a = edge === x ? back : z, b = edge === x ? z : back
      this.quad(side,[edge,y,a],[edge,y,b],[edge,top,b],[edge,top,a],.83)
    }
    this.quad(side,[x,top,z],[right,top,z],[right,top,back],[x,top,back])
  }

  finish(shadows = true): Group {
    const group = new Group()
    for (const [page, b] of this.batches) {
      const geo = new BufferGeometry()
      geo.setAttribute('position', new Float32BufferAttribute(b.points, 3))
      geo.setAttribute('uv', new Float32BufferAttribute(b.uv, 2))
      geo.setAttribute('color', new Float32BufferAttribute(b.shades, 3))
      geo.computeVertexNormals()
      const mesh = new Mesh(geo, painted(page))
      mesh.castShadow = shadows
      mesh.receiveShadow = true
      group.add(mesh)
    }
    return group
  }
}
