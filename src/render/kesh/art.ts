import {
  MeshBasicMaterial, PlaneGeometry, Sprite, SpriteMaterial, Vector4, BufferGeometry, DoubleSide, Float32BufferAttribute, Group, Mesh, MeshLambertMaterial,
  NearestFilter, NearestMipmapLinearFilter, SRGBColorSpace, TextureLoader, type Texture,
} from 'three'

import { RENDER } from '../config'

export const hd = true
type Page = 'hall' | 'chapel' | 'quay' | 'wares' | 'vista' | 'mill' | 'guild' | 'materials' | 'shops' | 'skyline' | 'pair'
const textures = new Map<Page, Texture>()
export function art(page: Page): Texture {
  let map = textures.get(page)
  if (!map) {
    map = new TextureLoader().load(import.meta.env.BASE_URL + 'kesh/' + page + '.webp', () => {
      document.documentElement.dataset.streetArt = [...textures].filter(([,t])=>t.image).map(([id])=>id).join(' ')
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
      shader.vertexShader='attribute vec4 grid; varying vec4 tileGrid;\n'+shader.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n tileGrid=grid;')
      shader.fragmentShader='varying vec4 tileGrid;\n'+shader.fragmentShader.replace('#include <map_fragment>', `
        vec2 stepUV=tileGrid.zw;
        vec2 cell=tileGrid.xy+(floor((vMapUv-tileGrid.xy)/stepUV)+.5)*stepUV;
        diffuseColor*=textureGrad(map,cell,vec2(stepUV.x,0.),vec2(0.,stepUV.y));
      `).replace('#include <emissivemap_fragment>', `
        vec3 ink = diffuseColor.rgb;
        float warm = smoothstep(.48, .96, ink.r) * smoothstep(.16, .49, ink.g) * (1. - smoothstep(.1, .46, ink.b));
        float green = smoothstep(.45, .94, ink.g) * (1. - smoothstep(.25, .7, ink.r));
        totalEmissiveRadiance += ink * (.105 + warm * 2.35 + green * .94);
        if (vMapUv.x < 0.) {
          diffuseColor.rgb = vec3(.012);
          vec3 glass = vMapUv.x < -.6 ? vec3(4.8,1.72,.31) : vec3(.26,2.24,1.19);
          // Dark brass frame and a narrow vertical glazing bar.
          float u = fract(vMapUv.x * 10.);
          float inset = min(min(u,1.-u),min(vMapUv.y,1.-vMapUv.y));
          float pane = smoothstep(.085,.14,inset)*smoothstep(.018,.065,abs(u-.5));
          totalEmissiveRadiance = mix(vec3(.054,.024,.016),glass*(.46+.58*vMapUv.y),pane)*vColor.rgb;
        }
      `)
    }
    materials.set(page, mat)
  }
  return mat
}
type Point = [number, number, number]
type Batch = { grid: number[]; points: number[]; uv: number[]; shades: number[] }

/** Batch by atlas page, including trim, so added architectural detail costs no extra draws. */
export class Mason {
  private batches = new Map<Page, Batch>()
  quad(tile: Tile, a: Point, b: Point, c: Point, d: Point, shade = 1) {
    const [page, x, y, w, h] = tile
    let batch = this.batches.get(page)
    if (!batch) {
      batch = { grid: [], points: [], uv: [], shades: [] }
      this.batches.set(page, batch)
    }
    const l = x + .003, r = x + w - .003, top = 1 - y - .003, bot = 1 - y - h + .003
    batch.points.push(...a, ...b, ...c, ...a, ...c, ...d)
    batch.uv.push(l, bot, r, bot, r, top, l, bot, r, top, l, top)
    const cells = (p:Point) => Math.max(1,Math.round(RENDER.kesh.environmentPixels*Math.hypot(p[0]-a[0],p[1]-a[1],p[2]-a[2])))
    const du=(r-l)/cells(b), dv=(top-bot)/cells(d)
    for (let i = 0; i < 6; i++) {
      batch.shades.push(shade, shade, shade)
      batch.grid.push(l,bot,du,dv)
    }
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
      geo.setAttribute('grid', new Float32BufferAttribute(b.grid, 4))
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

// All painted cutouts share their atlas. The UV rectangle is in source
// pixels, so a neighbouring sprite cannot bleed into a transparent border.
export const streetTime = { value: 0 }
export const twilight = { value: 0 }
export const millTime = { value: 0 }
const cuts = {
  guild:['hall',47,3,618,617], tavern:['hall',631,3,1239,616],
  alchemist:['hall',40,621,597,1246], forge:['hall',620,621,1245,1244],
  shrine:['chapel',202,0,513,631], gate:['chapel',753,85,1246,625],
  market:['chapel',18,640,618,1242], homes:['chapel',647,637,1235,1244],
  arch:['quay',640,0,1250,631], blue:['quay',0,645,621,1252], red:['quay',624,642,1251,1252],
  fountain:['wares',4,5,416,418], tree:['wares',421,0,839,426], lamp:['wares',909,0,1207,419],
  bench:['wares',9,453,401,811], crates:['wares',419,437,825,805], pot:['wares',888,420,1213,805],
  boat:['wares',6,840,420,1246], anvil:['wares',433,816,825,1247], flowers:['wares',834,879,1248,1238],
  mill:['mill',55,0,859,887], wheel:['mill',998,107,1664,774],
} as const
type Cut = keyof typeof cuts
// Front-edge contact row in the source atlas. Roof overhangs and the
// transparent pixels below a doorstep are not part of its footprint.
const sill = {
  guild:598, tavern:580, alchemist:1217, forge:1216, market:1204,
  shrine:617, gate:598, arch:606, mill:850, homes:1189, red:1180, blue:1180,
}
type Facade = keyof typeof sill
const paint = new Map<Cut,SpriteMaterial | MeshBasicMaterial>()
const panel = new PlaneGeometry(1,1)

// Quantise local coordinates before atlas transforms, so flipping a walk
// cycle or turning the wheel never moves the grid across the artwork.
export function pixelMap(shader:Parameters<SpriteMaterial['onBeforeCompile']>[0], density:number) {
  shader.vertexShader='varying vec2 artGrid,artUV;\n'+shader.vertexShader.replace('#include <uv_vertex>',`
    #include <uv_vertex>
    artUV=uv;
    vec2 extent=vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));
    artGrid=max(vec2(1.),floor(extent*${density.toFixed(1)}+.5));
  `)
  shader.fragmentShader='varying vec2 artGrid,artUV; uniform mat3 mapTransform;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    vec2 cellUV=(min(floor(artUV*artGrid),artGrid-1.)+.5)/artGrid;
    vec2 pixelUV=(mapTransform*vec3(cellUV,1.)).xy;
    #include <map_fragment>
  `)
}

function inkMaterial(id:Cut) {
  const [page,x,y,r,b] = cuts[id]
  let mat=paint.get(id)
  if (!mat) {
    const map=art(page)
    const options={map,transparent:false,alphaTest:.45,toneMapped:false}
    mat=id in sill || id==='wheel'
      ? new MeshBasicMaterial({...options,side:DoubleSide})
      : new SpriteMaterial(options)
    const w=page==='mill'?1774:1254, h=page==='mill'?887:1254
    const rect=new Vector4(x/w,1-b/h,(r-x)/w,(b-y)/h)
    mat.customProgramCacheKey=()=> 'paint-'+(['shrine','gate','wheel','pot','fountain'].includes(id)?id:'street')
    mat.onBeforeCompile=shader=>{
      pixelMap(shader,RENDER.kesh.environmentPixels)
      Object.assign(shader.uniforms,{clockTime:streetTime, dusk:twilight, spin:millTime, frame:{value:rect},
        phase:{value:x*.053+y*.039}})
      shader.fragmentShader = 'uniform vec4 frame; uniform float phase, clockTime, dusk, spin;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
        vec2 p = pixelUV;
        ${id==='wheel'?`
          float a=spin;
          p=mat2(cos(a),sin(a),-sin(a),cos(a))*(p-.5)+.5;
          p=clamp(p,vec2(.001),vec2(.999));
        `:''}
        // Fold the front elevation about its centreline, excluding the painted side wall.
        ${id==='shrine'?`
          float centre=mix(.5,.444,smoothstep(.28,.88,p.y));
          p.x=centre+abs(p.x-.5);
        `:id==='gate'?'p.x=.5+abs(p.x-.5);':''}
        ${id==='pot'?`
          p.x+=.067*sin(p.y*17.-clockTime*3.)*smoothstep(.69,1.,p.y);
        `:''}
        vec2 footprint=frame.zw/artGrid;
        vec4 ink=textureGrad(map,frame.xy+p*frame.zw,vec2(footprint.x,0.),vec2(0.,footprint.y));
        ${id==='wheel'?`
          // Broken ribbons of water and soft reflected light at the foot.
          vec2 w=pixelUV;
          float drop=.5+.5*sin(w.y*31.+spin*19.+sin(floor(w.x*46.)*6.)*3.);
          float fall=(1.-smoothstep(.012,.086,abs(w.x-.16-.3*pow(w.y,5.))))*(1.-smoothstep(.64,.83,w.y));
          float foam=1.-smoothstep(.018,.115,length((w-vec2(.29,.06))*vec2(.42,1.)));
          float veil=max(fall,foam)*(.45+.55*drop);
          vec3 spray=mix(vec3(.032,.095,.115),vec3(.29,.49,.54),veil);
          ink.rgb=mix(ink.a>.44?ink.rgb:spray,spray,veil*.76);
          ink.a=max(ink.a,veil);
        `:''}
        ${id==='gate'?`
          if (p.y < .272 && p.x < .61) ink=vec4(.009,.006,.014,1.);
        `:''}
        ${id==='pot'?`
          for(int i=0;i<5;i++){
            float life=fract(clockTime*.64+float(i)*.2);
            vec2 centre=vec2(.51+.19*sin(float(i)*4.+life*2.),.65+.32*life);
            if (length(p-centre)<.028*(1.-life*.65)) ink=vec4(.36,1.,.22,1.);
          }
        `:''}
        if (ink.a < .45) discard;
        ${id==='fountain'?`
          float drop=fract(p.y*5.+clockTime*2.6+sin(floor(p.x*50.)*6.));
          if (ink.b>ink.r && drop>.56) ink.rgb+=vec3(.12,.27,.36)*drop;
        `:''}
        float time=clockTime+phase;
        float lamp=smoothstep(.46,.94,ink.r)*smoothstep(.12,.52,ink.g)*(1.-smoothstep(.14,.65,ink.b));
        float shimmer=.22*sin(time*5.+floor(p.x*8.))+.09*sin(time*9.7+p.y*4.);
        vec3 paint=ink.rgb*mix(vec3(.91,.86,.91),vec3(.29,.36,.64),dusk);
        paint+=lamp*vec3(1.,.48,.115)*(.8+dusk*1.65+shimmer);
        ${id==='pot'?`
          // Keep the iron lip still as bubbles rise through the painted vapour.
          vec2 brew=(p-vec2(.53,.65))*vec2(1.,3.5);
          float ripple=.5+.5*sin(length(brew)*36.-time*5.);
          if (length(brew)<.23 && ink.g>ink.r) paint+=vec3(.17,1.2,.26)*(.42+ripple);
          if (p.y>.68 && ink.g>ink.r*1.65) paint+=ink.rgb*(.7+.44*sin(time*3.+p.y*22.));
        `:''}
        ${id==='wheel'?`
          float timber=step(ink.b,ink.r);
          paint=mix(paint,ink.rgb*vec3(.43,.40,.45)+vec3(.026,.015,.025),timber);
        `:''}
        diffuseColor *= vec4(paint,ink.a);
      `)
    }
    paint.set(id,mat)
  }
  return mat
}

export function cutout(id:Exclude<Cut,Facade|'wheel'>, height:number) {
  const [,x,y,r,b] = cuts[id]
  const sprite=new Sprite(inkMaterial(id) as SpriteMaterial)
  sprite.center.set(.5,.027)
  sprite.scale.set(height*(r-x)/(b-y),height,1)
  return sprite
}

// Keep the foot of the art on the local X axis. The parent owns elevation
// and yaw. Neither camera pitch nor screen aspect changes these vertices.
export function facade(id:Facade,height:number,anchor=.5) {
  const [,x,y,r,b]=cuts[id]
  const root=new Group()
  const mesh=new Mesh(panel,inkMaterial(id))
  const width=height*(r-x)/(b-y)
  const base=(b-sill[id])/(b-y)
  mesh.scale.set(width,height,1)
  mesh.position.set((.5-anchor)*width,(.5-base)*height,0)
  root.add(mesh)
  return {root,width,base}
}

export function millWheel(size:number) {
  const wheel=new Mesh(panel,inkMaterial('wheel'))
  wheel.scale.set(size,size,1)
  // Rotate the timber between the rims with the painted spokes. Water stays vertical.
  const drum=new Mason()
  const point=(i:number,z:number):Point=>{
    const a=i*Math.PI/16
    return [Math.cos(a)*size*.456,Math.sin(a)*size*.456,z]
  }
  for (let i=0;i<32;i++) {
    drum.quad(tiles.beam,point(i,-.44),point(i,0),point(i+.96,0),point(i+.96,-.44),i%2?.76:1.12)
  }
  const blades=drum.finish(false)
  const axle=new Group()
  axle.add(wheel,blades)
  return {axle,blades}
}
