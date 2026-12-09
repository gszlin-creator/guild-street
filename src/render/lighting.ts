import { Color, DirectionalLight, FogExp2, HemisphereLight, PointLight, Scene, WebGLRenderer } from 'three'
import type { SeasonId, WeatherId } from '../data/weather'
import type { City } from './city'
import { paintSky } from './city'
import { RENDER } from './config'

export interface StreetLights {
  sun: DirectionalLight
  hemi: HemisphereLight
  fill: PointLight
  lamps: PointLight[]
  fog: FogExp2
}

export function createLights(scene: Scene): StreetLights {
  const fog = new FogExp2(RENDER.fog.boot, RENDER.fog.bootDensity)
  scene.fog = fog
  const hemi = new HemisphereLight(RENDER.hemi.bootSky, RENDER.hemi.bootGround, RENDER.hemi.boot)
  const sun = new DirectionalLight(RENDER.sunBoot.color, RENDER.sunBoot.power)
  sun.position.set(RENDER.sun.dayX, RENDER.sun.dayY, RENDER.sun.z)
  const fill = new PointLight(RENDER.fill.color, RENDER.fill.day, RENDER.fill.distance, RENDER.fill.decay)
  scene.add(hemi, sun, fill)
  const lamps: PointLight[] = []
  for (let i = 0; i < RENDER.lampCount; i++) {
    const lamp = new PointLight(RENDER.lampBoot.color, 0, RENDER.lampBoot.distance, RENDER.lampBoot.decay)
    lamps.push(lamp)
    scene.add(lamp)
  }
  return { sun, hemi, fill, lamps, fog }
}

export function isNightHour(hour: number): boolean {
  return hour < RENDER.nightEnd || hour >= RENDER.nightStart
}

/** Reads the clock and weather. Does not write the sim. */
export function applyLighting(
  lights: StreetLights,
  renderer: WebGLRenderer,
  scene: Scene,
  hour: number,
  season: SeasonId,
  weather: WeatherId,
  night: boolean,
  city: City | null,
  camX: number,
): void {
  const dusk = hour >= RENDER.duskStart && hour < RENDER.duskEnd
  const dawn = hour >= RENDER.nightEnd && hour < RENDER.dawnEnd
  const colors = RENDER.colors
  let top: number = night ? colors.nightTop : dusk ? colors.duskTop : dawn ? colors.dawnTop : colors.dayTop
  let horizon: number = night ? colors.nightHorizon : dusk ? colors.duskHorizon : dawn ? colors.dawnHorizon : colors.dayHorizon
  let sun: number = night ? colors.nightSun : dusk || dawn ? colors.warmSun : colors.daySun
  let sunPower: number = night ? colors.sunNight : dusk ? colors.sunDusk : colors.sunDay
  if (weather === 'rain' || weather === 'storm' || weather === 'fog') {
    top = night ? colors.rainNightTop : colors.rainDayTop
    horizon = night ? colors.rainNightHorizon : colors.rainDayHorizon
    sunPower *= weather === 'storm' ? colors.stormDim : colors.rainDim
  }
  if (season === 'winter' && !night) sun = colors.winterSun
  if (season === 'autumn' && !night && !dusk) sun = colors.autumnSun
  lights.fog.color.setHex(horizon)
  if (city) {
    paintSky(city.sky, top, horizon)
    city.stars.visible = night && weather !== 'rain' && weather !== 'storm'
  }
  scene.background = new Color(top)
  lights.fog.density = weather === 'fog' ? RENDER.fog.fog : weather === 'storm' ? RENDER.fog.storm : night ? RENDER.fog.night : RENDER.fog.day
  lights.hemi.color.setHex(night ? colors.nightHemi : dusk ? colors.duskHemi : colors.dayHemi)
  lights.hemi.groundColor.setHex(RENDER.hemi.ground)
  lights.hemi.intensity = night ? RENDER.hemi.night : dusk ? RENDER.hemi.dusk : RENDER.hemi.day
  lights.sun.color.setHex(sun)
  lights.sun.intensity = sunPower
  renderer.toneMappingExposure = night ? RENDER.exposure.night : dusk ? RENDER.exposure.dusk : RENDER.exposure.day
  lights.sun.position.set(dusk ? RENDER.sun.duskX : RENDER.sun.dayX, night ? RENDER.sun.nightY : RENDER.sun.dayY, RENDER.sun.z)
  lights.fill.intensity = night ? RENDER.fill.night : RENDER.fill.day
  lights.fill.position.set(camX, RENDER.fill.y, RENDER.fill.z)
}
