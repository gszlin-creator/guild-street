import type { WeatherId } from '../data/weather'
import { RENDER } from '../render/config'

export interface Grade {
  top: string
  horizon: string
  /** Multiply colour laid over the street. */
  grade: string
  gradeAlpha: number
  /** How hard the window and lantern glows read. Higher at night. */
  glow: number
  fogAlpha: number
  /** How much of the dusk painting is washed out by the daytime sky. */
  cityWash: number
}

function css(hex: number): string {
  return `#${hex.toString(16).padStart(6, '0')}`
}

/** Clock and weather to colours. Reads the same hours as the 3D lights. */
export function gradeFor(hour: number, weather: WeatherId): Grade {
  const night = hour < RENDER.nightEnd || hour >= RENDER.nightStart
  const dusk = hour >= RENDER.duskStart && hour < RENDER.duskEnd
  const dawn = hour >= RENDER.nightEnd && hour < RENDER.dawnEnd
  const colors = RENDER.colors
  let top: number = night ? colors.nightTop : dusk ? colors.duskTop : dawn ? colors.dawnTop : colors.dayTop
  let horizon: number = night ? colors.nightHorizon : dusk ? colors.duskHorizon : dawn ? colors.dawnHorizon : colors.dayHorizon
  if (weather === 'rain' || weather === 'storm' || weather === 'fog') {
    top = night ? colors.rainNightTop : colors.rainDayTop
    horizon = night ? colors.rainNightHorizon : colors.rainDayHorizon
  }
  const glow = night ? 1 : dusk || dawn ? 0.7 : 0.34
  const gradeAlpha = night ? 1 : dusk || dawn ? 0.45 : 0.22
  const grade = night ? '#66789e' : dusk || dawn ? '#e2c2ae' : '#fff6ea'
  const fogAlpha = weather === 'fog' ? 0.32 : weather === 'storm' ? 0.24 : weather === 'rain' ? 0.14 : night ? 0.08 : 0.03
  const cityWash = night ? 0.04 : dusk || dawn ? 0.1 : 0.42
  return { top: css(top), horizon: css(horizon), grade, gradeAlpha, glow, fogAlpha, cityWash }
}
