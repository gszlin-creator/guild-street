// Bake the street's sculpted buildings into public/models/arch/<id>-<level>.bin.gz.
// Run: npm run arch:build   (vite-node scripts/arch/build.ts [id ...])
import { mkdirSync, writeFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { bakeBuilding } from './pipeline'
import { tavern } from './tavern'
import { shrine } from './shrine'
import { alchemist } from './alchemist'
import { forge } from './forge'
import { guild } from './guild'
import { market } from './market'
import { tree } from './tree'
import { barge } from './barge'
import { mill, wheel } from './mill'
import { gate } from './gate'
import { alchemistYard, forgeYard, quayYard, tavernYard } from './yards'
import { BACK_VARIANTS, backRow, spire, wallStretch } from './backrow'
import { square } from './square'
import { townWall } from './townwall'
import type { Building } from './building'

const BUILDERS: Record<string, { levels: number[]; make: (level: number) => Building; res?: number }> = {
  tavern: { levels: [1, 2, 3], make: tavern },
  shrine: { levels: [1, 2, 3], make: shrine },
  alchemist: { levels: [1, 2, 3], make: alchemist },
  forge: { levels: [1, 2, 3], make: forge },
  guild: { levels: [1, 2, 3], make: guild },
  market: { levels: [1, 2, 3], make: market },
  // Foliage barely greedy-merges, so trees bake at the guide's minimum front-row density.
  tree: { levels: [1, 2, 3], make: tree, res: 64 },
  barge: { levels: [1], make: barge },
  mill: { levels: [1], make: mill, res: 64 },
  // Round rubble towers merge poorly; 64 keeps the gate near the other buildings' budget.
  gate: { levels: [1, 2, 3], make: gate, res: 64 },
  'yard-tavern': { levels: [1], make: tavernYard },
  'yard-forge': { levels: [1], make: forgeYard },
  'yard-alchemist': { levels: [1], make: alchemistYard },
  wheel: { levels: [1], make: wheel, res: 64 },
  // The city behind the street (docs/ART-STYLE.md densities): the near rows at 32, the far row at 18.
  back: { levels: Array.from({ length: BACK_VARIANTS }, (_, i) => i + 1), make: backRow, res: 32 },
  far: { levels: Array.from({ length: BACK_VARIANTS }, (_, i) => i + 1), make: backRow, res: 18 },
  spire: { levels: [1, 2, 3], make: spire, res: 12 },
  square: { levels: [1], make: () => square(), res: 64 },
  quay: { levels: [1], make: () => quayYard() },
  // The town walls at the street ends: 1 = left, 2 = right.
  'town-wall': { levels: [1, 2], make: townWall, res: 32 },
  'city-wall': { levels: [1, 2], make: wallStretch, res: 14 },
}

const only = process.argv.slice(2)
mkdirSync('public/models/arch', { recursive: true })
for (const [id, spec] of Object.entries(BUILDERS)) {
  if (only.length && !only.includes(id)) continue
  for (const level of spec.levels) {
    const baked = bakeBuilding(spec.make(level), spec.res)
    const header = new TextEncoder().encode(JSON.stringify({ res: baked.res, min: baked.min, quads: baked.quads.length / 8, atlasW: baked.atlasW, atlasH: baked.atlasH }))
    const pad = (4 - ((8 + header.length) % 4)) % 4
    const out = new Uint8Array(8 + header.length + pad + baked.quads.byteLength + baked.atlas.byteLength)
    out.set([0x41, 0x52, 0x43, 0x31])
    new DataView(out.buffer).setUint32(4, header.length + pad, true)
    out.set(header, 8)
    out.fill(0x20, 8 + header.length, 8 + header.length + pad)
    out.set(new Uint8Array(baked.quads.buffer), 8 + header.length + pad)
    out.set(baked.atlas, 8 + header.length + pad + baked.quads.byteLength)
    const gz = gzipSync(out, { level: 9 })
    writeFileSync(`public/models/arch/${id}-${level}.bin.gz`, gz)
    console.log(`${id}-${level}: ${baked.stats.faces} faces -> ${baked.stats.quads} quads (${baked.stats.quads * 2} triangles), atlas ${baked.atlasW}x${baked.atlasH}, ${(gz.length / 1024).toFixed(0)} kB gz, ${(baked.stats.ms / 1000).toFixed(1)} s`)
  }
}
