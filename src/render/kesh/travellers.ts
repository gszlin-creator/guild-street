import { CircleGeometry, Group, Mesh, MeshBasicMaterial, Sprite, SpriteMaterial } from 'three'
import type { Figure } from '../figures'
import { RENDER } from '../config'
import { art } from './art'

/** Two scenery actors only. No roster, equipment, or save representation. */
export function visitor(corvi: boolean): Pick<Figure, 'root' | 'setStep' | 'setCarry'> {
  const root = new Group()
  const source = art('pair')
  const map = source.clone()
  let ready = false
  const sprite = new Sprite(new SpriteMaterial({ map, alphaTest: .4, transparent: false, toneMapped: false }))
  // The ink occupies 90% and 96% of the cells respectively. Preserve the
  // rig heights, giving the goblin a wider silhouette relative to its height.
  const size = corvi ? RENDER.sculpt.height.corvi / .96 : RENDER.sculpt.height.goblin / .90
  sprite.scale.set(size * (corvi ? .82 : 1.09), size, 1)
  sprite.center.set(.5, corvi ? .015 : .078)
  const shadow = new Mesh(new CircleGeometry(.37, 12), new MeshBasicMaterial({
    color: 0x201327, opacity: .45, transparent: true, depthWrite: false,
  }))
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = .018
  root.add(shadow, sprite)
  return {
    root,
    setStep(phase, moving) {
      if (!ready && source.image) {
        map.image = source.image
        map.needsUpdate = true
        ready = true
      }
      sprite.visible = ready
      const frame = moving ? Math.floor(phase * RENDER.kesh.animationRate) % 4 : 1
      const left = root.rotation.y < 0
      map.repeat.set(left ? -.248 : .248, .496)
      map.offset.set(frame / 4 + (left ? .249 : .001), corvi ? .002 : .502)
    },
    setCarry() { /* Travellers always wear their packs. */ },
  }
}
