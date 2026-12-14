## 14 December 2026 · Street projection, guild orders and the sluice map

538d2df keeps recent crew reports and unread first wins, supports construction reserves, daily support budgets and class changes after rest, and adds the optional Sluice Keeper’s Contract from F12. Version 1 saves migrate with automatic spending off. c357eb8 integrates the desk, Returns, Stock, West Gate, class book and morning report. Nunito carries labels and figures, Bitter carries narrative and Pixelify remains on headings. 81887a9 extends the board test and corrects singular counts.

6bdf795 gives the eleven stops one orthographic scale and a straight lane. Maintain the same projection at the river. The wheel sits at an angle so the spokes show. The gate, cellar path and stairs use the full plot centre and the near lights use streetLamp. The regression tests check the projected centre, upright facades, walking route and camera movement.

The linked and tutor campaigns on seed 5180 at eight visits per day matched the prior first kills at 148 and 170.08 hours. In one unattended hour on the four-crew Gardens checkpoint, daily scout caps of 0, 24, 48 and 96 gold left 26, 22, 18 and 10 manual calls. This sample covers one save without a dawn crossing. Check longer-term treasury impact before changing defaults. Leave the Way Hall for a later chapter.

All 191 tests, lint, the production build, the phone tour with offline showcase and scripts/playtest-board.mjs passed. The layout probe found no horizontal panel overflow across 135 combinations. Local review files are playtest/guild-update.html and playtest/contact-sheet.png. Physical devices remain unchecked. Vite still flags the main bundle size. Committed locally on work, unpublished.

## 14 December 2026 · Fresh campaign review

Reviewed the published f6519aa locally. The browser save Thistle and Thorn reached Rue via accelerated simulation. Guild desk, Fill, tonic purchase, pollen response and return report were exercised in Chromium at restored checkpoints. See the local playtest/campaign/field-report.html and campaigns.csv. No gameplay changes.

Next candidates are goal eligibility at full capacity, a separate campaign objective, first-clear reports retained across other returns and optional support rules for repeat crews. Test material reserves before changing drops. Keep Way Hall for a later chapter.

## 14 December 2026 · Settings and release

0e9e4f6 adds a confirmed guild reset and export in Settings. Run node scripts/playtest-reset.mjs after npm run build for an isolated export, cancellation, reset, reload and scale check. Ledger still imports backup files. The release includes the party planner, art and readability pass, Pudding, linked menus and Guild desk.

## 14 December 2026 · Guild desk

3daea37 adds a folded Guild desk to Street after the first return. See [Menus and gameplay loops](DESIGN.md#menus-and-gameplay-loops). Run node scripts/playtest-board.mjs for the desk capture and reward, report, planning and roster checks. Local on work. No save changes or deployment.

## 14 December 2026 · Gameplay menus

Local on work. See [Menus and gameplay loops](DESIGN.md#menus-and-gameplay-loops). Goals carry destinations (623cd4e). The board, hero actions, resupply, flare decisions and return links share temporary menu state (a8d5dd5). No migration. Run scripts/playtest-board.mjs against the development server for the first dispatch and the 16-hero Gardens draft. The fresh scenario forces a supply flare. Local captures are collected in playtest/gameplay-menus.html. Check touch and scrolling on a physical phone before release.

## 14 December 2026 · Readable interface and Pudding

Local work on `work`. The art and type audit below is implemented in 8e68836 and 5889e43. See [Text and values](DESIGN.md#text-and-values) and [Pudding](ART-STYLE.md#pudding). Run `npm run playtest` for the street tour and offline check, then `node scripts/playtest-board.mjs` for resting and speaking poses, sheet alignment, enlarged type and a 16-hero dispatch. Review on a physical phone before drawing conclusions about touch and performance. No deployment this pass.

## 14 December 2026 · Visual and readability review

Reviewed 282cab4. Start with narrow phone text. Pixelify Sans makes small counters and repeated strokes difficult to distinguish. Trial a companion face for controls, numbers and prose. At 320px the bottom navigation stays at 10.78px across UI scales. Keep the currency unit and full objective visible. Separate entry risk from inspected floor power and threat in the local planner. Recheck Stock at 120% and building name wrapping at 390px.

Preserve the species and street palette. Quiet the glass and blossom highlights behind Gardens enemies, check the canal paving join and reconcile the 160 × 64 art note with the current 224 × 90 room and road canvas. Review only. No gameplay changes.

## 14 December 2026 · Deployment, hall tutor and expedition planner

Published c3993c1 to main. The Pages branch d893a96 contains the matching build. The network blocked the public URL check. The following work remains local on work.

[Hall tutor](DESIGN.md#hall-tutor) uses existing XP settlement. [Matched tests](BALANCE.md#hall-tutor) document the optional expense. Run node scripts/playtest-board.mjs with PLAYTEST_CHROME if needed for a 16-hero fixture. The board uses party order for every forecast. Check phone touch targets on actual hardware and ask players whether they can distinguish the inspected floor from the starting floor.

## 13 December 2026 · Chapel pacing, four full teams and street focus

Local work based on b12753e. [Final campaign comparisons](BALANCE.md#chapel-and-gardens-tuning) and [overnight charter checks](BALANCE.md#overnight-charter-check) use the actual repeat order. Keep the formation order in the simulator. New branches inherit lessons and parent level once. The Salt Road charter opens four extra beds. Verify the late-game gold sinks with human players now that four complete crews can earn more gold.

[Focus](RENDERER.md#street-edges-and-foreground-clarity) uses a depth lookup along the lane. Check real mobile performance and shadows on a physical device. Local playtest artifacts include pacing.html, focus-comparison.html, promote.png, sequence.png, charter320.png and contact-sheet.png. Full production Chromium tour and offline build passed. No deployment.

## 13 December 2026 · Fresh campaigns and street edges

Based on published 339f660. Local changes only. [Campaign results and commands](BALANCE.md#fresh-campaigns-through-poison-gardens) cover 48 fresh saves. Revisit Chapel pacing, floors 15–19 and the interruption caused by early promotion. No rules or save changes. Check class switching and the fourth charter with human players.

[Street notes](RENDERER.md#street-edges-and-foreground-clarity) cover the foreground and paving repairs. The Chromium phone tour passed. Check the gate edges and river on a physical phone. Local reports are playtest/campaign.html and playtest/street-comparison.html.

## 13 December 2026 · Poison Gardens and species appearances

Local on work. [Garden panels](art/gardens.webp), [appearance sheet](art/wardrobe.webp), [balance sample](BALANCE.md#poison-gardens). The Abbess opens 15–20 even in old saves. The Quay changes the clue. Garden progress, boss memories and the rue cutting use v1 saves. POLLEN in data/balance.ts sets the floors, wave timing and duration. The planned support flare carries a pollen flag. A Frost weapon or offhand can pre-empt one cloud. Keep the reach check capped at the Abbess when tuning threat.

The three appearance slots tint existing materials on each frame of the nine species. Class switching keeps that choice. Check all poses and the old numeric indices before changing atlas order. The phone captures in playtest include rue.png, pollen.png and garden-board320.png. Check physical mobile readability and the time from the Abbess to a first clear in a natural campaign. The Ways, dual classes and personal contracts remain future work. No deployment.

## 13 December 2026 · Class book and party charters

Local on work. [Design and gates](DESIGN.md#class-book) and [simulation results](BALANCE.md#overnight-charter-check). The four base classes and eight branches level separately. Active progress lives on Hero and only inactive records go into Hero.classes. Route changes through switchClass to preserve wounds and pending XP. The parent ID drives equipment, species combinations and stat growth. Dual classes, personal quests and the Poison Gardens remain future work.

Party.heroIds is the attack order. Party.roles survives repeat orders. Slot numbers stay fixed while a team is out. The fourth concurrent slot needs hall 3 and a completed Salt Road escort. Test the dock with all four parties plus a road request on narrow phones. The player can leave the editor closed. Numbers alone do not prove whether the fourth charter feels worthwhile. Ask players about the trade between gold and individual progress.

## 13 December 2026 · The Reopened Quay

Local work on work, based on e9ff5c9. No push or deployment. The King opens Broken Landing. Fishing supplies a basket for each merchant run. The escort also needs the Abbess. Its permanent buyer pays one extra gold per ore. [Panel captures](art/quay-panels.webp) and [game rules](DESIGN.md#the-reopened-quay). Saved road indices 0–3 are unchanged. Keep the new four in order.

[Poison Gardens and hero specialisation](EXPANSION.md) await review. Keep the first Way reveal for after the Gardens. No playable content beyond floor 14 yet. Before release, check the four milestones on a physical phone and playtest how readily a player understands the range for unseen enemies.

## 13 December 2026 · Expansion review

Tested main at e9ff5c9. See the latest STATUS entry for the quest board power example. A proposed rook, wasp and boar contract at 55 power gave 236 projected clears out of 288 level-six heroes in full tier 3 with no training, across nine species, four classes and seeds 101–108. No gameplay changes. Test with players before locking difficulty.

## 13 December 2026 · Expedition panels, clothing and flares

Based on d731c44. The [panel environment standard](DESIGN.md#panel-environment-standard) includes the actual game crops. Keep [roads](art/panel-roads.webp) and [workrooms](art/panel-rooms.webp) consistent with the painted dungeon. The panel supports a running request alongside a dungeon party. Check the West Gate tab, the last foe and the expanded boss with Pudding. Keep the existing adaptive resolution and 28-cell character detail. PR #18's global low-resolution default would undo the phone clarity work.

PR #19's flare behaviour was adapted in 3a9d60e. The [wardrobe](art/wardrobe.webp) is in 561441a, combat spacing in 42b7465, and the shared dock and painted environments in 5601bac. Review real Safari performance and contrast on hardware. See [progression results](BALANCE.md#13-december-2026--progression-check) before adjusting late rewards.

## 13 December 2026 · Sprite standard and Pudding

PR #25 merged at 7a48ea7 and PR #26 merged at 744a626. [Phone contact sheet and screenshots](https://github.com/gszlin-creator/guild-street/actions/runs/49104498266/artifacts/16672226708). Keep characterPixels at 28 independently of terrain. Use the same density for nine species and both enemy sets. Pudding now has a double-resolution canvas and a responsive footprint. Check the phone tour for the party dock, guild and canal. Physical Safari verification remains open.

## 13 December 2026 · Phone clarity and controls

Use the 28-cell world grid across buildings, water and characters. Keep the Detail render target sharp on narrow screens. Test fog at dusk with the dungeon dock, the Settings gear at 320px, a 120% menu, and reduced motion. Pudding has his own atlas. Browser preferences are separate from save data. Verify the reported iPhone view on hardware.

## 13 December 2026 · Shared painted characters and world scale

Start with [game systems](DESIGN.md), [balance](BALANCE.md), [painted characters](ART-STYLE.md), [architecture](ARCHITECTURE.md) and [implementation](RENDERER.md). Earlier entries below are history. The single art density is RENDER.kesh.environmentPixels. Keep the frame budget separate. Use pair, folk and kin for the nine travellers and wild for West Gate and Pudding. The original dungeon foes remain in use.

[Phone contact sheet and shots for c0f2342](https://github.com/gszlin-creator/guild-street/actions/runs/49100177172/artifacts/16670148897). Check the scale of faces at normal phone distance and the drake's feet through reversal. Physical phone performance and long-term economy still need play feedback. No progression or save changes.

## Archive of previous iterations

## 13 December 2026 · West Gate and guild trades

This entry supersedes the preview notes below. Follow DESIGN for play, RENDERER for scene ownership and ART-STYLE for the current grids. Keep the version 1 class keys. Start with a first return, try a West Gate job under Parties, then inspect a sighting in Pedia. Station the same hero only once rested. Each gate has its own worker. The guide and first-use tips live in familiar.ts.

Check the Playtest contact sheet, including the canal, guild, forge, alchemist, steward, training and road. Keep the offline export independent of the live save. The release candidate 0e93a07 passed the [phone and offline checks](https://github.com/gszlin-creator/guild-street/actions/runs/49097522250/artifacts/16669122399). Outstanding checks are physical device performance and a longer playthrough for balance. The private Chapel Lane preview is separate from the live game.

## 12 December 2026 · Paired weapons

The forge offers additional weapons and matching gear in each tier. The original blade and shield ladders supply recipe costs and gates. Use stockOptions and fitsOffhand for the picker and automatic upgrades. Auto-kit stays within an equipped family. A greatsword counts for both hands for reach and set bonuses. Ammo and coatings are reusable. Fire and Frost currently change focus stats and hit colours. No elemental weaknesses or skill trees yet. Legacy attack choices last until the next weapon swap. Preview only. PR #23 is still a draft.

## 12 December 2026 · Stonebound and workshop clearance

RENDER.hero.stoneboundPace controls street travel and dungeon stepping. Party timings are unchanged. The shared workshop settings in RENDER.yard place the workers behind the props and align kerb approaches. Keep wider bodies clear of the prop when adjusting hand reach. Current changes are on the private preview only. PR #23 remains a draft pending explicit visual approval.

## 12 December 2026 · Combined live test iteration, PR #23

George authorised preview followed by live testing. The six species use pair.webp and folk.webp. The three backdrops in depths.webp cover six floor themes. Check ?monsters&strike=1 for all 13 foes. Choose the attack school in an equipped hero’s weapon slot at home. Keep evolutions, trees and combat balance out of this iteration. Use the performance numbers in STATUS as software Chromium diagnostics only. Check the channel from the alchemist and bridge, with the wheel turning along Z and its shaft extending into the right bank. Further design-language revisions await visual feedback.

## 12 December 2026 · Working yards and river (draft PR #23)

This preview used separate scenery and traveller densities, since superseded. The adaptive framebuffer has its own budget. Keep sprite sampling in local coordinates before flipping or selecting a frame. The tavern, forge and alchemist use reserved stations and the hero activity clips. Check guest capacity when editing seats. Keep the rear falls visible past the wheel from both the mill and the alchemist. Check the guild roof on short screens and the paired lanterns at the dungeon. Keep the live game and design language unchanged pending George’s visual approval.

## 12 December 2026 · Chapel lane (draft PR #23)

RENDER.terraces.stairGap adds clearance to the usual plot gap for all three stair flights. Six steps carry the original .86 drop from chapel to dungeon. The upper garden and recessed roof use existing artwork in kesh/foreground.ts. If changing the spacing, check the route tests, both landings and the view during a swipe. Keep live and the design language unchanged pending approval.

## 12 December 2026 · Through the gates (draft PR #23)

The dungeon is still gate. Swipe once more to east, the new opposite stop to west. gatelight.ts places the paired arches, tunnel backs and shafts. RENDER.gateLight drives both their angle and the traveller turn after avoidance. The chapel and dungeon use the front of their existing atlas art. The wheel face and timber drum share millTime. Keep live and the design language unchanged until George approves.

## 12 December 2026 · Fixed street view (draft PR #23)

StreetCamera.aim uses the same pitch on every stop. Glide tracks position with a pullback on swipes. Compose by moving the focus using glide.offset in config.ts. The west arch and its light share gateLight coordinates. The painted doors use a shared spill material, lamps use framed amber glass and post.ts grades the glow. Keep the live build and design language unchanged until George approves. The cellar trench still reads very dark from this angle.

## 12 December 2026 · Grounded facades (draft PR #23)

The building planes in kesh/art.ts stand upright with their bases along local X. Sill values are source pixel rows. Recheck those rows if the atlas changes. The guild landing and stairs share RENDER.terraces dimensions. Moving characters and small props still use camera-facing sprites. Keep the design language unchanged until George approves.

## 12 December 2026 · Painted Kesh preview

PR #23 now includes the painted town. No merge or design language edit until George approves. The atlas rectangles and animation uniforms are in kesh/art.ts, buildings in kesh/houses.ts, and the separate wheel in canal.ts. The street uses sprites over the existing 3D walkable surfaces. Each building has one painted view. The offline showcase now packages the WebP sheets and checks that they load. Character progression is still on hold.

## 12 December 2026 · Stone stairs (pending review)

PR #23 is a preview. Keep main and the design language unchanged pending George’s approval. The stair breaks in kesh/route.ts drive walking heights, flat paving cuts and the risers in kesh/terraces.ts. Check the forge, shrine and vault views after changing plot spacing.

## 12 December 2026 · Lantern quarter

The road, shop pivots, activity yards and camera now share districtZ in kesh/route.ts. The stepped street still uses ten stops. The camera shows the market crossing lengthways from the shrine. Lower shop interiors use the existing atlases with emissive amber and jade glass. Background houses are batched separately from the near roofs. Keep character progression art on hold.

## 12 December 2026 · Winding Kesh

The street now has a raised guild terrace, staggered fronts, sloping road, mill bridge and a new market footbridge. The road and both camera and pedestrian paths use src/render/kesh/route.ts. Movement stays in local coordinates until avoidance has run. Keep the river basin and landing clear. All heroes, cards and villagers use the pair atlas with species heights. These are temporary stand-ins. George wants a discussion before new variants or progression art. Equipment still affects gameplay but has no individual sprite layers yet. All enemies use their dedicated sculpts.

## 12 December 2026 · HD-2D street is the default

The Playtest archive includes a local `shots/Kesh.html` tour for desktop browsers. Open `?showcase` for a disposable dusk session with upgraded buildings or the root URL for the normal save. New architecture, pavers, city backdrop, canal highlights and dungeon surfaces use pixel textures. The first two scenery travellers are temporary goblin and Corvi sprites. George wants the species height differences maintained. Ask him about evolution, variants and progression before working on playable characters. The full character pass is on hold. The mill crossing is the one dedicated river frame, with a wider basin, a skiff and an opposite landing for future expansion. New textured ramparts replace both town wall meshes. Existing props, bridge, mill, square, trees and rigs remain in 3D. After reviewing the 390×844 guild and river shots, tuned daylight contrast, the near roofs, river shader and HUD. Check visual quality on actual phones next.

## 12 December 2026 · Kesh camera

Ten stops cover the street. George chose a wider oblique view and short transitions. **Ask George before rebuilding any characters** so variants, progression and evolution can be agreed together. Keep the current rigs and equipment meanwhile. Viewport checks include iPhone 18, both Fold 8 models, Duo, the short Safari layout and unfolding without changing stops. Next review phone framing, gesture feel and readability.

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

## Frame rate on phones (2026-12-11)
Measured by triangles per frame (`canvas.dataset.calls/tris/fps/tier` on the street canvas): the street drew about 2.2M triangles, half in the sun shadow pass, which redrew the whole far city every frame. Now: shadow map redrawn every 3rd frame (`RENDER.perf.shadowEvery`, `?shadow=0` turns shadows off for a test), the far city casts and receives no shadow, no MSAA on the post-processed canvas, a quality governor in `Street` (`RENDER.perf.scales`: steps the pixel ratio down 1, 0.8, 0.65, 0.5 when frames run long, back up after a calm; `dataset.tier`), and while the dungeon panel is open the street runs at 30 fps and sits out any tick the panel drew on. Dungeon pixel ratio cap 2 to 1.5. Not yet measured on real hardware. Legacy building models are gone: baked arch models only, a plain block placeholder while one loads (`placeholderModel`), `buildingLamps` keeps the lantern light positions. `public/models/buildings` and `build_town.py` deleted; the city draws nothing for a row until its baked blocks load.

## Open PRs and branches

- Merged: PR 2 (architecture guide v2), PR 3 (world sheet), PR 4 (sculpted species default), PR 8 (baked street, 2026-12-11 02:48).
- Baked street (on main): offline bake `scripts/arch/` (`npm run arch:build [id ...]`): SDF parts at res 80 (trees, mill, gate 64), sky occlusion + cavity + warm bounce in an atlas, own lamps in atlas alpha, greedy quads, written to `public/models/arch/<id>-<level>.bin.gz`. Loader `src/render/arch.ts` (`?arch=0` = old block models; `archModel(id, level, tint)`; knobs in `RENDER.arch`).
- Street finish PR from `agent/claude-street-finish` (George's 02:58 asks; merge approved once checks pass):
  - Left gate: small square before it (`RENDER.edges.leftPad`), bright road beyond, light shafts and a pool on the cobbles (`src/render/gatelight.ts`, `RENDER.gateLight`).
  - Travellers: 30 sculpted villagers come in by one town gate, stroll with pauses and leave by the other, then return later (`src/render/townsfolk.ts`, `RENDER.travellers`). Legacy `RENDER.town` stays for the 2D renderer.
  - Background city rebuilt in the new language: 8 baked house blocks (`scripts/arch/backrow.ts`: jettied timber, stone, ruin with a tree, slate tower, copper rune dome, covered bridge, laundry, brass pipes) at res 32 (`back`) for the near rows and res 18 (`far`) for the far row; city wall stretches (`city-wall`, res 14) and a far skyline (`spire`: bell tower, golem stack, hall, res 12) mixed with far blocks. `city.ts` strings them along each row (`RENDER.city.rows[].model/scale/tint`); box houses stay as the fallback while loading and with `?arch=0`. Citadel is still boxes (hazed).
  - Clutter: `scripts/arch/dress.ts` adds heaps of crates/barrels/sacks, a broom, pots, bunting, pigeons and a bird cage around each door at levels 2-3; shrine and alchemist now bake levels 1-3.

## UI state (2026-12-11, UI thread)

Type is Pixelify Sans everywhere (no book face, no italics, scale 12/14/16/20/24; the Lettering picker is gone, `?font=book` still works for screenshots). `.app.tiny` (height under 600) compacts the HUD, hides the sheet title, caps the sheet at 32% and shrinks tabs, for iPhone Duo outer with Safari bars (466x540, id `duo-outer-safari` in `scripts/viewports.mjs`). Hero traits, injuries and scars are tappable chips on the Heroes page; the detail shows flavour plus the effect list from `describeEffects` (`src/ui/format.ts`). Viewport run seeds two traits to screenshot them.

UI audit 2026-12-11 (13 viewports plus Stock and Ledger at 466x540): no spill or overlap, street band is 190px or more everywhere (smallest: Duo outer with Safari bars, 281px). Follow-ups done: guidance card has a Hide button and starts shrunk on `.app.tiny`; Tavern now has colour per function (verdigris headings, lavender flavour, green good news, rust warnings; brass = pressable); tabs open at their title.

- Gate square PR from `agent/claude-gate-square` (George 12-11 07:52-08:01): the left end is now gate, then an open square for future events (`RENDER.edges.leftPad` 8.2; baked `square` model from `scripts/arch/square.ts`: fountain with a lantern-bearer statue, timber stage, notice board, benches, bunting; cobble rings round the fountain in `ground.ts`), then the guild. The 3D camera's left stop is `RENDER.camera.gateView` from the left wall. The red line was the yard kerb strip: now broken kerb stones. The cellar barbican is much bigger (gate.ts `IN/OUT/CROWN/VAULT/TOP`; stair width 2.5) and heroes fade out earlier (`stair.fadeFrom/fadeTo` 0.08/0.55, hidden once fully dark). The barge quay is baked (`quay`, `quayYard` in scripts/arch/yards.ts).

- Town walls PR from `agent/claude-town-walls` (George 12-11 08:27): both street-end walls baked (`town-wall` 1 = left, 2 = right, `scripts/arch/townwall.ts`, res 32; `Building.drop` culls their outer face). `edges.ts townWall(..., baked)` keeps only the live gate light/dark and torches. The yard kerb is gone (plain cobbles). Playtest: actions get 60 s (`PLAYTEST_ACTION_TIMEOUT`) because CI renders ~0.5 fps; the workflow runs on pushes to main and on PRs only (no double runs on agent branches).

## Next steps, in order

1. George reviews the finish PR screens. Likely follow-ups: baked town walls at the street ends and stair-trench walls (still blocks), the citadel in the new language, per-season tree variants, and a triangle/draw-call check on a real phone (street ~1.3M triangles; back rows add ~30k per block, 2-4 blocks on screen).
2. Fix street blur flashes and walker clipping (separate thread; it adds walker separation, keep travellers compatible).
3. Dungeon panel far layers at the coarser density; then economy and 3rd party slot items in STATUS.

## Street flow fixes (2026-12-11, PR agent/claude-street-flow)

- Blur flashes: the depth fade took its focal distance from the depth buffer at one pixel, so it jumped whenever a gap or lamp crossed it while panning. It is now a fixed street-plane distance (`PostPass.focalDistance`). Lamp point lights also used to switch on or off in one frame when the camera moved; they now fade (`RENDER.lampFadeMs`) in `street.ts`.
- Walkers: `src/render/avoid.ts` sidesteps heroes and villagers around each other and anyone standing (smooth, capped, `RENDER.avoid`). It takes any figure root, so the villager pool just needs to stay in `Town[]` (`street.ts walkers()`). Feet follow the sett under them (`groundHeight` in ground.ts, shared with the stamps), which closes the sinking-feet item.
- Stair: a party walks the route and the stair as one distance, single file `RENDER.hero.lineGap` apart (was piled on the same tread); `stairWalk(route, t, going, index, count)`.

- 2026-12-11 crowd pass: avoidance now uses per-species body radii (`RENDER.avoid.radii`, stonebound 0.55) and a relaxation solve over all walkers (heroes + the 30 travellers), starting `look` before bodies touch. A headless 30-traveller sim measured overlaps falling from 4.3% to about 1% of near-pair frames (0.6% deep). Party spacing `lineGap` is 0.85 for the same reason.

## Deferred queue (do after art and layout are final)

- (empty: the villager pool and sinking feet are done)

## Working rules

- Ask George before merging. Merge only when `npm test`, `npm run lint`, `npm run build` and `npm run playtest` pass, with the contact sheet attached for visual work.
- Branch `agent/<tool>-<topic>`, small commits, append to `docs/STATUS.md` before you stop.
- Model split: art, visuals and planning on Opus; implementation, tuning, UI and bug fixes on Sonnet.
- Sandbox playtests may need `PLAYTEST_CHROME` pointed at a local Chromium; see STATUS.
