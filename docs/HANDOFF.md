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

### Monsters: signature-silhouette rule (George, 2026-12-10 and 11)
Not more teeth, not spiky: use the corvi and stonebound recipe (one signature silhouette, rounded massing, few strong features, pattern for detail, teeth and spikes as rare accents). Written into `docs/ART-STYLE.md` (Monsters). All 13 monsters are now remodelled at hero detail, rigged and animated: `creatures3.ts` (rat, acolyte, eel, Abbess) and `creatures4.ts` (the other nine); `creatures.ts` holds shared helpers only. George approved the look; later polish should compare with `?monsters&only=<id>&hero=goblin`. Open: first build of the large creatures (king, warden, smuggler, Abbess) may hitch on a phone, not yet measured on hardware. Line-up tool on main: `?monsters` (`&only=rat`, `&strike=1`, `&spin=0`).
Dungeon panel next: far layers behind the back wall at the coarser density (14-18 per unit, hazed), then a frame-rate check on the 30 fps cap.

## Open PRs and branches

- Merged 2026-12-10 ~22:30: PR 2 (architecture guide v2 and studies, `docs/art/arch-*.png`), PR 3 (world sheet, `docs/WORLD.md`), PR 4 (sculpted species are the default figures).
- Street PR from `agent/claude-street-arch` (open, for George's review; do not merge until he says so): the whole street at study detail, built on the street-layout branch. Screens in `/art-mockups/street-arch/` in project files (`whole-street-day-night.png` is the overview).
  - Offline bake `scripts/arch/` (`npm run arch:build [id ...]`): SDF parts at res 80 (trees, mill, gate 64), sky occlusion + cavity + warm bounce baked into an atlas, the building's own lamps in atlas alpha, greedy-merged quads, written to `public/models/arch/<id>-<level>.bin.gz` (0.05-1.3 MB, 4-200k triangles each).
  - Loader `src/render/arch.ts`: sun, moon and hemisphere stay live (toon), baked lamp light scales with night; `?arch=0` falls back to the old block models. Knobs in `RENDER.arch`.
  - Baked: guild, tavern, forge, market, gate (levels 1-3), shrine (golem ruin) and alchemist (rickety stack) at level 1, three gnarled trees, barge, mill + turning wheel, yard props for tavern/forge/alchemist. Street floor is finer and uneven (`RENDER.ground.cobble`; setts carry yaw/tilt in `Stamp`). Plots widened (guild 29, tavern 28, alchemist 34, forge 25, market 28, shrine 26, gate 26 blocks); cellar stair 1.7 and quay 1.8 wide; canal gap 5.0.

## UI state (2026-12-11, UI thread)

Type is Pixelify Sans everywhere (no book face, no italics, scale 12/14/16/20/24; the Lettering picker is gone, `?font=book` still works for screenshots). `.app.tiny` (height under 600) compacts the HUD, hides the sheet title, caps the sheet at 32% and shrinks tabs, for iPhone Duo outer with Safari bars (466x540, id `duo-outer-safari` in `scripts/viewports.mjs`). Hero traits, injuries and scars are tappable chips on the Heroes page; the detail shows flavour plus the effect list from `describeEffects` (`src/ui/format.ts`). Viewport run seeds two traits to screenshot them.

UI audit 2026-12-11 (13 viewports plus Stock and Ledger at 466x540): no spill or overlap, street band is 190px or more everywhere (smallest: Duo outer with Safari bars, 281px). Follow-ups done: guidance card has a Hide button and starts shrunk on `.app.tiny`; Tavern now has colour per function (verdigris headings, lavender flavour, green good news, rust warnings; brass = pressable); tabs open at their title.

## Next steps, in order

1. George reviews the street PR. Likely follow-ups: shrine and alchemist levels 2-3 (clutter passes from `mock/arch.ts` `detailPass*`), baked stair-trench walls (still blocks), per-season tree variants (baking dropped the seasonal leaf tints), and a triangle check on a real phone (about 1.3M triangles in the whole street; only 2-3 buildings are on screen at once).
2. Dungeon panel: far layers behind the back wall at the coarser density, and stained glass beyond stamps.
3. Then the economy and 3rd party slot items listed in STATUS.

## Street flow fixes (2026-12-11, PR agent/claude-street-flow)

- Blur flashes: the depth fade took its focal distance from the depth buffer at one pixel, so it jumped whenever a gap or lamp crossed it while panning. It is now a fixed street-plane distance (`PostPass.focalDistance`). Lamp point lights also used to switch on or off in one frame when the camera moved; they now fade (`RENDER.lampFadeMs`) in `street.ts`.
- Walkers: `src/render/avoid.ts` sidesteps heroes and villagers around each other and anyone standing (smooth, capped, `RENDER.avoid`). It takes any figure root, so the villager pool just needs to stay in `Town[]` (`street.ts walkers()`). Feet follow the sett under them (`groundHeight` in ground.ts, shared with the stamps), which closes the sinking-feet item.
- Stair: a party walks the route and the stair as one distance, single file `RENDER.hero.lineGap` apart (was piled on the same tread); `stairWalk(route, t, going, index, count)`.

## Deferred queue (do after art and layout are final)

- A pool of about 30 villager passers-by cycling through both gates instead of bouncing off them.

## Working rules

- Ask George before merging. Merge only when `npm test`, `npm run lint`, `npm run build` and `npm run playtest` pass, with the contact sheet attached for visual work.
- Branch `agent/<tool>-<topic>`, small commits, append to `docs/STATUS.md` before you stop.
- Model split: art, visuals and planning on Opus; implementation, tuning, UI and bug fixes on Sonnet.
- Sandbox playtests may need `PLAYTEST_CHROME` pointed at a local Chromium; see STATUS.
