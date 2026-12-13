import { Texture } from 'three'
import { art } from './art'

type Page = 'pair' | 'folk' | 'kin'
export const outfits = ['Original', 'Tide', 'Ember', 'Iris'] as const
export function outfitIndex(hero:{seed?:number; outfit?:number}) {
  return hero.outfit ?? Math.abs(Math.floor(hero.seed ?? 0)) % outfits.length
}

// Shoulder centre, width and waist as fractions of each painted cell, in atlas order.
const cuts: Record<Page, [number,number,number,number][]> = {
  pair:[[.49,.40,.32,.63],[.49,.36,.32,.68]],
  folk:[[.49,.40,.31,.63],[.48,.44,.36,.65],[.48,.38,.29,.67],[.47,.34,.48,.61]],
  kin:[[.50,.38,.30,.62],[.48,.40,.38,.65],[.50,.38,.32,.63]],
}
const dyes = [
  ['#082c38','#17767b','#62d8c1','#ffdf8b'],
  ['#4b1720','#ad3925','#f8893e','#ffe2a3'],
  ['#291941','#6550a5','#ba93d9','#ffcf70'],
]
const cache = new Map<string,Texture>()

/** Bake stitched accessories once per sheet. All four poses share the same shoulder anchor. */
export function dressed(page:Page,index:number):Texture {
  const base=art(page)
  if (!dyes[index-1] || typeof document==='undefined') return base
  const key=page+index
  const cached=cache.get(key)
  if (cached) return cached
  const canvas=document.createElement('canvas')
  const result=new Texture(canvas)
  result.colorSpace=base.colorSpace
  result.magFilter=base.magFilter
  result.minFilter=base.minFilter
  cache.set(key,result)
  const paint=()=>{
    const img=base.image as HTMLImageElement
    canvas.width=img.width
    canvas.height=img.height
    const c=canvas.getContext('2d')!
    c.drawImage(img,0,0)
    const w=img.width/4,h=img.height/cuts[page].length
    const [shadow,mid,light,trim]=dyes[index-1]
    cuts[page].forEach(([x,y,width,waist],row)=>{
      for(let i=0;i<4;i++){
        c.save()
        c.globalAlpha=.91
        c.translate((i+x)*w,(row+y)*h)
        c.scale(width*w/30,(waist-y)*h/26)
        const patch=(fill:string,...points:number[])=>{
          c.beginPath()
          for(let j=0;j<points.length;j+=2)c.lineTo(points[j],points[j+1])
          c.closePath()
          const shade=c.createLinearGradient(-5,-4,3,26)
          shade.addColorStop(0,fill)
          shade.addColorStop(.32,fill)
          shade.addColorStop(.84,shadow)
          shade.addColorStop(1,fill)
          c.fillStyle=fill===trim ? trim : shade
          c.fill()
          c.lineWidth=1
          c.strokeStyle=shadow
          c.stroke()
        }
        if(index===1){
          // Split travelling cloak, folded back behind the arm.
          patch(shadow,-10,0,0,7,-10,32,-28,39,-20,21)
          patch(mid,-10,0,-3,9,-14,30,-26,36,-17,17)
          patch(light,-10,3,-18,28,-24,32)
          patch(trim,-26,34,-12,28,-13,31,-27,37)
          patch(mid,-14,0,0,-4,16,3,9,11,-4,8,-15,14)
          patch(light,-14,0,0,-4,16,3,8,5,-3,1)
        } else if(index===2){
          // Cross-body baldric and stepped brigandine plates.
          patch(mid,11,0,16,6,-10,30,-16,26)
          patch(trim,12,1,14,3,-14,28,-15,26)
          for(let n=2;n>=0;n--){
            c.save()
            c.translate(-n,5*n)
            patch(mid,-13,1,-6,-4,1,-2,5,6,-5,10,-15,8)
            patch(light,-13,1,-6,-4,1,-2,-5,0)
            patch(trim,-15,6,-5,8,5,4,5,6,-5,10,-15,8)
            c.restore()
          }
        } else {
          // High cowl with a pointed, gold-edged stole.
          patch(mid,0,0,12,4,7,22,12,36,3,41,-1,25)
          patch(light,3,5,7,9,4,23,8,34,4,36,1,23)
          patch(trim,2,36,11,32,12,35,3,39)
          patch(mid,-16,-5,0,-2,16,0,11,10,0,14,-11,7)
          patch(light,-16,-5,-1,1,16,0,12,5,0,7,-12,2)
        }
        const pin=index===2?-5:6
        patch(trim,pin-4,6,pin,2,pin+4,6,pin,10)
        c.fillStyle='#fff5c7'
        c.fillRect(pin-1,4,2,2)
        c.restore()
      }
    })
    result.needsUpdate=true
  }
  if(base.image) paint()
  else window.addEventListener('kesh-'+page,paint,{once:true})
  return result
}
