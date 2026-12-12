import { CircleGeometry, Group, Mesh, MeshBasicMaterial, Sprite, SpriteMaterial } from 'three'
import type { BuildingId } from '../../data/buildings'
import { RENDER } from '../config'
import { cutout, streetTime } from './art'

const heights:Record<BuildingId,number> = {
  guild:7.16, tavern:5.87, alchemist:6.45, forge:5.42,
  shrine:8.24, market:5.1, gate:4.88,
}
const shade = new MeshBasicMaterial({color:0x23162a,transparent:true,opacity:.54,depthWrite:false})
const footprint = new CircleGeometry(1,20)
const smoke = new SpriteMaterial({transparent:true, depthWrite:false, toneMapped:false})
smoke.onBeforeCompile = shader => {
  shader.uniforms.clockTime=streetTime
  shader.fragmentShader='uniform float clockTime;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    vec2 p=floor(plumeUV*36.)/36.;
    float alpha=0.;
    for(int i=0;i<5;i++) {
      float life=fract(clockTime*.27+float(i)*.2);
      vec2 drift=vec2(.25+life*.42+sin(life*9.)*.047,life);
      alpha+=max(0.,1.-length(p-drift)/(.075+life*.17))*(1.-life);
    }
    diffuseColor=vec4(.89,.69,.56,alpha*.52);
  `)
  shader.fragmentShader='varying vec2 plumeUV;\n'+shader.fragmentShader
  shader.vertexShader='varying vec2 plumeUV;\n'+shader.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\nplumeUV=uv;')
}

export function house(id:BuildingId,level:number,width:number) {
  const group=new Group()
  const height=heights[id]*(1+.028*(level-1))
  const front=id==='gate'?RENDER.stair.modelFront:RENDER.yard.setBack+.18
  const face=cutout(id,height)
  const mid=width/2
  face.position.set(mid,.12,front)
  if (id==='guild') face.center.x=.4
  if (id==='gate') face.center.x=.56
  group.add(face)
  const shadow=new Mesh(footprint,shade)
  shadow.raycast=()=>{}
  shadow.rotation.x=-Math.PI/2
  shadow.position.set(mid,.112,front-.36)
  shadow.scale.set(width*.64,1.24,1)
  group.add(shadow)
  // Anchor each plume relative to the chimney on the same camera-facing plane.
  const chimney:Partial<Record<BuildingId,number[]>> = {guild:[.64,.95],tavern:[.71,.96],market:[.23,.91],forge:[.47,.83],alchemist:[.67,.85]}
  const vent=chimney[id]
  if (vent) {
    const [x,y]=vent
    const plume=new Sprite(smoke)
    plume.position.copy(face.position)
    plume.scale.set(2.1,2.5,1)
    plume.center.set(.25-(x-face.center.x)*face.scale.x/2.1,-(y-face.center.y)*height/2.5)
    plume.raycast=()=>{}
    group.add(plume)
  }
  return group
}
