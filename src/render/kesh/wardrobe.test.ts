import { expect,it } from 'vitest'
import { createGame } from '../../sim/create'
import { parseSave, serialize } from '../../sim/save'
import { outfitIndex, outfits } from './wardrobe'
import { SPECIES_IDS } from '../../data/species'

it('supports the original and all three outfits on every species across saves',()=>{
  const state=createGame(32)
  for(const species of SPECIES_IDS) {
    const hero=state.heroes[0]
    hero.species=species
    for(let i=0;i<4;i++){
      hero.outfit=i
      const saved=parseSave(serialize(state,123),123)!.state.heroes[0]
      expect(outfitIndex(saved)).toBe(i)
      expect(outfits[i]).toBeTruthy()
    }
  }
})

it('falls back to the same seeded look for old saves and invalid outfits',()=>{
  const state=createGame(90)
  const hero=state.heroes[0]
  const original=outfitIndex(hero)
  hero.outfit=99
  expect(outfitIndex(parseSave(serialize(state,1),1)!.state.heroes[0])).toBe(original)
})
