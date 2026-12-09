import { ITEMS, type ItemId } from '../data/items'
import { SEASON_INFO } from '../data/weather'
import { clockLabel, dayIndex, seasonOf } from '../sim/time'
import type { GameState } from '../sim/types'
import { WEATHER_INFO } from '../data/weather'

export function coins(n: number): string {
  return Math.max(0, Math.floor(n)).toLocaleString('en-GB')
}

export function pillWhen(state: GameState): string {
  return `Day ${dayIndex(state.timeMs) + 1} · ${clockLabel(state.timeMs)}`
}

export function when(state: GameState): string {
  const season = SEASON_INFO[seasonOf(state.timeMs)].name
  const weather = WEATHER_INFO[state.weather].name
  return `${season} · Day ${dayIndex(state.timeMs) + 1} · ${clockLabel(state.timeMs)} · ${weather}`
}

export function itemLine(id: ItemId, qty: number): string {
  const name = ITEMS[id].name
  return qty === 1 ? name : `${qty} ${name}`
}

export function hoursAway(ms: number): string {
  const h = ms / (60 * 60 * 1000)
  if (h < 1) return `${Math.max(1, Math.round(h * 60))} min`
  const rounded = Math.round(h * 10) / 10
  return `${rounded} h`
}
