/** A timber shell for a plot that has no painting yet. */
export function placeholderHouse(): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 80
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas
  ctx.imageSmoothingEnabled = false
  ctx.fillStyle = '#6a5038'
  ctx.fillRect(6, 28, 52, 48)
  ctx.fillStyle = '#d9c7a4'
  ctx.fillRect(10, 32, 18, 18)
  ctx.fillRect(36, 32, 18, 18)
  ctx.fillStyle = '#5a4030'
  ctx.fillRect(8, 30, 48, 3)
  ctx.fillRect(8, 48, 48, 3)
  ctx.fillRect(30, 28, 4, 48)
  ctx.fillStyle = '#8d4034'
  ctx.beginPath()
  ctx.moveTo(2, 30)
  ctx.lineTo(32, 6)
  ctx.lineTo(62, 30)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = '#f0c56a'
  ctx.fillRect(14, 36, 8, 8)
  ctx.fillRect(40, 36, 8, 8)
  ctx.fillStyle = '#4a301c'
  ctx.fillRect(26, 52, 12, 24)
  return canvas
}

const GLYPH: Record<string, string[]> = {
  S: ['111', '100', '111', '001', '111'],
  A: ['010', '101', '111', '101', '101'],
  L: ['100', '100', '100', '100', '111'],
  E: ['111', '100', '110', '100', '111'],
}

/** A board on a post. Empty plots with no painting use this. */
export function forSaleSign(): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = 34
  canvas.height = 46
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas
  ctx.imageSmoothingEnabled = false
  ctx.fillStyle = '#5a4030'
  ctx.fillRect(15, 18, 4, 28)
  ctx.fillStyle = '#e6d3a8'
  ctx.fillRect(2, 2, 30, 18)
  ctx.fillStyle = '#3a2818'
  const word = 'SALE'
  word.split('').forEach((letter, index) => {
    const rows = GLYPH[letter] ?? []
    rows.forEach((row, y) => {
      row.split('').forEach((bit, x) => {
        if (bit === '1') ctx.fillRect(4 + index * 7 + x, 5 + y, 1, 1)
      })
    })
  })
  return canvas
}
