import { DUNGEON } from '../data/dungeon'
import { MONSTERS } from '../data/monsters'
import { DungeonStage } from '../render/dungeon/stage'
import type { Beat } from '../render/dungeon/script'
import type { GameState, Hero, Party } from '../sim/types'
import { el } from './dom'
import './dungeon.css'

const COLLAPSE_KEY = 'guild-street-dungeon-collapsed'

export interface DungeonDock {
  frame(state: GameState, nowMs: number): void
}

function readCollapsed(): boolean {
  try {
    return localStorage.getItem(COLLAPSE_KEY) === '1'
  } catch {
    return false
  }
}

function writeCollapsed(on: boolean): void {
  try {
    localStorage.setItem(COLLAPSE_KEY, on ? '1' : '0')
  } catch {
    /* private mode */
  }
}

function floorName(n: number): string {
  const floor = DUNGEON.floors[Math.min(DUNGEON.floors.length, Math.max(1, n)) - 1]
  return floor.name
}

function listNames(ids: string[]): string {
  const counts = new Map<string, number>()
  for (const id of ids) counts.set(id, (counts.get(id) ?? 0) + 1)
  const parts = [...counts].map(([id, n]) => {
    const name = MONSTERS[id as keyof typeof MONSTERS].name
    return n > 1 ? `${n} ${name.toLowerCase()}s` : name.toLowerCase().startsWith('the ') ? name : `a ${name.toLowerCase()}`
  })
  if (parts.length <= 1) return parts.join('')
  return `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`
}

/** A few characters on a party's switch button: where it is, or that it needs you. */
export function partyHint(party: Party): string {
  if (party.flare) return 'Flare!'
  if (party.phase === 'marching') return 'Stair'
  if (party.phase === 'returning') return 'Home'
  return `F${party.floor}`
}

/** What the caption under the window says. */
export function caption(party: Party, beat: Beat | null): string {
  if (party.flare) return `Flare up: ${party.flare.reason || 'they need you'}`
  if (party.phase === 'marching') return 'Down the wet stair'
  if (party.phase === 'returning') return party.gold > 0 ? `Heading home with ${party.gold} gold` : 'Heading home'
  if (!beat) return floorName(party.floor)
  if (beat.arrive < 1 && beat.waveIndex === 0) return `Floor ${party.floor}: ${floorName(party.floor)}`
  const alive = beat.foes.filter((f) => f.hp > 0).map((f) => f.id)
  if (beat.boss && beat.mode === 'walk' && beat.gap < 4) return `${MONSTERS[beat.foes[beat.foes.length - 1].id].name} blocks the way`
  if (beat.mode === 'walk') return beat.gap < 3 ? `Something moves: ${listNames(beat.foes.map((f) => f.id))}` : `Pressing on through ${floorName(party.floor)}`
  if (beat.mode === 'fight') return alive.length ? `Fighting ${listNames(alive)}` : 'The last one falls'
  return 'Picking up the haul'
}

function title(party: Party): string {
  if (party.phase === 'marching') return `${party.name} · to the Cellars`
  if (party.phase === 'returning') return `${party.name} · coming home`
  return `${party.name} · floor ${party.floor} · ${floorName(party.floor)}`
}

/**
 * The live dungeon window. Lives in the street dock, hides when nobody is
 * out, and folds to a one-line bar on tap. The WebGL canvas is only made the
 * first time the window opens.
 */
export function mountDungeon(dock: HTMLElement): DungeonDock {
  const panel = el('div', 'dungeon-panel')
  panel.dataset.testid = 'dungeon-panel'
  const bar = el('button', 'dungeon-bar')
  bar.type = 'button'
  bar.dataset.testid = 'dungeon-bar'
  const barText = el('span', 'dungeon-title')
  const barWave = el('span', 'dungeon-wave')
  const chevron = el('span', 'dungeon-chevron', '▾')
  bar.append(barText, barWave, chevron)
  const view = el('div', 'dungeon-view')
  const canvas = el('canvas', 'dungeon-canvas')
  canvas.dataset.testid = 'dungeon-canvas'
  const cap = el('div', 'dungeon-caption')
  const hp = el('div', 'dungeon-hp')
  const pick = el('div', 'dungeon-pick')
  pick.dataset.testid = 'dungeon-pick'
  pick.setAttribute('role', 'tablist')
  pick.hidden = true
  const fade = el('div', 'dungeon-fade')
  view.append(canvas, fade, cap, hp)
  panel.append(bar, pick, view)
  dock.append(panel)

  let collapsed = readCollapsed()
  let chosen = ''
  let stage: DungeonStage | null = null
  let failed = false
  let shown = ''
  const hpRows = new Map<string, { row: HTMLElement; fill: HTMLElement }>()

  bar.addEventListener('click', () => {
    collapsed = !collapsed
    writeCollapsed(collapsed)
    shown = ''
  })

  function choose(parties: Party[]): Party | null {
    if (!parties.length) return null
    const flared = parties.find((p) => p.flare)
    const current = parties.find((p) => p.id === chosen)
    const party = current ?? flared ?? parties.find((p) => p.phase === 'delving') ?? parties[0]
    chosen = party.id
    return party
  }

  function paintPick(parties: Party[], party: Party): void {
    const key = parties.map((p) => `${p.id}:${p.name}:${partyHint(p)}`).join(',') + `|${party.id}`
    if (pick.dataset.key === key) return
    pick.dataset.key = key
    pick.replaceChildren()
    pick.hidden = parties.length < 2
    panel.classList.toggle('multi', parties.length >= 2)
    for (const p of parties) {
      const on = p.id === party.id
      const tab = el('button', `dungeon-tab${on ? ' on' : ''}${p.flare ? ' flare' : ''}`)
      tab.type = 'button'
      tab.dataset.testid = 'dungeon-tab'
      tab.setAttribute('role', 'tab')
      tab.setAttribute('aria-selected', String(on))
      tab.setAttribute('aria-label', `Watch ${p.name}: ${partyHint(p)}`)
      tab.append(el('span', 'dungeon-tab-name', p.name), el('span', 'dungeon-tab-hint', partyHint(p)))
      tab.addEventListener('click', (event) => {
        event.stopPropagation()
        chosen = p.id
        shown = ''
        if (collapsed) {
          collapsed = false
          writeCollapsed(false)
        }
      })
      pick.append(tab)
    }
  }

  function paintHp(heroes: Hero[]): void {
    const ids = heroes.map((h) => h.id).join(',')
    if (hp.dataset.ids !== ids) {
      hp.dataset.ids = ids
      hp.replaceChildren()
      hpRows.clear()
      for (const hero of heroes) {
        const row = el('div', 'dungeon-hero')
        const name = el('span', 'dungeon-name', hero.shortName)
        const track = el('span', 'dungeon-track')
        const fill = el('span', 'dungeon-fill')
        track.append(fill)
        row.append(name, track)
        hp.append(row)
        hpRows.set(hero.id, { row, fill })
      }
    }
    for (const hero of heroes) {
      const ref = hpRows.get(hero.id)
      if (!ref) continue
      const pct = Math.max(0, Math.min(1, hero.hp / Math.max(1, hero.heart)))
      ref.fill.style.width = `${Math.round(pct * 100)}%`
      ref.row.classList.toggle('low', pct < 0.35)
      ref.row.classList.toggle('down', hero.status === 'dead')
    }
  }

  return {
    frame(state, nowMs) {
      const party = choose(state.parties)
      dock.hidden = !party
      panel.hidden = !party
      if (!party) {
        shown = ''
        return
      }
      panel.classList.toggle('collapsed', collapsed)
      panel.classList.toggle('flare', Boolean(party.flare))
      const beat = stage?.beat() ?? null
      const head = title(party)
      const wave = party.phase === 'delving' && beat && beat.waveCount ? `${beat.waveIndex + 1}/${beat.waveCount}` : ''
      const line = `${head}|${wave}|${collapsed ? 1 : 0}`
      if (line !== shown) {
        shown = line
        barText.textContent = collapsed ? `${head}${party.flare ? ' · flare!' : ''}` : head
        barWave.textContent = wave
        chevron.textContent = collapsed ? '▸' : '▾'
        bar.setAttribute('aria-expanded', String(!collapsed))
      }
      paintPick(state.parties, party)
      if (collapsed || document.hidden) return
      const heroes = party.heroIds
        .map((id) => state.heroes.find((h) => h.id === id))
        .filter((h): h is Hero => Boolean(h))
      paintHp(heroes)
      if (!stage && !failed) {
        try {
          stage = new DungeonStage(canvas)
        } catch {
          failed = true
          view.classList.add('no-gl')
        }
      }
      if (stage && stage.frame(state, party, nowMs)) {
        canvas.dataset.frames = String(Number(canvas.dataset.frames || '0') + 1)
      }
      const now = stage?.beat() ?? null
      const text = caption(party, now)
      if (cap.textContent !== text) cap.textContent = text
      const dark = now ? 1 - now.arrive : 0
      const opacity = dark.toFixed(2)
      if (fade.style.opacity !== opacity) fade.style.opacity = opacity
      panel.classList.toggle('boss', Boolean(now?.boss && now.mode !== 'loot'))
    },
  }
}
