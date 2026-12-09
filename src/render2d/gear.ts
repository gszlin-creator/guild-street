/** Pixel stand-ins for the knife, the round shield, and the helmet. */

export function knifeSprite(): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = 6
  canvas.height = 16
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas
  ctx.fillStyle = '#8a5a32'
  ctx.fillRect(2, 10, 2, 6)
  ctx.fillStyle = '#d7dde6'
  ctx.fillRect(2, 1, 2, 10)
  ctx.fillStyle = '#f4f7fb'
  ctx.fillRect(2, 1, 1, 8)
  return canvas
}

export function shieldSprite(): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = 12
  canvas.height = 14
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas
  ctx.fillStyle = '#6a3a28'
  ctx.fillRect(2, 1, 8, 10)
  ctx.fillRect(3, 11, 6, 2)
  ctx.fillStyle = '#c4a15a'
  ctx.fillRect(5, 3, 2, 6)
  ctx.fillStyle = '#8d3030'
  ctx.fillRect(3, 4, 6, 2)
  return canvas
}

export function helmetSprite(): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = 16
  canvas.height = 10
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas
  ctx.fillStyle = '#3a424c'
  ctx.fillRect(2, 3, 12, 5)
  ctx.fillRect(3, 1, 10, 3)
  ctx.fillStyle = '#9aa4b0'
  ctx.fillRect(3, 2, 8, 2)
  ctx.fillStyle = '#1c222a'
  ctx.fillRect(4, 6, 7, 2)
  return canvas
}

export function shadowSprite(): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = 24
  canvas.height = 8
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas
  ctx.fillStyle = 'rgba(0,0,0,0.45)'
  ctx.beginPath()
  ctx.ellipse(12, 4, 11, 3, 0, 0, Math.PI * 2)
  ctx.fill()
  return canvas
}

export function propSprites(): { lamp: HTMLCanvasElement; barrel: HTMLCanvasElement; crate: HTMLCanvasElement; sign: HTMLCanvasElement } {
  return { lamp: lamp(), barrel: barrel(), crate: crate(), sign: sign() }
}

function lamp(): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = 14
  canvas.height = 48
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas
  ctx.fillStyle = '#2a241c'
  ctx.fillRect(6, 10, 2, 38)
  ctx.fillStyle = '#3a3428'
  ctx.fillRect(4, 44, 6, 3)
  ctx.fillStyle = '#6a5438'
  ctx.fillRect(3, 6, 8, 6)
  ctx.fillStyle = '#ffb060'
  ctx.fillRect(4, 7, 6, 4)
  return canvas
}

function barrel(): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = 16
  canvas.height = 18
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas
  ctx.fillStyle = '#6a4630'
  ctx.fillRect(2, 2, 12, 14)
  ctx.fillStyle = '#3a2818'
  ctx.fillRect(2, 5, 12, 2)
  ctx.fillRect(2, 11, 12, 2)
  return canvas
}

function crate(): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = 16
  canvas.height = 14
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas
  ctx.fillStyle = '#8a6844'
  ctx.fillRect(1, 2, 14, 11)
  ctx.fillStyle = '#5a4030'
  ctx.fillRect(1, 2, 14, 2)
  ctx.fillRect(7, 2, 2, 11)
  return canvas
}

function sign(): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = 18
  canvas.height = 28
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas
  ctx.fillStyle = '#3a2a1c'
  ctx.fillRect(8, 10, 2, 18)
  ctx.fillStyle = '#e6d3a8'
  ctx.fillRect(1, 1, 16, 10)
  ctx.fillStyle = '#3a2818'
  ctx.fillRect(3, 3, 10, 2)
  ctx.fillRect(3, 7, 7, 2)
  return canvas
}
