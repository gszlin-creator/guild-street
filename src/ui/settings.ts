import { btn, el } from './dom'
import { svg } from './icons'
import { displaySettings, type Ui } from './views'

const key='guild-street-ui-scale'
const sizes=[85,90,95,100,105,110,115,120]

export function mountSettings(side:HTMLElement,ui:()=>Ui) {
  const gear=el('button','icon-btn settings-toggle')
  gear.type='button'
  gear.setAttribute('aria-label','Settings')
  gear.setAttribute('aria-haspopup','dialog')
  gear.dataset.testid='settings'
  gear.append(svg('settings'))
  side.append(gear)

  const panel=el('dialog','preferences')
  panel.setAttribute('aria-labelledby','settings-title')
  const title=el('h2','','Settings')
  title.id='settings-title'
  const scale=el('div','scale-controls')
  const value=el('output')
  value.setAttribute('aria-live','polite')
  const smaller=btn('−','ghost',()=>apply(percent-5))
  const larger=btn('+','ghost',()=>apply(percent+5))
  smaller.setAttribute('aria-label','Decrease UI scale')
  larger.setAttribute('aria-label','Increase UI scale')
  const reset=btn('Reset','ghost small',()=>apply(100))
  scale.append(smaller,value,larger,reset)
  const options=el('div')
  const close=btn('Done','',()=>panel.close())
  let percent=100
  function apply(next:number,save=true) {
    percent=sizes.includes(next)?next:100
    document.documentElement.style.setProperty('--ui-scale',String(percent/100))
    value.value=percent+'%'
    smaller.disabled=percent===sizes[0]
    larger.disabled=percent===sizes[sizes.length-1]
    if(save) {
      try { localStorage.setItem(key,String(percent)) } catch { /* Session only. */ }
    }
  }
  try { apply(Number(localStorage.getItem(key)),false) } catch { apply(100,false) }
  panel.append(title,el('h3','','UI scale'),scale,options,close)
  document.body.append(panel)
  function refresh() {
    options.replaceChildren(displaySettings(ui()))
  }
  options.addEventListener('click',event=>{
    if(!(event.target instanceof Element)) return
    const id=event.target.closest('button')?.dataset.testid
    if(!id) return
    refresh()
    options.querySelector<HTMLButtonElement>('[data-testid="'+id+'"]')?.focus()
  })
  gear.onclick=()=>{
    refresh()
    panel.showModal()
    panel.scrollTop=0
  }
  panel.onclose=()=>gear.focus({preventScroll:true})
}
