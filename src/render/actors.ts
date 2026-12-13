import type { Hero } from '../sim/types'
import { RENDER } from './config'
import { travellers } from './kesh/travellers'
import { art } from './kesh/art'

/** Cards draw the idle cell directly, including when the atlas arrives after the UI. */
export function portrait(hero: Pick<Hero,'species'>, full:boolean) {
  const canvas = document.createElement('canvas')
  const {width,height} = RENDER.portrait
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')!
  ctx.imageSmoothingEnabled = false
  const {page,row,rows,ratio} = travellers[hero.species]
  const pair = art(page)
  function paint() {
    const img = pair.image as HTMLImageElement
    const w = img.width/4, h = img.height/rows
    const size = full ? Math.min(height,width/ratio) : height*1.44
    ctx.drawImage(img,w,row*h,w,h,(width-size*ratio)/2,full?height-size:0,size*ratio,size)
  }
  if (pair.image) paint()
  if (!pair.image) window.addEventListener('kesh-'+page,paint,{once:true})
  return canvas
}
