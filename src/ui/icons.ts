const PATHS: Record<string, string> = {
  street: '<path d="M4 22h24M6 22V12h6v10M16 22V8h8v14" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 16h2M18 12h2M22 12h2" stroke="currentColor" stroke-width="2"/>',
  heroes: '<path d="M8 12h16v10H8zM10 12V9h4v3M18 12V8h4v4" fill="currentColor"/>',
  expeditions: '<path d="M16 4l2 6h6l-5 4 2 6-5-3-5 3 2-6-5-4h6z" fill="currentColor"/>',
  stock: '<path d="M6 12h20v12H6zM6 12l4-6h12l4 6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14 18h4" stroke="currentColor" stroke-width="2"/>',
  ledger: '<path d="M8 6h14v20H8zM12 10h6M12 14h6M12 18h4" fill="none" stroke="currentColor" stroke-width="2"/>',
  sun: '<circle cx="16" cy="16" r="5" fill="currentColor"/><path d="M16 4v4M16 24v4M4 16h4M24 16h4M7 7l3 3M22 22l3 3M7 25l3-3M22 10l3-3" stroke="currentColor"/>',
  moon: '<path d="M18 6a10 10 0 1 0 8 14 8 8 0 0 1-8-14z" fill="currentColor"/>',
  rain: '<path d="M8 18h16a6 6 0 0 0-1-12 8 8 0 0 0-15 2 5 5 0 0 0 0 10z" fill="currentColor"/><path d="M12 22v4M18 22v4" stroke="currentColor"/>',
  snow: '<path d="M16 6v20M8 10l16 12M8 22l16-12" stroke="currentColor" fill="none"/>',
  cloud: '<path d="M8 20h16a6 6 0 0 0-1-12 8 8 0 0 0-15 2 5 5 0 0 0 0 10z" fill="currentColor"/>',
  sword: '<path d="M6 26 L14 18 L22 8 L24 6 L26 8 L16 18 L8 26z" fill="currentColor"/>',
  shield: '<path d="M16 4l8 3v8c0 6-4 10-8 13-4-3-8-7-8-13V7z" fill="currentColor"/>',
  heart: '<path d="M16 26s-8-5-8-12a5 5 0 0 1 8-3 5 5 0 0 1 8 3c0 7-8 12-8 12z" fill="currentColor"/>',
  boot: '<path d="M10 6h6v10h6v4H8v-4h2z" fill="currentColor"/>',
}

export function svg(name: keyof typeof PATHS | string, className = 'mark'): HTMLElement {
  const wrap = document.createElement('span')
  wrap.className = className
  wrap.innerHTML = `<svg viewBox="0 0 32 32" aria-hidden="true">${PATHS[name] ?? ''}</svg>`
  return wrap
}

export function weatherIcon(weather: string, night: boolean): HTMLElement {
  if (weather === 'rain' || weather === 'storm') return svg('rain')
  if (weather === 'snow') return svg('snow')
  if (weather === 'fog' || weather === 'cloudy') return svg('cloud')
  return svg(night ? 'moon' : 'sun')
}
