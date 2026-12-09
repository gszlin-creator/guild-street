import { readFileSync } from 'fs'
import { describe, expect, it } from 'vitest'

function u32(buf: Uint8Array, offset: number): number {
  return ((buf[offset] ?? 0) * 16777216 + ((buf[offset + 1] ?? 0) << 16) + ((buf[offset + 2] ?? 0) << 8) + (buf[offset + 3] ?? 0)) >>> 0
}

function size(file: string): { width: number; height: number } {
  const buf = readFileSync(file)
  const sig = Array.from(buf.subarray(0, 8), (byte: number) => byte.toString(16).padStart(2, '0')).join('')
  expect(sig).toBe('89504e470d0a1a0a')
  return { width: u32(buf, 16), height: u32(buf, 20) }
}

describe('pixel sprites', () => {
  it('ships keyed buildings, a ground tile, and four goblin frames', () => {
    for (const name of ['guild.png', 'inn.png', 'forge.png', 'market.png', 'cellar-gate.png']) {
      const sprite = size(`public/sprites/${name}`)
      expect(sprite.height).toBeGreaterThanOrEqual(96)
      expect(sprite.height).toBeLessThanOrEqual(128)
      expect(sprite.width).toBeGreaterThan(40)
    }
    const ground = size('public/sprites/street-ground.png')
    const city = size('public/sprites/bg-city.png')
    expect(ground.height).toBe(city.height)
    for (let i = 0; i < 4; i++) {
      const frame = size(`public/sprites/goblin-${i}.png`)
      expect(frame.height).toBe(32)
    }
    const manifest = JSON.parse(new TextDecoder().decode(readFileSync('public/sprites/manifest.json'))) as {
      goblin: { frames: string[] }
      buildings: { gate: { glows: { kind: string }[] } }
    }
    expect(manifest.goblin.frames).toHaveLength(4)
    expect(manifest.buildings.gate.glows.some((glow) => glow.kind === 'green')).toBe(true)
    const head = size('public/sprites/parts/head.png')
    const grin = size('public/sprites/parts/headGrin.png')
    const torso = size('public/sprites/parts/torso.png')
    expect(head.height).toBeGreaterThan(12)
    expect(grin.height).toBe(head.height)
    expect(torso.height).toBeGreaterThan(head.height)
    expect(size('public/sprites/inn.n.png').height).toBe(size('public/sprites/inn.png').height)
  })
})