import { expect, it } from 'vitest'
import { streetFocus } from './focus'
import { lane } from './kesh/route'

it('tracks the local walking plane through every bend and crossing', () => {
  const {texture, range} = streetFocus()
  const {data, width} = texture.image
  for (let i = 0; i < width; i++) {
    const x = range.x + (i + .5) / width / range.y
    const decoded = range.z + Number(data[i]) / 255 * range.w
    expect(Math.abs(decoded - lane(x))).toBeLessThan(.03)
  }
  texture.dispose()
})
