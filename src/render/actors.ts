import type { Hero } from '../sim/types'
import { RENDER } from './config'
import { isCorvi } from './kesh/travellers'
import { art } from './kesh/art'

/** Cards draw the idle cell directly, including when the atlas arrives after the UI. */
export function portrait(hero: Pick<Hero,'species'>, full:boolean) {
  const canvas = document.createElement('canvas')
  const {width,height} = RENDER.portrait
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')!
  ctx.imageSmoothingEnabled = false
  const pair = art('pair')
  const bird = isCorvi(hero.species)
  function paint() {
    const img = pair.image as HTMLImageElement
    const w = img.width/4, h = img.height/2
    const ratio = bird ? .82 : 1.09
    const size = full ? Math.min(height,width/ratio) : height*1.44
    ctx.drawImage(img,w,bird?h:0,w,h,(width-size*ratio)/2,full?height-size:0,size*ratio,size)
  }
  if (pair.image) paint()
  if (!pair.image) window.addEventListener('kesh-portraits',paint,{once:true})
  return canvas
}
