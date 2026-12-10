# Handoff

For an agent picking this project up cold (for example Astra, if George's Claude usage runs out). Written 2026-12-10. This page is a map, not a manual: it points at the docs that hold the detail. Where it disagrees with `docs/STATUS.md`, the newest log entry in STATUS wins, and the "Current state" block at the top of STATUS is stale (it still says the restyle is unmerged; it merged on 2026-12-10).

Read in this order: `AGENTS.md`, this file, the log at the bottom of `docs/STATUS.md`, then `docs/ART-STYLE.md` and `docs/DESIGN.md`.

## Keep this file current (standing rule for every agent)

Update this file whenever you finish a work step, merge a PR, or notice you are close to running out of usage or time, and always before going idle with nothing outstanding. Refresh the open PRs, gameplay state, next steps and deferred queue so the next agent starts from the truth, and add a dated line to `docs/STATUS.md`. If you cannot tell how much usage is left, treat any pause as the moment to update it. Do this even if the rest of the work is unfinished: a half-done step noted here is worth more than a silent stop.

## Goal

A phone-first idle guild game that is a cosy voxel diorama. The player keeps one street in the port city of Kesh. Heroes live there visibly: they walk, rest, argue and gear up, and parties go delving on their own, which the player can watch in a live dungeon panel. Static site, no server, saves in the browser. Live at https://gszlin-creator.github.io/guild-street/ (George owns the game).

## Art direction (George's decisions)

- Real-time lit voxels in Three.js (the `src/render` path; `src/render2d` is legacy). Look: golden diorama, warm haze, tilt-shift, bloom. References: Shadows of Doubt lighting (chunkier), Octopath Traveler HD-2D, the Behance "Fantasy castle Voxel Art Animation" piece.
- Characters (approved): sculpted fine voxels, soft tapered organic shapes, no outlines, expressive JRPG faces, clear size differences between species, slimmer kit with oversized gear. Applies to heroes, villagers and monsters. Guide: `docs/ART-STYLE.md`, kit `src/render/sculpt.ts`. Do not over-anthropomorphise non-humans.
- Environment must match character voxel density, not look pasted on. Foreground at character density, far layers coarser under depth blur.
- Architecture: weathered, ruin-like, organically uneven and rickety. No forced symmetry or forced leaning. Trees and vines grow only out of stonework and ruins: no grass, no fields. Water woven through (canal, moving water). Bigger, wider buildings with room for flourishes; wider stairway and quay.
- Base is a western port; urban-fantasy accents (magitech, steampunk, regional styles) grow with building upgrades.

## World

`docs/WORLD.md` (PR 3, still a draft): Kesh, the Ways gates that bring trade, merchants and envoys, and the regions, including the dwarven Deepforge Holds. Mix of medieval magic, steampunk, magitech, ancient magic and golems; creatures include undead, dragons, fae, elves, vampires and werewolves. Hero traits and stories: `docs/HERO-STORIES.md`.

## Gameplay state

Two zones: the Drowned Cellars and the Sunken Chapel (floors 9-14). Balance is tuned (sim:progress, 6 seeds, 21 days): idle / regular / keen player beats the Cellar King on day 2.8 / 2.7 / 2.5, the Abbess on day 10.6 / 9.2 / 7.5, and wears a full tier 5 set on day 11.1 / 9.7 / 6.8; buildings max on day 7.6 / 7.7 / 6.2. Knobs: `src/data/balance.ts` (floor and rest timers, `xpToNext`, `TRAITS.quirkGapDays`), threat in `src/data/dungeon.ts`, building gold in `src/data/buildings.ts`. The trait harness (`npm run sim:traits -- 120 8`) shows no quirk outside its band. Open: no item icons exist in the stock UI; keen players finish about 3 days before idle ones. All 13 dungeon monsters are sculpted (`src/render/dungeon/creatures.ts`). The dungeon panel's fight plane (floor, wall, pillars, props, chapel pews and bell, clutter) is sculpted in `src/render/dungeon/sculptEnv.ts` with baked occlusion in vertex colours. Monsters have keyframed strike and hit clips (`strikeEnvelope`). Equipment is 4 slots x 5 tiers, race-styled, for all six species.

## Open PRs and branches

- PR 2: architecture and environment guide v2 (rugged-not-leaning, overgrowth from stonework, clutter kit, baked lighting, density by depth) plus studies in `docs/art/arch-*.png`. Conflicts resolved 2026-12-10 22:30; ready for George to merge.
- PR 3: world sheet (draft). Needs George's read.
- PR 4: sculpted species as the default in-game figures. CI green, ready to merge once George says so.
- Branch `agent/claude-street-arch` (no PR yet, not for merging until George reviews screenshots in `/art-mockups/street-arch/` in project files): the whole street at study detail. Built on `agent/claude-street-layout` + PR 4.
  - Offline bake `scripts/arch/` (`npm run arch:build [id ...]`): SDF parts at res 80 (trees 64), sky occlusion + cavity + warm bounce baked into an atlas, the building's own lamps in atlas alpha, greedy-merged quads, written to `public/models/arch/<id>-<level>.bin.gz` (~0.2-1.3 MB, 25-140k triangles each).
  - Loader `src/render/arch.ts`: sun, moon and hemisphere stay live (toon), baked lamp light scales with night; `?arch=0` falls back to the old block models. Knobs in `RENDER.arch`.
  - Done: tavern, guild hall, forge, market (levels 1-3), shrine (golem ruin) and alchemist (rickety stack) at level 1, gnarled trees (3 variants), barge. Plots widened (guild 29, tavern 28, alchemist 34, forge 25, market 28, shrine 26 blocks), cellar stair 1.7 and quay 1.8 wide, canal gap 5.0. Tests, lint, build, playtest pass.

## Next steps, in order

1. Street-arch branch: still at old block fidelity are the gate house (and its cellar stair head), the mill and its wheel, the yard props (tavern tables, forge anvil, alchemist bench, quay crates) and the street floor (should be finer and uneven). Bake them the same way, then levels 2-3 for shrine and alchemist (clutter passes from `mock/arch.ts` `detailPass*`).
2. Check the street on the 12 viewports (`scripts/viewports.mjs`), then send George a whole-street day/night set and open a PR when he's happy. Trees lost their seasonal leaf tints when baked; consider a per-season variant.
3. Dungeon panel: far layers behind the back wall at the coarser density, and stained glass beyond stamps.
4. Then the economy and 3rd party slot items listed in STATUS.

## Deferred queue (do after art and layout are final)

- Heroes' feet sink into the street cobbles.
- A pool of about 30 villager passers-by cycling through both gates instead of bouncing off them.

## Working rules

- Ask George before merging. Merge only when `npm test`, `npm run lint`, `npm run build` and `npm run playtest` pass, with the contact sheet attached for visual work.
- Branch `agent/<tool>-<topic>`, small commits, append to `docs/STATUS.md` before you stop.
- Model split: art, visuals and planning on Opus; implementation, tuning, UI and bug fixes on Sonnet.
- Sandbox playtests may need `PLAYTEST_CHROME` pointed at a local Chromium; see STATUS.
