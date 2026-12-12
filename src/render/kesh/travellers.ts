import { CircleGeometry, Group, Mesh, MeshBasicMaterial, Sprite, SpriteMaterial } from 'three'
import type { FigureSpec, PoseKind } from '../figures'
import type { SpeciesId } from '../../data/species'
import { RENDER } from '../config'
import { art, pixelMap } from './art'

export type { PoseKind }
export type Figure = ReturnType<typeof makeFigure>
export function isCorvi(species: SpeciesId) {
  return species === 'corvi' || species === 'human' || species === 'mirefolk'
}

// Two placeholder silhouettes with each species' own scale.
const disk = new CircleGeometry(.37,12)
export function makeFigure({species}: FigureSpec) {
  const corvi = isCorvi(species)
  const root = new Group()
  const source = art('pair')
  const map = source.clone()
  let facing = 1
  const sprite = new Sprite(new SpriteMaterial({ map, alphaTest: .4, transparent: false, toneMapped: false }))
  sprite.material.onBeforeCompile=shader=>{
    pixelMap(shader,RENDER.kesh.characterPixels)
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
      'diffuseColor *= textureGrad(map,pixelUV,vec2(mapTransform[0].x/artGrid.x,0.),vec2(0.,mapTransform[1].y/artGrid.y));')
  }
  // The ink occupies 90% and 96% of the cells respectively. Preserve the
  // rig heights, giving the goblin a wider silhouette relative to its height.
  const height = RENDER.sculpt.height[species]
  const size = height / (corvi ? .96 : .90)
  const width = size * (corvi ? .82 : species === 'stonebound' ? 1.22 : 1.09)
  sprite.scale.set(width,size,1)
  sprite.center.set(.5, corvi ? .015 : .078)
  const shadow = new Mesh(disk, new MeshBasicMaterial({
    color: 0x201327, opacity: .45, transparent: true, depthWrite: false,
  }))
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = .018
  shadow.scale.set(width*.94,width*.61,1)
  const wristR = new Group(), wristL = new Group()
  wristR.position.set(-.12,height*.59,.32)
  wristL.position.set(.12,height*.57,.3)
  root.add(shadow,sprite,wristR,wristL)
  return {
    root, wristR, wristL, width,
    setStep(phase:number, moving:boolean) {
      sprite.visible = !!source.image
      facing = (root.rotation.y || root.parent?.rotation.y || 0) < 0 ? -1 : 1
      const frame = moving ? Math.floor(Math.abs(phase)*RENDER.kesh.animationRate)%4 : 1
      map.repeat.set(facing*.248,.496)
      map.offset.set(frame/4+(facing<0 ? .249 : .001),corvi ? .002 : .502)
      sprite.position.set(0,0,0)
      sprite.material.rotation = 0
      sprite.material.color.setScalar(1)
      sprite.scale.y = size
    },
    setPose(kind:PoseKind, t:number) {
      const lift = Math.sin(Math.PI*t)
      if (kind==='cheer') sprite.position.y = .17*lift
      if (kind==='attack') sprite.material.rotation = -facing*.23*lift
      if (kind==='block') sprite.scale.y = size*(1-.11*lift)
      if (kind==='hit') {
        sprite.material.rotation = facing*.19*lift
        sprite.material.color.setRGB(1,1-lift*.68,1-lift*.68)
      }
    },
    setCarry(on:boolean) { sprite.scale.y *= on ? .96 : 1 },
    setGlow(seconds:number) { sprite.material.color.multiplyScalar(.98+.02*Math.cos(seconds*3)) },
    dispose() { sprite.material.dispose(); map.dispose(); shadow.material.dispose() },
  }
}
