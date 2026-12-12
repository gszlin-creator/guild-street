import { CANAL } from '../buildings'
import { RENDER } from '../config'
import { Group, Mesh, MeshStandardMaterial, PlaneGeometry } from 'three'
import { besideCanal } from '../canal'
import { streetBounds } from '../edges'
import { pitRect } from '../layout'
import { art } from './art'

const surfaces = new Map<string, Group>()

/** Atlas pavers stop at both canal banks and wrap around the open stair. */
export function paving(wet: boolean, snow: boolean) {
  const key = snow ? 'snow' : wet ? 'rain' : 'dry'
  const cached = surfaces.get(key)
  if (cached) return cached.clone()
  const group = new Group()
  const mat = new MeshStandardMaterial({
    map: art('materials'), color: snow ? 0xe1edff : wet ? 0xa7b3d9 : 0xfff1de,
    roughness: wet && !snow ? .31 : .89, metalness: wet && !snow ? .18 : 0,
  })
  mat.customProgramCacheKey = () => 'kesh-road-' + key
  mat.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', `
      vec2 cell = fract(vMapUv);
      vec2 tile = vec2(.504) + cell * .492;
      vec3 sett = texture2D(map, tile).rgb;
      float variation = .88 + .12 * sin(vMapUv.x * 4.8 + vMapUv.y * 3.);
      float value = dot(sett,vec3(.29,.58,.13));
      vec3 cool = value * vec3(.85,.90,1.2);
      diffuseColor.rgb *= (mix(cool,sett,.33) * 1.65 + vec3(.014,.018,.035)) * variation;
      ${snow ? 'diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.74,.8,.92), smoothstep(.025,.22,sett.r));' : ''}
    `)
  }
  function patch(a: number, b: number, z0: number, z1: number) {
    if (a >= b || z0 >= z1) return
    const geom = new PlaneGeometry(b-a,z1-z0)
    geom.rotateX(-Math.PI/2)
    geom.translate((a+b)/2,RENDER.kesh.pavingY,(z0+z1)/2)
    const p = geom.getAttribute('position')
    const uv = geom.getAttribute('uv')
    for (let i=0;i<p.count;i++) uv.setXY(i,p.getX(i)/2.35,-p.getZ(i)/2.12)
    const mesh = new Mesh(geom,mat)
    mesh.receiveShadow = true
    group.add(mesh)
  }
  function band(a: number,b: number,z0: number,z1: number) {
    const r = RENDER.kesh.basin
    const mid = (CANAL.x0+CANAL.x1)/2
    if (b <= mid-r.half || a >= mid+r.half) return patch(a,b,z0,z1)
    patch(a,b,z0,r.near)
    patch(a,mid-r.half,r.near,r.far)
    patch(mid+r.half,b,r.near,r.far)
    patch(a,b,r.far,z1)
  }
  const { left, right } = streetBounds()
  const pit = pitRect()
  for (const [a,b] of besideCanal(left,right)) {
    if (b <= pit.x0 || a >= pit.x1) band(a,b,-6.8,17.28)
    else {
      band(a,pit.x0,-6.8,17.28)
      band(pit.x1,b,-6.8,17.28)
      band(pit.x0,pit.x1,-6.8,pit.z0)
      band(pit.x0,pit.x1,pit.z1,17.28)
    }
  }
  surfaces.set(key,group)
  return group.clone()
}
