# Status

Handoff log. Newest entry at the bottom of the log. Read this before you start, and append to it before you stop.

## Current state

[Guild Street](https://gszlin-creator.github.io/guild-street/) deploys from main. See HANDOFF for the active iteration. Painted Kesh has nine species, two dungeons, four West Gate requests, eight work posts and 23 entries in Pedia. Save version 1 is retained.

## Earlier issues to recheck

- Heroes' feet sink into the cobbles.
- Environment is lower fidelity than the sculpted characters; architecture is being redone (see HANDOFF).
- Night facades can get hot spots where a lantern sits against a wall (`lampGain`, lantern positions).
- Verify the post pass on a real phone.

## Next

See `docs/HANDOFF.md`.

## Log

### 2026-12-09

Renderer split, then the 2D test street, then the 2.5D pass with the ugly goblin.

- `d1ee2db` — Split `src/render` into single-purpose modules and a typed look config. No visual change intended.
- `c00d4d4` — Added `src/render2d` behind `?r=2d`, and the sprite pipeline from the magenta paintings into `public/sprites`.
- `80b57f8` — Dropped the Python bytecode that had slipped into that commit.
- `b547d00` — Lit 2.5D street: parallax planes, normal maps, point lights, perspective cobbles, and the squat goblin cut from `goblin-parts-ugly.jpg`, with `handR`, `handL`, and `head` sockets.

3D is still the default on the live site. Docs for other agents landed in the commit that added this file.

### 2026-12-09

Source moved to GitHub; Pages now deploys from Actions on push to main.

- `b87dd32` — Merged the source history (`3116d33`) into `main` without rewriting it. The previous built site is `site-archive` at `6c69bed`. The prototype branch `cursor/guild-street-prototype-a347` is `126af49`.
- `64ac2bf` — Vite `base` is `/guild-street/`. `.github/workflows/pages.yml` runs `npm ci`, `npm test`, and `npm run build` on push to `main`, then publishes `dist` to `gh-pages`.
- `c43f1fa` — The publish step authenticates with the Actions token. Workflow run [48433756330](https://github.com/gszlin-creator/guild-street/actions/runs/48433756330) succeeded.

The token cannot change the Pages source (`pages=write` and `administration=write` are missing). Pages is still “Deploy from a branch”, branch `main`, folder `/`. That serves the source `index.html`, not the build. Switch it to branch `gh-pages`, folder `/ (root)`.

### 2026-12-09

Automated playtest, so routine visual checks do not need an agent driving a browser.

- `a85ac26` — `npm run playtest` builds the site and drives Chromium at 390×844 through the 2.5D street (`?r=2d&dev=1`) and the 3D street (`?dev=1`): canvas, drag left, drag right, send the first hero, Skip to night, Noon, Dress the goblin. Shots are `playtest/shots/`. The labelled sheet is `playtest/contact-sheet.png`. `.github/workflows/playtest.yml` runs on push and pull request and uploads that folder. Pages deploy does not wait on it.
- `65c48cb` — The drag step waits out a slow frame rate. CI's first run failed because the 2.5D camera was still coasting.

George has applied the Pages setting: Deploy from a branch, `gh-pages`, folder `/ (root)`. The live URL serves the built page. If that setting is ever missing, put it back there; this token still cannot change it.

### 2026-12-10

Lit voxel restyle, on branch `agent/claude-lit-voxels`.

- Toon materials everywhere in `src/render` (`toon.ts`, ramp in `RENDER.toon`). Faces read as flat bands. Voxel corner shading softened.
- Sun and moon cast one shadow map that follows the camera (Detail only).
- Post pass rewritten: HalfFloat scene target (8-bit fallback), half and quarter downsample, separable Gaussian, then bloom above white, tilt-shift, vignette, and tone mapping in one composite. Simple keeps bloom only and no shadows.
- Iron street lamps in the gaps between plots. The eight point lights go to the lamps nearest the camera.
- Camera closer and lower (24° pitch). Skyline lower and hazier. Facade bricks chunkier.
- Goblin rebuilt as a chibi in `build_vox.py` (big head, barrel body, stubby legs). Sockets moved. Heroes scaled to about a third of a building (`RENDER.figure`).

Still open: merge the branch, tune night facade hot spots, decide whether to retire `src/render2d` and the painting pipeline, more building levels as `.vox`.

### 2026-12-10 (later)

Double-density goblin and gear, on the same branch.

- `build_vox.py`: goblin is now 32×18×34 (was 16×10×17) with brows, nose, fangs, belt and buckle, boot cuffs, tapered ears. Knife, shield (planked, rimmed, boss) and kettle helmet rebuilt at the same density. Sockets and origins updated. Gear must stay at the body's density, because it is scaled in body voxels.
- Facade bricks on the procedural buildings at step 1 (was 1.5).

Still open: the tavern `.vox` and the procedural buildings are at the old density. Doubling them means rewriting `inn()` and halving the stamp sizes in `buildings.ts`.

### 2026-12-10 (goblin restyle)

George picked a slim, cute style (about three heads tall, thin limbs, oversized gear) over the chibi.

- `build_vox.py`: new goblin, 18×10×28, with `parts` boxes for `legL`, `legR`, `armL`, `armR`, and `head`. Knife (short sword, blade up), shield, and kettle helmet resized to match. Blush is palette index 26.
- `vox.ts`: `cropVox` cuts a model by z-up boxes. `modelFiles.ts`: `instantiateRig` builds the base plus one pivot per part. `figures.ts` swings the parts on the walk and hangs gear on the part that holds its socket, so the knife swings with the arm. A `.json` without `parts` still loads as one rigid mesh.
- MODELS.md should mention `parts` the next time someone edits it.

Next: buildings, using George's references (warm golden-hour voxel town, clay tile roofs, dense detail).

### 2026-12-10 (buildings)

- `scripts/models/build_town.py` writes every building and level (`<id>-<level>.vox`) in the warm voxel-town style George picked: stone plinths, plaster in several colours, clay tile and slate roofs, shutters, flower boxes, lanterns, bell tower, copper dome. Two voxels per building block. The tavern now comes from here, not `build_vox.py`.
- Building `.json` can list `lamps` in voxel coordinates; `plots.ts` turns them into point lights. Authored windows are tinted down by day (`RENDER.dayGlass`).
- The inn name sign is now sized to the tavern's hanging board (`RENDER.sign`).
- Goblin made uglier (hooked nose, tusks, uneven yellow eyes, warts, notched ears) and lankier (head about a third of the height), per George.

Open: the forge fire is dimmed by day along with the windows (one glow mesh per model); the empty-plot stake is still procedural; the procedural `buildings.ts` models are now only a fallback.

### 2026-12-10 (kit system, overnight thread)

George asked for equipment, five tiers for every race with models and animations, and gameplay improvements, iterated overnight and merged in small steps.

- Kit system: four slots (weapon, armour, helm, off-hand) and five tiers (scrap, iron, cellar-steel, crown, drowned). New materials gloomsteel and drowned pearl on floors 6 to 8. Floor drops, salvage at the forge, a set bonus, and auto-kit on return. Logic in `src/sim/gear.ts` with tests in `gear.test.ts`; the kit panel is `src/ui/kit.ts`. `Dress the goblin` now steps the first hero through full sets of tiers 1 to 5.
- Save stays version 1: `repair` gives old heroes empty `helm` and `offhand` and turns `autoKit` on.
- `scripts/playtest.mjs` takes `PLAYTEST_CHROME` (a local Chromium path) and has a new Kit panel step.

Next on this thread: voxel heroes for the other five species, race-styled gear per tier, attack and cheer poses, then auto-delve.

### 2026-12-10 (UI pass 1: theme and HUD)

Overnight UI work, branch `agent/claude-ui-theme`.

- `styles.css` rewritten in a warm tavern style to match the lit voxels: dark wood panels with brass trim, parchment for notes, goals and modals, hard 2–3px bevels and small radii instead of soft glass. Old CSS variable names kept; new ones are `--wood*`, `--brass*`, `--parchment*`, `--edge`.
- Fonts bundled with Vite (no external requests): Alegreya SC for titles and buttons, Alegreya Sans for body. `@fontsource/*` latin subsets only.
- HUD is one row: clock with weather icon, one goal chip (the first unfinished goal, tap to open all three), gold with a coin. Graphics and Debug are 44px icon buttons under the gold.
- `.dungeon-dock` (`data-testid="dungeon-dock"`) sits under the HUD for the live dungeon panel; the dungeon thread owns its contents and `src/ui/dungeon.css`.
- The bottom sheet is a solid panel with a grip. Tapping the grip, or the active tab again, lowers it to show the whole street. The sheet title is drawn once by `fillSheet`, above coach and flare cards.
- Playtest drags the street at 45% height (was 55%), because the sheet is now opaque.

### 2026-12-10 (heroes for every species, race kit)

- `scripts/models/build_heroes.py`: voxel heroes for human, burrowkin (badger), corvi (crow), mirefolk (frog) and stonebound, on the goblin's skeleton; and kit for all six species in five tiers (weapon, shield, helm, chest plate, pauldrons). Each species has its own weapon: goblin cleaver, human sword, burrowkin war-pick, corvi sickle, mirefolk spear to trident, stonebound maul. 144 small `.vox` files.
- New sockets `chest`, `shoulderL`, `shoulderR`; the head socket is now the brow, per species. The goblin's `.json` is patched by `build_heroes.py`.
- `?gallery` shows all six species in a tier of kit (`&tier=0..5`, `&spin=0`). `scripts/gallery.mjs` screenshots it.

Open: art polish per species (badger face, frog helms), attack and cheer poses, glow pulse on tier 5.

### 2026-12-10 (poses)

- `Figure.setPose(kind, t)` in `src/render/figures.ts`: `attack` (overhead wind-up and chop), `hit` (recoil), `block` (shield up), `cheer` (arms up, a hop). Call it after `setStep`; `t` runs 0 to 1. `poseAngles` is exported for anyone who wants the raw angles.
- `Figure.setGlow(seconds)` pulses the glowing kit (tier 4 ruby, tier 5 pearl).
- On the street, heroes cheer for two seconds when they get home, and practise a swing every nine seconds or so while at home (`RENDER.hero.cheerMs`, `RENDER.hero.spar`).
- `?gallery&pose=attack` (or `hit`, `block`, `cheer`) loops a pose; `GALLERY_POSE=attack node scripts/gallery.mjs`.

### 2026-12-10 (keep delving)

Genre research (idle RPGs: AFK Arena/Journey, Legend of Mushroom, Gold & Goblins; Eric Guan's idle design notes) points at three things this game lacked: progress that keeps running without input, less screen-hopping around gear, and rewards on staggered clocks. The first two are in.

- Standing orders (`src/sim/orders.ts`, tests in `orders.test.ts`): Keep delving on the send form (on by default after the first return) and on each party card. A party that comes home whole goes back down when rested. Offline catch-up runs them too.
- Auto-kit (earlier today) covers the gear friction.

Next: a bounty board on staggered clocks (short, daily, seasonal) paying out kit chests.
### 2026-12-10 (UI pass 2: flares, choices, HUD row)

Branch `agent/claude-ui-flares`.

- Flares no longer pin a full card over every tab. Off the Parties tab (or with the sheet lowered) each flare is a slim red banner riding on the sheet's top edge with the timer and an Answer button that opens Parties. The full card shows only on Parties, and is no longer sticky.
- Flare choices are two-line buttons in a grid: the action, then its cost or effect (`twoLine()` splits labels on " · ").
- `paintLive` updates every element for a flare timer (banner, card and tab badge).
- The Detail/Simple toggle moved out of the HUD into Ledger, as a Graphics card with the save buttons. The HUD is now one row: clock, goal chip, gold, and Debug only in dev. The dock top is the CSS var `--dock-top` (64px) so the dungeon panel never sits under HUD buttons.
- The ledger is a ruled list. The goal dropdown is at least 250px wide. Toasts appear mid-street instead of over the dock.
- Empty error lines no longer draw a red bar on the naming modal.

### 2026-12-10 (bounty board)

- Bounty board on the guild card (`src/sim/bounties.ts`, `src/ui/bounties.ts`, tests in `bounties.test.ts`): a half-hour notice, a daily one, and a seasonal one, each paying gold, and the longer two paying kit. This is the staggered-clock reward loop from the idle-design research: a reason to look in now, tonight, and later in the week.
- Measured with one goblin on Keep delving, offline: about 10 floors, 6 runs and 40 gold an hour early on, level 5 and floor 5 after eight hours. Bounty targets use those rates.
### 2026-12-10 (live dungeon panel, Cellars monsters)

Branch `agent/claude-dungeon-panel`.

- `src/ui/dungeon.ts` + `src/ui/dungeon.css`: a live window into the Cellars in the street's `.dungeon-dock`. Shows the watched party walking, fighting and looting, with hero HP from the sim, the floor name and wave (`2/3`), and a caption. Tap the bar to fold it to one line (remembered in `guild-street-dungeon-collapsed`). With several parties out, dots switch between them; a party with a flare is picked first and the frame pulses red. Hidden when nobody is out.
- `src/render/dungeon/`: its own small WebGL canvas (no post pass, no shadows, 30 fps cap, pixel ratio ≤ 2), made only the first time the window opens. `corridor.ts` is a looping cellar corridor (brick wall, arches, grate, barrels, torches) over an animated toon-water channel shader. `stage.ts` places heroes (`makeFigure`, using the equipment thread's `setPose` attack/hit/cheer/block and `setGlow`) and monsters, with hit sparks, flash, coins on the loot, and a rising red flare. Tuning is in `look.ts`.
- `script.ts` (tested) turns a party's `phase/floor/progress/travelled` into a beat. Each floor is split into waves from `FLOOR_WAVES` in `src/data/monsters.ts`; each wave is walk-up, fight (foes drop one by one by toughness), loot. Pure presentation: the sim still resolves a floor as one roll, and nothing in `src/sim` changed.
- Monsters: `scripts/models/build_monsters.py` writes `public/models/monsters/*.vox` at hero density with `parts` for animation: bilge rat, cask slime, drowned smuggler, crate mimic, sump eel (stands in the water channel), the Cellar King (floor 5 boss), lamp wisp, gate warden. Each has a gait in `MONSTERS` (scurry, hop, stride, lurk, sway, float, loom).
- Playtest: the Party step now waits for the dungeon canvas to draw three frames.

- Then: each floor fades in from black off the stair with a "Floor N: name" caption; the boss (Cellar King, gate warden) gets a gold "blocks the way" caption, and its blows shake the camera; a foe's strike throws red sparks off the front hero. Monster lighting softened so their colours read.

- Then: four corridor looks in `corridor.ts` (`THEMES`, `themeForFloor`): cellar brick (floors 1–4), the King's hall with crown banners and bones (5), the Understreet's plaster shopfronts and setts (6–7), and the Old Gate's big stone, portcullises and green rune light (8). Each is built once, the first time a party reaches it.

Open: damage numbers; a stair model for the fade.

### 2026-12-10 (UI pass 3: street and heroes menus)

Branch `agent/claude-ui-street`.

- Street tab: the tall building list at the bottom is now a horizontal plot strip under the title. Each chip shows the name and level pips; empty plots are dashed, a green corner marks an upgrade you can afford, scaffolding shows hatched pips. The selected chip is centred after each render.
- Building card: name with a level badge, synergies in green, then an upgrade box (“Raise to level N”) with cost chips that turn red when short (gold, and have/need for materials), then the building's own body.
- Heroes list: class and level on one line, plus a coloured status tag (At home, Resting, In the Cellars, Remembered).

### 2026-12-10 (reforge, party odds, model polish)

- Reforge in the stockroom: three of a piece become one of the next tier (`reforge` in `src/sim/gear.ts`). Spare drops now have a use besides selling.
- The send form shows party power and "steady down to floor N" (`steadyFloor` in `derive.ts`), updated as heroes are ticked.
- Kit colours: cellar-steel is bluer, drowned kit glows only at its pearls. `?gallery&species=goblin,human` filters the line-up.
### 2026-12-10 (town life: background, street ends, depth fade)

Branch `agent/claude-town-life`.

- Villagers (`townsfolk.ts`) are any of the six species, using the kit thread's hero models with no kit. `RENDER.outfits.clothSlots` names each species' tunic and breeches slots; `outfit()` in `figures.ts` repaints them from `RENDER.outfits.town` by seed. Heroes are no longer recoloured.
- `build_vox.py` no longer draws the other species (that is `build_heroes.py` now); it keeps the goblin and the first gear.
- Background (`city.ts`): each row is gabled, jettied houses with stepped voxel roofs, towers, chimneys and trees on a grass strip, coloured per instance (`RENDER.city.walls/roofs/leaves`). A fourth, slowest layer has rolling hills and a hilltop keep.
- Street ends (`edges.ts`, new): cobbles thin out raggedly at `streetBounds()`, a dirt track with ruts carries on into grass, with dry-stone walls, fences, voxel trees (`voxTree`), flowering bushes, barrels and a signpost. Back gardens get hedges and a few trees between plots. Leaves follow the season. The dark hole in front of the gate is packed earth.
- Depth fade (`post.ts`): the scene target now has a depth texture. Past the thing at the focus point, the image softens into the half-size copy (`fadeStart`..`fadeMid`, still readable), then the blurred one with haze (`fadeEnd`). The haze colour follows the fog/horizon. Tilt-shift now only blurs below the focus line. Numbers in `RENDER.post`.

Next: funkier, less generic buildings; moving water in the street gutter.

### 2026-12-10 (recap for long absences)

- The away recap folds Keep-delving runs: "27 parties came home. The last two:" instead of 27 lines, one line for how often parties went back down, and a line when bounties are ready to claim.
### 2026-12-10 (fonts restored)

- `9eff385` replaced `src/main.ts` and dropped the `@fontsource` imports, so the UI fell back to Times. Restored them, and the playtest's Loaded step now fails if Alegreya Sans or Alegreya SC is not loaded. Keep those imports at the top of `main.ts` when editing it.

### 2026-12-10 (class affinity)

- Strikers get 30% more strike from weapons, wardens 50% more guard from shields, scouts extra reach from helm and armour (`GEAR` in `balance.ts`). Kit out hands each slot to the class that favours it first. The kit panel says which.

### 2026-12-10 (UI pass 4: wide screens)

Branch `agent/claude-ui-polish`.

- Desktop and fold layouts: the tab bar sat under the sheet (z-index 3 vs 5) and could not be clicked. It is now above it.
- The goal chip is capped at 380px and centred, so it does not stretch across a desktop street.
- On portrait tablets (640px and up) the sheet is centred and at most 680px wide.
- The first-run coach no longer offers "Open the board" while you are already on it; it says to tick the hero and send.

### 2026-12-10 (UI pass 5: motion)

Branch `agent/claude-ui-juice`. Small, steppy motion to match the voxel look; all of it is off under `prefers-reduced-motion`.

- Gold pill hops when gold comes in and shakes when it is spent, with a floating `+N` / `-N` under it (`juiceGold` in `app.ts`, checked every frame).
- Switching tabs slides the sheet's cards in, staggered, for 0.3s. Re-renders inside a tab do not animate.
- The "affordable upgrade" corner on plot chips blinks; toasts pop in.
- While the dungeon panel is showing, the open sheet is capped at 34% height (was 38%) so the street keeps a usable band.

### 2026-12-10 (UI pass 6: stockroom and send form)

Branch `agent/claude-ui-stock`.

- Stockroom is grouped into Supplies, Materials, Loot and Kit cards. Each row has a parchment quantity tag, the name, the blurb in small type, and stacked two-line action buttons (Sell · 3g, Break down, Reforge 3 · next tier).
- Send form: each hero is a pickable row with a small portrait, class, level and temperament, and a checkbox on the right; picked rows light up in brass. The power/odds line is a highlighted verdict above the run options.

### 2026-12-10 (UI pass 7: hero profile nav)

Branch `agent/claude-ui-hero`.

- Hero profile opens with "‹ All heroes" at the top (the bottom "Back to the book" stays) and ‹ › buttons with "2 of 5" to step through heroes without going back to the list. The portrait stage is 170px tall (was 200px).

### 2026-12-10 (funkier buildings, walled-city background)

Branch `agent/claude-town-life`.

- Buildings (`build_town.py`): new helpers `witch_hat` (round stepped cone with a sagging tip), `round_tower`, `crooked_chimney`, `flag`, `bunting`, `mug_sign`, and accent palette slots 200-211 (teal, purple, lilac, mustard, coral, banner blue, potion green and magenta glows). Guild gets a blue banner, a floppy-hatted bell tower and a corner turret; the tavern is top-heavy (mustard upper floor), with a giant tankard sign and an attic turret; the alchemist is purple with a teal roof, potion windows, a cauldron and a wizard's tower; the forge has a wobbly ember stack and an anvil sign; market stalls are colour-striped with bunting; the shrine has a teal dome and paper lanterns; the gate has banners.
- Background (`city.ts`), after George's walled-city references: two rows of tall, jettied, leaning houses (timber bands, shutters, flower boxes, vines, dormers, lanterns, wooden bridges between neighbours, the odd tower), a crenellated city wall with towers, a field of spires, and one huge tiered citadel far back (`RENDER.city.citadel`, no scene fog so it reads as a cool silhouette; the post pass hazes it). On wide screens the camera looks down too steeply to see the far layers; the phone view shows them.
- Depth fade softened so far shapes stay legible (`fadeEnd` 45, `farBlur` 0.55, `hazeStrength` 0.28).

- Moving water (`water.ts`, new): a runnel across the street in front of the lamps (`RENDER.water`). One plane with a cheap unlit shader: flow streaks drift downstream on a voxel grid, foam at the stone lips, blinking glints (warm at night), frozen and still in snow. The cobbles leave a gap for it (`channelRows()`), and `channelStamps()` lays the bed and lips.

### 2026-12-10 (UI fixes from a long playtest)

A scripted 375×667 session at ×60 (send, answer flares from the banner, build the forge, hire, every tab) turned up one bug.

- Lowering the sheet then tapping a building, a goal, or a coach button left the sheet lowered, so nothing seemed to happen. Only a tap on the tab you are already on toggles the sheet now; every other navigation (`go`, `pickBuilding`, `pickHero`, tapping a building in the street) raises it.
- No horizontal overflow found in the HUD, sheet or tab bar at 375px, including with a 29-character inn name and the ×60 clock.

- Fix: the "34% sheet while the dungeon panel shows" rule matched whenever the dock had children, even hidden, and also on desktop, where it cut the side panel to a third of the screen. It now needs a visible dock and the phone layout.

### 2026-12-10 (dungeon panel: party switcher)

- With two or more parties out, the dungeon panel shows a row of buttons under its title bar, one per party: the party's name and a hint (`F3`, `Stair`, `Home`, or a red `Flare!`). The watched party is the gold one. A party with a flare pulses red when you are watching another. The row stays visible when the panel is folded, and tapping a party opens it. A flared party is picked first only when nothing is chosen yet. `partyHint()` in `src/ui/dungeon.ts`.
- Speech bubbles: a hero's new line shows over their head in the panel for 4.5 s (`SPEECH_MS`), placed with `DungeonStage.headAt()`. A live flare shows its bark. The panel reads `party.chatter` (the stories thread's log, unique `id`, newest last) when that field exists, with a mark per `kind` (`chatterIcon()`, unknown kinds get a plain quote mark), and falls back to changes in `hero.voice` until then.
### 2026-12-10 (hero stories proposal)

Branch `agent/claude-hero-stories`. Docs only, no code.

- `docs/HERO-STORIES.md`: proposal for traits as data (effects on channels, rarity budgets, stacking caps, a headless trait harness), about 40 quirks and flaws, 14 injuries, scars, tag-selected lines (about 1,100), run records turned into story beats, bonds, and a four-phase plan. Found along the way: four quirks have no effect, `BARKS.supply`/`support` and `SPECIES_ASIDE` are unused, `hero.grit` is never read, and line picks use the sim RNG. George answered the open questions (see the doc's Decisions).

### 2026-12-10 (hero traits, phase 1)

Branch `agent/claude-hero-stories`.

- Traits as data (`src/data/traits.ts`, `src/sim/traits.ts`, caps in `TRAITS` in `balance.ts`). The four flavour quirks now work; injuries match their text and cost grit; grit scales lasting-hurt chance and floors morale; a third quirk slot opens at level 6. Earn rules use new `hero.record` counters (shallow, traps, hungry, kit, kings), repaired on load.
- Line picks moved off the sim RNG to `src/sim/textrng.ts`. Supply and support flares use archetype lines; species asides are used.
- `party.chatter` for the dungeon panel (cap 8, `{ id, at, heroId, text, kind }`).
- `npm run sim:traits` harness (`src/sim/harness.ts`), plus `src/sim/traits.test.ts`.
- Open: phase 2 (tagged line library), phase 3 (records, beats, the big catalogue, shrine healing), phase 4 (bonds, light rivalries).

### 2026-12-10 (hero lines, phase 2)

Branch `agent/claude-hero-stories`.

- Tag-based line library: `src/sim/talk.ts`, data in `src/data/talk/`. 465 lines and 72 intros. Supply barks match the asked item. `party.chatter` gains `clear` and `mourn` kinds. `SPECIES_ASIDE` removed (its lines are in the library).
- Words still never touch the sim RNG (isolation test now also rewrites the tagged library).

### 2026-12-10 (jointed heroes, canal, stronghold street, Riteborn-style motion and shading)

Branch `agent/claude-jointed-heroes`.

- Heroes are built at runtime on a jointed rig (`src/render/rig.ts`, George's style B: 42 voxels per world unit): shoulder/elbow/wrist, hip/knee/ankle, waist and neck pivots. Kit mounts on the joints (`figures.ts`); helms are fitted from their own voxel size (`rig.helmWrap`). `?gallery&tier=N` shows all six.
- Motion (`src/render/motion.ts`): keyframed walk (contact, down, passing, up, mirrored, with hip drop, roll and counter-twist) and an attack with anticipation, a two-frame strike, hit-stop, overshoot and recovery. `strikeTime()` fits it into the dungeon panel's 0..1 strike window; contact lands at t 0.4 to 0.52. Spring-driven tabards, cape and hair (`Trailer`), and a swing smear (`Smear`). `setStep/setPose/setCarry/setGlow` are unchanged.
- Shading (`heroMaterial`, `outlineMaterial` in `toon.ts`, numbers in `RENDER.heroShade`): four-step ramp, cool shadows and warm lights, rim light, and a dark outline drawn as a back-face shell on smoothed normals. Painted detail per species (`detailPaint` in rig.ts) plus baked grain and darker undersides.
- Reference: Riteborn (George's pick) draws on a 320x180 canvas with characters about 38 to 46 px tall; ours are 54 to 59 voxels, so density was not the gap. Study and videos in project files under art-mockups/riteborn-motion; mock page `mock/anim.html` (untracked).
- Street: a canal runs along z under a humped bridge, with a mill and turning wheel beyond it (`canal.ts`, `mill-1.vox`, `mill-wheel.vox` from build_town.py; ready to become a plot). Greenery is gone: town walls with arched gates, portcullis, a round tower and torches at both ends, flagstones, gnarled trees in heaved cobbles (`edges.ts`); no ivy or window flowers. A dense, dimmed back row sits right behind the street buildings (`city.rows[0]`, `dim`, `litShare`) and the depth fade starts nearer (`post.fadeStart/fadeMid`).
- Lamps: animated voxel flames in open lamp cages and gate torches (`flames.ts`); each lamp light wavers by up to 6% (`flames.lightSway`), out of step with its neighbours.
- Open: kit models could be regenerated at the new density; tier-3 helms are still bulky; the mill is scenery until it becomes a plot.

### 2026-12-10 (dungeon panel: chatter bubbles)

- Bubbles now read `party.chatter` directly (hero traits phase 1). On first sight of a party a line shows only if it is under 4.5 s old in sim time.
- Jointed heroes checked in the panel. The hit spark and the foe's flinch now fire at strike 0.42 (`DUNGEON_LOOK.swing.contact`), inside the rig's frozen contact (0.4 to 0.52). Icons for the coming chatter kinds `clear` (✓) and `mourn` (☾). Foe hit flash softened.

### 2026-12-10 (UI v2: foldables, collapse, themes, pixel lettering)

George asked for more iterations: pixel text, more clarity, colour by function on a grey background, and collapse for every menu so cover screens work. Branch `agent/claude-ui-v2`.

- `scripts/viewports.mjs` and `docs/VIEWPORTS.md`: 12 target screens (bar phones, iPhone Duo and Z Fold 8 / 8 Ultra inner and outer, browsers) with an off-screen check and the visible street height for each.
- Collapse everywhere: the sheet has a full-height toggle next to its grip (lowered / normal / full); any card that starts with a heading folds to it; coach hints shrink to a one-line "Hint" chip. The goal chip and dungeon panel already fold.
- `.short` layout under 760px tall (iPhone Duo cover, phones sideways): tighter HUD and tab bar, sheet up to 46%, dungeon panel starts folded unless the player chose otherwise (`dungeon.ts` default only).
- `.wide` layout simplified: menus in a fixed 320–460px column, tab bar the full width of that column (it was squeezed to icons on the Fold 8 Ultra inner screen). The separate `.fold` gutter layout is gone.
- Themes: colours now go through tokens (`--card-bg`, `--btn-bg`, `--c-gold`, `--c-warn`, `--c-flavour`, `--c-head`, …). New `slate` theme: grey stone, gold for money, teal for buttons, red for trouble, violet for voices, green for good news, sky blue for headings. Lettering: `book` (Alegreya), `pixel` (Pixelify Sans titles, buttons and numbers), `pixel-all`. Chosen in Ledger, stored under `guild-street-look`, `?theme=` and `?font=` override. Default is still tavern + book.
- Panel frame, title bar, headings and warnings use the theme tokens (`--card-bg`, `--bar-bg`, `--c-head`, `--c-warn`) and the font vars, so the Slate theme and Pixelify font reach it. `scripts/viewports.mjs` passes.
- Themes: colours now go through tokens (`--card-bg`, `--btn-bg`, `--c-gold`, `--c-warn`, `--c-flavour`, `--c-head`, …). New `slate` theme: grey stone, gold for money, teal for buttons, red for trouble, violet for voices, green for good news, sky blue for headings. Lettering: `book` (Alegreya), `pixel` (Pixelify Sans titles, buttons and numbers), `pixel-all`. Chosen in Ledger, stored under `guild-street-look`, `?theme=` and `?font=` override. Default is tavern + pixel titles (George chose it 2026-12-10).

### 2026-12-10 (balance: pace check)

- `npm run sim:progress [seeds] [days]` (`scripts/sim-progress.ts`): a player bot on a real-time schedule (3, 8 or hourly visits a day, offline cap respected) that builds, hires, forges, reforges, sells and keeps two parties on Keep delving, then prints the median real time to each milestone. `VARIANT=nomastery` turns off the floor-count loot bonus.
- Findings (6 seeds, idle player, 3 visits a day): Cellar King at 14 h, floor 8 and every building maxed by day 2, tier 5 kit worn at 19 h, a full tier 5 set on day 3, level 12 on day 2.6, a hero's quirk slots full within 3 h, and 720k gold earned in 7 days against about 1.3k of building costs. The floor-count loot bonus (`MOD.masteryLoot`) is uncapped: after about 1,900 floors it is ×20 loot. Everything runs off floors per hour (about 15 to 20 per party with Keep delving).
- A tested slow-down package is in project files under `balance/` (`proposal.py`, outputs). Waiting on George before changing any numbers.

### 2026-12-10 (hero stories, phase 3)

Branch `agent/claude-hero-stories`.

- Run stories and beats (`src/data/beats.ts`, `src/sim/story.ts`), pinned stories, plaques, nemesis and payback.
- 25 quirks and 9 flaws (most turn into virtues), 8 injuries, 8 scars, earn events beyond floor clears, a 35-clear gap between virtues.
- Shrine tending (`tendHero`), epithets (`src/sim/epithet.ts`), hero card shows epithet, flaws, turning countdown, scars, pinned story, tend button.
- Open: phase 4 (bonds, light rivalries). The harness is noisy at 40 seeds; use 100+ for fine tuning.

### 2026-12-10 (balance: economy pass, stage 1a)

Branch `agent/claude-equipment`. George asked for content over timers: this pass fixes the economy only; floor, rest and XP timings are unchanged.

- Floor-count loot bonus is capped: +5% per 40 floors, at most +25% (`MOD.masteryLootEvery`, `MOD.masteryLootCap`, `masteryLootMul` in derive.ts). It used to reach ×20.
- Building gold costs ×4 from level 2 up (level 1 unchanged, so the first forge and market still come early).
- Material drop chances halved, pearls included; tier 5 recipes need 2 more pearls each.
- Kit drops rarer: base 0.03, +0.006 per floor, boss 0.25.
- Deep floors 5–8 threat 70/120/170/240.
- pacing.test.ts bot now reads building costs from BUILDINGS; the attentive-player King window moved to game day 5–9 (it lands on 5–7 across seeds).
- sim:progress (6 seeds, idle): King day 2.1, tier 5 worn day 2.6, full tier 5 day 3.6, buildings maxed day 3.1, 34.6k gold in 7 days. Next: a second dungeon zone after the Cellars, then a time stretch toward 1–1.5 weeks.
### 2026-12-10 (hero stories, phase 4)

Branch `agent/claude-hero-stories`.

- Bonds and light rivalries (`src/sim/ties.ts`, `src/sim/bonds.ts`, `BONDS` in `balance.ts`), 46 tie lines, chatter kinds `bond` and `rivalry`, hero card shows friends and rivals.
- Quirk pacing moved from floors to game days: `TRAITS.quirkGapDays` (3) between virtues, flaws turn after `becomes.days` days with a run. A 3-hero Keep-delving party now fills two slots in about 6 real hours and the third (level 6) in about 12; that follows the global pace, which is still an open decision.

### 2026-12-10 (zone 2: the Sunken Chapel, third party slot)

- Second zone, George's pick (theme 1). `src/data/dungeon.ts` now has `DUNGEONS` (`cellars` floors 1–8, `chapel` floors 9–14), `dungeonOfFloor`, `firstFloor`, `lastFloor`, `ALL_FLOORS`; `DUNGEON` still means the Cellars. Floor numbers are global depth, so reach, nemesis, stories and kit drops are unchanged. `party.dungeon` and `order.dungeon` (defaults 'cellars' in save repair), `stats.abbess`.
- Opens when the Cellar King falls (`dungeonOpen`). Boss: the Drowned Abbess (floor 14). New items: Chapel wax (loot) and saint-glass (material). Pearls are mostly found in the Chapel, and tier 5 recipes now need 2 saint-glass. Drowned (tier 5) kit only drops in the Chapel, bounties pay it only after reaching floor 9, and reforge stops at tier 4.
- Send form has a zone picker once the Chapel is open; the gate lists both zones; goals, talk lines (band:chapel, band:abbess) added.
- Third party slot at guild hall level 3 (`RUN.partyCapByGuild`). The refusal and the Street tab's "Parties at once" line name the level that adds a slot.
- Monster ids for the panel: acolyte, candlewisp, bellmimic, pewcrab, abbess.
- sim:progress now marks the third slot and Chapel milestones. Chapel threat numbers are first-pass; pacing comes in the time-stretch step.

### 2026-12-10 (dungeon panel: Sunken Chapel, overlap fix)

- Chapel in the panel (floors 9 to 14): five monsters from `build_monsters.py` (barnacle acolyte, candle wisp, bell mimic, pew crab, the Drowned Abbess with her bell), waves per floor in `FLOOR_WAVES` (the boss floor is Abbess plus two acolytes), and two corridor looks in `corridor.ts`: the flooded nave (see-through water over the walkway, stained-glass bays, candles, broken pews, kelp on the columns, coloured light shafts) and the Apse (the great cracked bell, rose and violet light). `themeForFloor` picks the look; `dungeonOfFloor` (from `src/data/dungeon.ts`) gives the zone on the beat.
- Boss intro: any boss walking into view gets a name card with its blurb and letterbox bars (`.dungeon-intro`).
- Overlap fix: foes queue front to back, each one its real body length (width and depth as turned toward the party) behind the last, so none sink into each other along the corridor. A crowded queue is scaled down to fit `DUNGEON_LOOK.foes.budget` (min 0.6). The captions name the lead monster and "N more" for big mixed waves. Corridor tiles shift (`torchPhase`) so torches no longer wash out the foes at the fight spot.
### 2026-12-10 (balance: time stretch, stage 2)

- `RUN.floorMs` 300k, `bossFloorMs` 400k, `understreetMs` 360k, `restMs` 200k; `xpToNext` = 80·1.45^(level−1); `TRAITS.quirkGapDays` 3→7. `loop.test.ts` extraction guard raised to 2000 ticks.
- sim:progress (6 seeds, 21 days), Idle / Regular / Keen: Cellar King d2.1 / 23 h / 16 h; Chapel entered d8.6 / d5.0 / d3.2; level 12 d7.6 / d6.8 / d6.0; Tier 5 worn d8.6 / d5.5 / d3.6; Abbess down d9.6 / d7.2 / d6.1; full tier 5 d10.1 / d7.5 / d5.8; buildings maxed d4.1 / d4.0 / d3.1.
- Open: Cellars still end by day 2 for idle players; keen players finish in about 6 days; a hero's quirk slots still fill in about 4 h for active players because flaws ignore the virtue gap.

### 2026-12-10 15:55 — character design language (claude)
- George approved the sculpted goblin as the default character design language for heroes, villagers and monsters. Guide: docs/ART-STYLE.md; refs in docs/art/; shared kit src/render/sculpt.ts (rbox, capsule, ellipsoid, smin, limb, eyePaint, sculpt) with RENDER.sculpt. Not yet wired into figures; the six species get rebuilt with it next. Buildings/environment language comes next.

### 2026-12-10 (street layout and style prototypes, branch agent/claude-layout-styles, not merged)

- `src/render/activities.ts`: idle clips for the jointed rig (drink seated, hammer with hit-stop, stir, fish). Mock pages `mock/styles.html` (four style directions) and `mock/yard.html` (front yards, quay, cellar stair) are untracked; screenshots in project files under art-mockups/style-directions and art-mockups/street-layout.
- Waiting on George to pick a style direction and approve the layout before any of it goes into the game.

### 2026-12-10 (street layout: yards, quay, cellar stair; branch agent/claude-street-layout, not merged)

- George's three asks, presentation only (sim and economy untouched). Yards: every building stands back 2.9 units (`RENDER.yard`), leaving a flagged yard with workstations: tavern table, benches, stool and keg; forge anvil, trough, grindstone, coal glow and blade rack; alchemist cauldron on a tripod, bottle table, drying rack. Props appear only while their building stands (and is not being raised). The camera now looks at z 1.9 so yards and street both show; the bridge starts at z 3.3, the cobbles run back under the yards, city row 0 moved back.
- Canal: a fishing quay on the near bank (crates, bollards, net, barrel) and a barge moored in the canal; two fishing spots, rod, line and bobber that dips on the bite.
- Idle life (`src/render/layout.ts`, `heroes.ts`, `activities.ts`): home heroes walk to a free workstation and play DRINK (seated), HAMMER (hit-stop, sparks), STIR, FISH, with the tool in hand (their own weapon hides meanwhile). Fallbacks: a missing or unfinished building closes its stations; a hero with nothing free loiters on the street and still cheers and spars. Heroes walk lanes and yard access points, never straight through props.
- Cellar stair: a trench in front of the gate house with 8 treads running toward the door under it, lantern at the head. Heroes sent out walk to it, descend step by step, darken and vanish; they climb back with the haul. This replaces the old sink-into-the-street. Feet now rest on the cobble tops (`hero.groundY` 0.1) instead of 0.
- Dev params: `?cam=X`, `?travel=T`, `?back=T` (see RENDERER.md). Tests: `layout.test.ts` (assignment never doubles up, held stations, routes, stair drop and walk both ways, clip timing).
- Open: no heroes at night yet go inside; the hammerer's sparks are meshes, not the mote system; the mill and bridge square are unchanged (the bridge is shorter); 2D renderer (`?r=2d`) untouched; second-floor ideas (z-axis street) not started.
## 2026-12-10 — Dungeon monsters: sculpted group 1 (rat, slime)
- `src/render/dungeon/creatures.ts` builds rat and slime at runtime with `src/render/sculpt.ts` (no outlines, bead eyes, creatures-first). `makeMonster` uses it when `hasSculpt(id)`; other monsters still load old `.vox` rigs until rebuilt.
- Rat 1.7x, slime 1.3x in `MONSTERS`. Hurt shows as a small swell (shared hero material is not mutated).
- Next: acolyte, candle wisp, pew crab; then the rest; then keyframed attack/hit clips.
### 2026-12-10 (balance: stage 3)

- Deep Cellars (floors 5–8) threat ×1.3 (91/156/221/312), floor 4 ×1.15, Chapel ×1.07. Flaws now wait half of `TRAITS.quirkGapDays` between quirks (a hero's slots fill in about 13 h, was 4). Building gold from level 3 up ×3 on top of the earlier ×4. The Cellar King pacing test window is game day 5–18.
- sim:progress (6 seeds, 21 days), Idle / Regular / Keen: buildings maxed d7.6 / d6.8 / d5.5; level 12 d8.8 / d8.2 / d7.0; tier 5 worn d7.8 / d7.2 / d5.2; Abbess down d10.1 / d10.5 / d7.5; full tier 5 d11.6 / d9.9 / d6.2.
- Note: stock rows have no item icons at all (text only), so wax and saint-glass are not special.

### 2026-12-10 — buildings and environment design language (claude)
- `docs/ART-STYLE.md` has a new section, Buildings and environment: the palette (wood, stone, iron, flame-lit dusk, with hex values), rickety construction with the mock's numbers (lean, bow, per-floor offsets, ridge sag, props, sagging bridges, sagging and bulging stone), voxel density by depth (front row 38 per unit, back rows 18–24 and 12–16 with haze, the distant cathedral at 3), lighting, city layering, gates, cobbles and the dungeon. The eye text now allows the bead eye (A) for any character where it fits.
- References: `docs/art/env-street.png`, `env-dungeon.png`, `env-gate.png`; the mock is `docs/art/town-sculpt.ts` (reference only).
- Not wired into `src/render` yet. Next: port `house()`, `timber()` and the cobbles into a cached runtime kit, then rebuild the street plots and the dungeon corridor with them.

### 2026-12-10 21:50 — architecture guide v2 (claude)
- docs/ART-STYLE.md "Buildings and environment" rewritten from George's 19:40-20:05 notes and five voxel references: rugged unevenness from age, damage and accretion instead of a uniform lean; trees and vines only out of stonework (no grass); water and quay; bigger, wider buildings; urban-fantasy accents (golem stone and rune light, brass steam, visitors' architecture) layered in by building upgrades; foreground at character density (64 to 80 per unit); depth-blurred far layers; what a phone can't do.
- Studies: docs/art/arch-*.png from docs/art/arch-studies.ts. v2 (21:09-22:30, George asked for more detail and okayed baking): res 80, clutter kit per building, baked sky occlusion + one bounce + shadowed lamp and moon light in vertex colours (~8 s bake, ~4.4M triangles before greedy merging). Awaiting George's reaction before the street layout uses it.

### 2026-12-10 (sculpted heroes and villagers behind a flag)

Branch `agent/claude-sculpted-heroes`, for review (not merged).

- `?figures=sculpt` (or `RENDER.figures = 'sculpt'`, default `'rig'`) builds heroes, hirelings and villagers from the six sculpted species in `src/render/species/` (`kit.ts` shared roles, tier paint and class accents; `shield.ts` the shared buckler) through `src/render/sculpted.ts`. `makeFigure` keeps the same `Figure` contract, so the street, gallery and dungeon panel need no change. The body is handed to motion.ts as a `RigFigure` with the game's joint names; the species weapon sits on `wristR`, the buckler on `wristL`, and `heldLines` tells `bladeLine` where the blade is for the swing smear.
- Sizes (`RENDER.sculpt.height`): goblin 1.0, human 1.25, burrowkin 0.9, mirefolk 1.15, corvi 1.4, stonebound 1.8. Feet are put back on y = 0 after every pose from each species' sole points.
- Kit tiers are interim: each species keeps its signature weapon, and tier shows only as paint on the weapon, buckler and armour roles (scrap rust/brown, iron grey, cellar-steel blue with brass, crown steel with gold, drowned sea-green with pearl). Helm tier is not shown. The old `.vox` kit is not mounted in sculpt mode; `setGlow` does nothing yet (no glowing tier 5 kit). Per-tier sculpted kit is the next step.
- Polish from George's review, in both `src/render/species/` and `mock/`: corvi base feather lighter, sheen only on a thin band of some feather edges, no per-voxel crest speckle; stonebound moss only as small patches near top edges. Renders: `art-mockups/species/corvi-lineup-v2.png`, `stonebound-lineup-v2.png`.
- Dungeon panel spaces heroes by width (`DUNGEON_LOOK.party.footprint`; rig spacing unchanged). Street: the fifth and sixth heroes at home no longer stand inside the first and second; sculpted figures use `RENDER.hero.homeSpreadSculpt`. `PLAYTEST_QUERY=figures=sculpt npm run playtest` runs the playtest with the flag (passes, as does the default run).
- Cost (node, one desktop core, first build of body + weapon; repaints share geometry): goblin 25k triangles / 0.17 s, human 29k / 0.09 s, burrowkin 49k / 0.41 s, corvi 50k / 0.48 s, mirefolk 44k / 0.18 s, stonebound 174k / 1.44 s. The old rig is 22–25k triangles and about 0.04 s. Villagers include all six species, so the first sculpt-mode street load voxelises everything (about 2.8 s on desktop, likely 3–5x that on a phone, on the main thread).
- Open (proposal, not done): stonebound is too heavy for phones at `RENDER.sculpt.res` 100. Options: a per-species res (stonebound at 70 would be roughly half the triangles), build the villagers a few frames apart or in a worker, and cache voxelised parts. Burrowkin can still be hidden behind a stonebound in the home cluster.
- Shots: `art-mockups/sculpted-ingame/`.

### 2026-12-10 20:40 — sculpted figures on by default (claude)
- George approved the six-species lineup and rigging (19:54). `RENDER.figures` is now `'sculpt'`; `?figures=rig` brings back the old rig for one load.
- `RENDER.sculpt.resBy` sets a per-species res; stonebound builds at 72 (89k triangles / 0.79 s, was 174k / 1.44 s). `withRes()` in sculpt.ts scopes it.
- Townsfolk join one per frame (`stepTownsfolk` builds them), so their bodies no longer stall the first street frame.
- Dungeon panel: a hero's swing lunge is capped (`slack`) so it no longer steps inside the hero ahead.
- Still open: home cluster can hide a burrowkin behind a stonebound (layout work moves idle heroes to stations), per-tier sculpted kit, `setGlow`, main bundle >500 kB warning.

## 2026-12-10 — Dungeon monsters: sculpted chapel set
- Acolyte, candle wisp, pew crab, bell mimic and the Drowned Abbess rebuilt in `creatures.ts` (slit eyes glowing in hoods, bead eyes on crab stalks, no human faces). Scales set in `MONSTERS`.
- Next: smuggler, eel, lamp wisp, crate mimic, Cellar King, Gate warden; then keyframed attack/hit.
### 2026-12-10 (balance: stage 4)

- Cellars floors 5–8 threat 105/180/255/380 (King now falls on day 2.8 for idle, 2.7 regular, 2.5 keen; Abbess and tier 5 times barely moved: idle d10.6 / full set d11.1, regular d9.2 / d9.7, keen d7.5 / d6.8). Pacing test King window game day 5–24.

## 2026-12-10 — Dungeon monsters: all 13 sculpted
- Smuggler, sump eel, lamp wisp, crate mimic, Cellar King and Gate warden now built in `creatures.ts`. The old `.vox` monster models and `build_monsters.py` are unused by the panel but left in place for now.
- Next: keyframed attack/hit clips per monster, then panel environment fidelity.

## 2026-12-10 22:10 — baked street buildings (agent/claude-street-arch, not merged)
- New offline pipeline `scripts/arch/` (kit, building, pipeline, build): SDF building at res 80, baked sky occlusion + cavity + warm bounce into an atlas (RGB), the building's own lamps into atlas alpha, greedy-merged quads. `npm run arch:build` writes `public/models/arch/<id>-<level>.bin.gz`.
- `src/render/arch.ts` loads them (gzip sniffed, works with or without Content-Encoding) into a toon material: sun/moon/hemisphere stay live, baked lamp light scales with night. `?arch=0` falls back to the old models.
- Tavern levels 1-3 done (98-138k tris, ~1-1.2 MB each). Tavern plot widened to 28 blocks so it isn't scaled down. Next: shrine (ruin) and alchemist (stack), wider stair and quay.
- 22:35: forge, guild hall (gable end to the street, porch, round window, bell turret) and market (arcade, stalls, hoist loft) baked at levels 1-3; sculpted gnarled trees (`tree` 1-3, res 64 since foliage barely merges) replace the block trees at the gates and the quay once loaded. Plots widened to fit (guild 29, market 28, forge 25). Still at old fidelity: gate, mill, barge, yard props.

## 2026-12-10 — Dungeon panel: sculpted fight plane
- New `src/render/dungeon/sculptEnv.ts`: uneven rounded flagstones (per-stone height, some sunk), brick back wall with deep dark arched doorways (res 32), sculpted pillars, barrels and crate (res 64-72), all via the shared `sculpt()` so lighting and cavity shading match the characters. Floor, wall and pillars replaced the old box stamps in `corridor.ts`; torches, beams, decor and chapel windows are still stamps.
- Cost: geometry is built once per theme and cached; the first open of a theme builds a few hundred thousand voxels (about a second in headless). Watch this on a real phone.
- Next: chapel/apse props (pews, stained glass, great bell) at the same density; keyframed attack/hit clips.

## 2026-12-10 — Dungeon panel: clutter, chapel props, baked occlusion
- `sculptEnv.ts` gains rubble, bones, leaning planks, hanging chains, vines, a broken pew and the cracked great bell, placed per theme (`props`). Wall, floor and pillars have baked occlusion (darker at the foot, under beams, and by the back wall).
- Chapel stained glass is a finer pane grid with an arched head; the old coarse pew and bell stamps are gone.

## 2026-12-10 — Dungeon monsters: keyframed strike and hit
- `strikeEnvelope` in `src/render/dungeon/monsters.ts`: wind-up and squash to 0.38, snap to contact at 0.5 (matches the foe's hit on the front hero), recoil with a small overshoot. Every gait uses it (arm slams, claws, lid snaps, lunges). Hit reaction is longer (0.22 s): knock back, tip and squash, then spring back. Unit tests added.
### 2026-12-10 (balance check, stage 5)

- `npm run sim:traits -- 120 8`: no quirk outside its band. Highest are scavenger +9.2% gold (veteran trio), packrat +7.4%, doorfirst +2.9% gold and +2.4% floors, jumpy +2.1% floors; lampkeeper is the weakest at −2.4% floors. No numbers changed.
- Keen players (hourly) land the Abbess on day 7.5 and a full tier 5 set on day 6.8, inside the 1–1.5 week target at the low end. No change. `docs/HANDOFF.md` gameplay state refreshed.

## 2026-12-11 — Monster rule and review sheet
- `docs/ART-STYLE.md` Monsters section rewritten with George's "more monstrous" rule. Added a `?monsters` line-up (`src/render/dungeon/gallery.ts`). Review sheet and a mild first push for rat, slime, acolyte, eel and king are in `/mnt/project-files/dungeon-panel/monsters-v2/`. Waiting on George before remodelling.
## 2026-12-10 — World sheet proposal (claude)
- Added `docs/WORLD.md`: Kesh as a fading port built over Old Kesh (hub of the ancient Ways), why it is fading (the river moved, the rail went round), the six species' place in it, four regions plus wild places with architecture notes, a progress-to-revival table, seasonal events and future zones. Proposal only; awaiting George. No code changed.
- 2026-12-11 01:20 (claude): street-arch finished for review: mill + wheel, cellar gate (towers, barbican over the stair, golem guardians), yard props, finer uneven street floor. Tests 113, lint, build, playtest pass; viewports pass on duo-outer, small-bar, fold8u-inner (the full 12-screen run times out in the sandbox with the heavier street). HANDOFF updated.

## 2026-12-11 — Monster silhouette direction
- George: the teeth pass just added teeth, and everything is too round. Monsters section of ART-STYLE.md rewritten around silhouette and shape language. Silhouette mocks (rat, acolyte, eel, Abbess) on branch `agent/claude-monster-silhouettes`; waiting for his nod before remodelling.

## 2026-12-11 — Monster direction v2
- George: silhouette mocks were too spiky in odd places and leaned on teeth; wants the corvi/stonebound recipe (rounded, one signature shape, few strong features). ART-STYLE.md Monsters rewritten; revised mocks on branch `agent/claude-monster-silhouettes`; waiting for his nod.
- 2026-12-11 (UI thread): pixel type everywhere, `.app.tiny` short-screen layout, tappable trait chips with effects, new `duo-outer-safari` viewport.
- 2026-12-11 (street-flow thread): blur flashes fixed (fixed DoF focal distance, lamp light fades), walkers sidestep each other (avoid.ts), parties walk the stair single file, feet follow sett height. Details in HANDOFF.

## 2026-12-11 — All monsters remodelled
- (claude) Remaining nine monsters (slime, candlewisp, pewcrab, bellmimic, mimic, wisp, smuggler, king, warden) rebuilt in `creatures4.ts` at hero detail with rigs; eel hook removed, Abbess calmed. Old builders and mock path deleted. tsc, eslint, 113 tests, build and playtest pass.

## 2026-12-11 — Monster warm-up and boss-scale panel
- (claude) `warmCreatures` (creatures.ts) builds every sculpted monster in idle slots from panel open, earliest floor first. Cold build in a software-GL headless browser: 1.1 s (wisp) to 8.9 s (Abbess), king 4.6 s, acolyte 6.5 s; cached builds 0 ms. Real-phone numbers not measured.
- Boss beats (toughness >= 3: king, warden, Abbess) grow the dungeon view to 1.55:1 (max 38vh; 1.8:1 and 31vh on short/tiny screens) so the camera pulls back; other fights keep 2.4:1. CSS in `src/ui/dungeon.css`.
## 2026-12-11 — Street finish (claude)
- George's 02:58 asks on `agent/claude-street-finish`: left gate moved out with light shafts through it (road out of the city, for later out-of-city quests); 30 travellers in one gate and out the other; background city rebuilt as baked blocks in the new design language (near rows res 32, far row 18, wall 14, skyline 12); clutter pass (`scripts/arch/dress.ts`) on every building at levels 2-3, shrine and alchemist now have levels 2-3. Local software-GL fps 2.5 -> 2.1 with the baked background.
- 2026-12-11 (street-flow thread): walker avoidance reworked for big bodies and the traveller crowd (per-species radii, solver, lineGap 0.85).

## 2026-12-11 — Gate square, kerb, cellar barbican, quay (claude)
- George's 07:52-08:01 notes: gate, then an events square (fountain, stage, notice board, benches, bunting), then the guild; the red line down the road was the yard kerb strip (now broken stones); cellar barbican made much bigger with an earlier fade to dark so stonebound and corvi no longer clip it; the barge quay baked at street detail.

## 2026-12-11 — Town walls, kerb, playtest flake (claude)
- Town walls at both street ends rebuilt in the new style (baked). Kerb strip removed. Playtest "Night" click timeouts on CI traced to ~0.5 fps software rendering of the heavier street: action timeout raised to 60 s; Playtest now runs on push to main and on PRs (not twice per agent push).

## 2026-12-11 — Phone frame rate and legacy cleanup (claude)
- Street was 2.2M triangles per frame, half of it the shadow pass over the far city. Shadow redraw every 3rd frame, far city out of the shadow pass, MSAA off, render-scale governor, street paced against the dungeon panel (30 fps, alternating ticks), dungeon pixel ratio cap 1.5. Software-GL headless: 63 to 130 frames in 25 s, 2.19M to 0.99M triangles. Real-phone numbers still needed.
- Removed the old building models (`public/models/buildings`, `build_town.py`, procedural box buildings, `?arch=0` box houses and city fallbacks). Neutral block placeholder while baked models load. Tests 119, lint, build and playtest pass.

## 2026-12-12 — Kesh camera preview (agent/codex-kesh-camera)

- Based on f2766ab. Opt in with `?r=hd2d`. Ten angled stops, 18% wider framing, timed 400 ms glide, directional blur and reduced motion. Existing geometry, actors, simulation and saves retained.
- Added glide tests and a third 390×844 playtest pass. Phone review pending. Character work paused for George to decide variants, progression and evolution.
- 1af5e23 introduced the camera. Follow-up keeps the camera inside the walls and fits the actual street canvas continuously, including the unfolded sidebar. Playtest captures narrow, short, unfolded and landscape sizes in one session.
- ef55371 added viewport fit. Adaptive UI follow-up shares device presets between the viewport audit and live resize tests. Check the individual hd2d shots in the Playtest artifact. No model detection or character changes.

## 2026-12-12 — HD-2D environment preview
- Based on 8b98a68. Added pixel-scaled rendering, seven textured buildings with upgrades, street and dungeon surfaces, canal glints, a parallax port and two sample sprite visitors. Render textures under public/kesh are original generated WebP assets for this branch.
- The showcase uses a fresh session without save writes. Playtest captures a tour and checks save isolation. Physical-device review and character decisions pending.
- 9b126d8 introduced the art pass. The follow-up adds navy and brass trim plus a standalone HTML tour to the playtest artifact and checks its first render offline.
- a7be60f packaged the preview. Follow-up fixed the offline file URL test and replaced the two baked town walls with textured arches and battlements. Tour now visits the square and western gate too.
- One river-led composition at the canal. Widened the water locally, retained the bridge and new landing across the basin, and interpolated camera depth on approach. No new routes yet.
- 1b9925a passed all 124 tests, lint, build, street tour, phone sizes and offline test. Guild and canal screenshot review prompted cooler shadows, brighter fill, a near row of roof tiles, legible goal lettering and a water pattern shared across the basin.

## 12 December 2026 · HD-2D release

The root URL uses Kesh with ten camera stops. Retired the renderer switch, sprite street, free-pan camera and superseded architecture assets. The showcase uses `?showcase` and skips save writes. The regular game retains the existing save format. The full character rebuild awaits George’s decisions.

## 12 December 2026 · Winding street

Building on 1d30a84, staggered the facades, raised the guild above the square and sloped the road down through two crossings. Matched the camera, walkers, depth focus and lights to the terrain. Replaced legacy voxel actors and portraits with the two approved placeholder sprites and removed voxel asset downloads. Keep character designs and equipment layers pending George’s input.

- 35f8446 added the terrain and sprite changes. c7bb32d passed 123 tests and the ten-stop playtest. Review of the phone shots prompted a closer look at the new timber bridge from Market and Shrine, matching moving water and fewer duplicate travellers.

## 12 December 2026 · Lantern quarter

After 478dd78, deepened the bends and changed camera angles between districts, built open shop interiors, added a second row of homes, festival lights and closer roof framing. Maintained the two approved temporary silhouettes.

Phone tour review on e9cb09d caught end walls obscuring the fountain and cellar. Adjusted those two angles in 501fde4 and checked the west arch, square and cellar again. All 125 tests and the ten-stop browser playtest passed. Physical foldable performance remains unmeasured.

## 12 December 2026 · Stone stairs (draft PR #23)

66f232c separated the shrine and vault, extended paving through the gate arches and cut three stair flights. 28240f8 switched the glide fixtures to the actual stops. ad6e855 framed the belfry and dressed the cellar approach. All 126 tests and the responsive browser tour passed. Phone screenshots reviewed. Await George’s visual approval before merging or updating the design language.

## 12 December 2026 · Painted Kesh preview

PR #23 continues on the same branch. baed4da added six original pixel-art sheets, animated shop lights, smoke and an independent wheel. 2272572 replaced the last baked quay and changed the offline test to check the actual street sheets. 760b81b opened the west lane. Browser playtest, offline showcase, lint, build and 126 tests passed. Reviewed all ten phone stops. Physical phone performance is unverified. Await approval before merging or changing the design language.


## 12 December 2026 · Grounded facades

fcbc8e8 locked the painted walls to their plot axes and set each threshold from the atlas. 2d76fb2 tuned the forge, tavern, shrine and canal angles. Reviewed the phone tour and checked all 127 tests, including contact with the landing during upgrades. Keep PR #23 unmerged pending visual approval.


## 12 December 2026 · One camera angle and lantern light

9cfef0d locked street tracking at 28 degrees down and zero yaw, with warm shopfront spill. e2bf087 refined stair masonry and lanterns. b02a481 aligned the west gate shafts and added a camera sweep test through all stops. All 128 tests, lint, build and browser playtest passed. Reviewed the mobile tour at dusk. Physical devices and visual sign-off are still pending. PR #23 stays in draft.

## 12 December 2026 · Gate approaches, chapel and mill

7b34953 aligned the chapel and dungeon, added the east stop and curved the two approaches through angled portals. e3480f1 and f95ebed added the wheel drum, extended paving and checked actual traffic both ways. bda1350 cleared the view past the quay and adjusted the vault threshold. All 130 tests, lint, build and mobile browser playtest passed. Reviewed the two gate crossings, shrine, mill and cellar. Physical phone testing and visual approval pending.

## 12 December 2026 · Chapel lane

cccfd93 reduced the spacing across the three stair flights and brought the chapel and dungeon views together. 47f6e54 limited the extra roof and garden to the chapel and checked tread clearance. Reviewed the phone views and midpoint of the swipe. All 131 tests, lint, build and browser tour passed. Draft PR #23 still awaits visual approval.

## 12 December 2026 · Working yards, pixel scale and clipping

989ef96 added residents, outdoor tables, workshop effects, lighting and rear scenery. ef47e15 and 3a32d48 aligned art density, softened the wheel and added the two spillways. Reviewed all 11 stops in portrait and wide layouts and sampled swipes. 17ba2d1 and dc11b5a cleared the doubled stair lantern, reframed the guild roof and moved the mill to reveal the water behind it. Lint, build, 133 tests and Chromium playtest passed. Removed temporary capture logging. Physical device checks and visual approval remain pending on draft PR #23.

## 12 December 2026 · Guild Street live test iteration

0c3aa1e seated the wheel in the channel. 37e1cd5 added the three atlases and established a dungeon baseline. 39d076f added all six species, the Canvas 2D panel, weapon school selection, plaza and lamp work. 71f3605 brought the gallery and bridge lighting across. 3a9ae54 shifted the mill lens and tightened enemy spacing. Reviewed all 14 floors in Chromium with all 13 monsters and three attack effects. Lint, build, 134 tests and browser tour passed. With the dock open the old software renderer drew two frames in 4.95 s. Three sprite runs drew 49, 56 and 32 in roughly 4.5 s each. The normal tour now checks for the sprite pages and backdrops. Physical phone profiling, evolutions and skill trees remain open.

## 12 December 2026 · Stonebound and workshops

d654767 slowed Stonebound, separated hammer and stirring positions from the painted tools, and adjusted reach. Checked phone views of both yards and the mobile browser tour. Lint, build and 136 tests passed. Physical phone feedback and merge approval pending.

## 12 December 2026 · Weapon pairings

53a73bb added five tiers of paired equipment, weapon-driven attacks, focus colours and offhand checks. b7738d5 kept expanded recipes open and added a phone forge check. 138 tests, lint, build and mobile browser tour passed. Awaiting play feedback on balancing and visual approval before merge.

## 13 December 2026 · Guild trades and the west road

PR #23 builds on the previous gear preview. 3dc6bd4 passed 143 tests, lint, build, the mobile Chromium tour and the offline check. Reviewed the guild, canal, forge, alchemist, training, work and road frames. edd1b79 adjusted late drops, market prices, retraining and Kingsward. Removed temporary screenshot logging and retired the two workshop cutouts. Existing shared atlas pages remain in use.

Ran 48 seeds at five levels. Level six with Crown kit cleared three roads and level nine with Amber kit cleared four. An eight-hour simulation yielded 32 standard jobs or 38 with the trade affinity. Real phone performance and long-term economy still need player feedback. Pudding's portrait follows George's two ginger wizard references.

### Final browser review

0e93a07 passed all 143 tests, lint, TypeScript, production build, phone tour and offline check. [Contact sheet and screenshots](https://github.com/gszlin-creator/guild-street/actions/runs/49097522250/artifacts/16669122399). The browser suite now opens an empty guild room, stations a hero and opens the first hare entry. A separate save round trip with a dungeon party, an elf on the road and a dwarf in the forge reproduced the uninterrupted inventory, gold and discoveries. All 210 equipment recipes were checked for duplicates and all 36 species and class combinations were exercised. The final documentation pass aligned the Chapel, tab names, base durations and construction prices with the simulation.

## 13 December 2026 · Painted cast and design audit

Starting from f348fd9, c0f2342 replaced the three procedural traveller rows, ten road creatures and Pudding with two painted WebP pages. Kept the original thirteen dungeon enemies after reviewing foes.webp. World sprites share the scenery detail setting. [Playtest](https://github.com/gszlin-creator/guild-street/actions/runs/49100177172/artifacts/16670148897) passed 143 tests, lint, build and the Chromium phone tour. Recorded the architecture references and production process, reviewed the balance formulas, corrected the market nudge, tutorial protection and automatic departures. No gameplay retuning. Check physical device readability and late-game reward pacing in play.

## 13 December 2026 · Phone clarity and controls

Based on 8fb5b41. Raised shared detail density and the adaptive resolution floor, reduced foreground haze and improved depth precision. Added Pudding poses, resting traveller poses, the Settings gear and persistent interface scale. Removed sideways plot scrolling. Extended the browser tour to check the scale controls, atlas and horizontal containment. Physical iPhone verification remains open.

## 13 December 2026 · Sprite standard and Pudding

Merged 58555f1 as 7a48ea7 after the [phone tour](https://github.com/gszlin-creator/guild-street/actions/runs/49102274700/artifacts/16671412833). Restored the independent actor density from f348fd9, retaining 28 for scenery. Enlarged Pudding and added density, size and arrow-clearance checks. Hardware Safari review remains open.

PR #26 merged 1e0409d as 744a626. All 144 tests, lint, build and the [phone tour](https://github.com/gszlin-creator/guild-street/actions/runs/49104498266/artifacts/16672226708) passed. The animation check exercised all twelve Pudding frames and reduced motion. Check real phone clarity and the larger familiar with the live dungeon open.

## 13 December 2026 · Shared expedition dock and painted environments

On top of d731c44, adapted flare purchases and frame pacing in 3a9d60e. Added three optional outfits per species in 561441a. Combat now follows the engaged monster and staggered party ranks in 42b7465. The West Gate quest tab, four painted roads, eight workrooms and panel clearance changes are in 5601bac. See the [panel standard and in-game captures](DESIGN.md#panel-environment-standard) and [30-day simulation results](BALANCE.md#13-december-2026--progression-check). Keep the adaptive renderer in place of PR #18's global low-resolution default.

All 153 tests, lint, type checking, production build, Chromium phone tour and offline showcase passed. Checked all 10 field creatures, 13 dungeon enemies, clothing and an active dungeon alongside a road quest. The 320px header wrap and reduced-motion combat were checked separately. Hardware Safari clarity and sustained phone performance remain open. No balance retuning or remote deployment.

The last CSS adjustment in 3855044 hides the idle strike. Rebuilt and sampled its wind-up, hit, recovery and cancelled states in Chromium.

## 13 December 2026 · Expansion playtest

Retested e9ff5c9 locally. All 153 tests, lint, type check, build, mobile Chromium tour and offline showcase passed. On Kingsward, a level-eight Stonebound Rogue with seed 104 from makeHero after createGame(104), mixed 5/4/3/3 kit and no training displayed 85.2 with both bow and frost. Actual scores were 82.88 and 93.67 against 84. Consider a matchup preview and a ferry contract before expanding the Way Hall. These are proposals. Physical Safari remains open.

## 13 December 2026 · Quay and combat

- a0d4108 shares encounter calculations, records return reports and adds four connected requests with v1 defaults. d8eea72 shows forecasts, contributions, differentiated effects, four paintings of three new locations and cumulative street changes. 4825641 documents the rules and proposes the Gardens before the Way Hall and a Ranger trial for specialisation.
- All 159 tests, lint, TypeScript and production build passed. Chromium tour, shared dock and offline showcase passed. The tour started before final hint, Pedia, contrast and mooring refinements. Additional local checks covered the 320px board, Quay panels and 390×844 canal, delivery and report. See playtest/contact-sheet.png and playtest/quay-panels.png locally.
- Pending review of both proposals and real-device testing. No deployment. Vite still warns about the main chunk size.

## 13 December 2026 · Class switching and formation

- 06623dc adds separate class progression, dawn settlement, ordered roles and the fourth charter. 8e6e293 adds class previews, role editing, attack sequencing and numbered dock tabs. 004c9d9 updates the design, lore and overnight balance comparison. 237b597 keeps the dispatch heading stable and scopes the phone test to the chosen request.
- All 167 tests, lint, production build, mobile Chromium tour and offline showcase passed. Verified the class switch, dispatch order, saved roles, and five simultaneous dock tabs on disposable saves. Local screenshots are in playtest/class-book.png, sequence.png, four-parties.png, charter320.png and contact-sheet.png. Vite still reports the main chunk size warning.
- Local commits only. Physical-device checks and player feedback on the extra slot remain open. Dual classes, personal contracts and the Poison Gardens are future work.

## 13 December 2026 · Gardens and appearances

- 0bff1cb rebuilds the three appearances for each species. 5d4d4b3 adds six floors, pollen, saves, boss memories and matched simulations. 31d4b00 paints the stages and foes and adds the mobile choices. acf4fd0 fits the destination labels at 320px and fixes captions. e26b0a6 records rules, examples and balance.
- 172 tests passed, lint and production build passed. Vite warns about the main bundle size. The full Chromium tour and offline showcase passed. That run started before the final phone and journal refinements. Separate checks covered Garden saves, 320 and 390px controls, reduced motion, boss combat, all 144 traveller frames and 288 simulated expeditions. See playtest/contact-sheet.png, variants.png, gardens.png, pollen.png, rue.png and garden-board320.png.
- Local only. Physical phone checks and organic campaign pacing remain open.

## 13 December 2026 · Campaign playtests and street repairs

- a20dcb3 removes foreground haze, joins parapet sections, fills spillway paving and dresses vacant lots. ded2d86 adds fresh campaign simulations and shares town management with the existing progress script.
- All 48 campaigns cleared Rue. See [results](BALANCE.md#fresh-campaigns-through-poison-gardens). All 174 tests, lint, production build, Chromium phone tour and offline showcase passed. The main bundle size warning remains.
- Local only. Physical phone checks, human feedback on promotion and fourth-party use, and pacing experiments remain open.

## 13 December 2026 · Class and party balance, street focus

- 55e0553 restores selective depth of field. 9256fae retunes the Chapel, Gardens, class book and charter. 3d2dc96 simplifies the campaign bot, checks repeat forecasts in attack order and expands overnight simulations. 5fd59fb updates design and renderer notes and records the results.
- 192 fresh campaigns across four passes plus 16 validation campaigns, 48 simulated nights and 288 Garden expeditions. See [balance results](BALANCE.md#chapel-and-gardens-tuning). All 179 tests, lint, strict type checks, production build, mobile Chromium tour and offline showcase passed. The Vite chunk size warning remains.
- Checked the class preview and ordering at 390px, then four teams plus a road request with a 16-person roster at 320px. A test fixture injected during play was overwritten on reload. Loading the prepared save before startup verified all five tabs. Check physical phone performance, human choices and late gold spending next. Local only.

## 14 December 2026 · Deployment and party planning

- Published c3993c1. Verified the main and gh-pages refs and matching JS checksum on d893a96. Public HTTPS check blocked by the network proxy.
- Local 7576f4d adds optional tutoring and party suggestions. 308f0fa updates Heroes and Parties. 72808f5 adds the full-roster browser check and tutoring results. New work awaits deployment.
- All 183 tests passed, plus lint, production build, the phone tour, offline showcase and separate board test on 390px and 320px. Main bundle warning remains. Review physical phone usability and gold spending with players.

## 14 December 2026 · Art and text audit

- Reviewed 282cab4 across 22 painted masters, 36 rendered panels and 117 Chromium layout combinations. Local illustrated report in ignored playtest/design-review.html. No build or deployment changes.
- Open work includes small-screen scaling, legible text and figures, forecast labels, Gardens silhouette contrast and real-device checks. See HANDOFF.md.

## 14 December 2026 · Art, text and Pudding

- 8e68836 brings painted masonry to the mill crossing, closes Market plank seams and adjusts contrast in the Gardens and harbour.
- 5889e43 pairs Atkinson Hyperlegible Next with pixel headings, reflows small screens, labels forecasts and gives Pudding a resting pose and panel-aware advice.
- All 183 tests, lint, build, production phone tour, offline showcase and full-roster browser checks passed. Chromium layout sweep covered 117 combinations. Local captures are in playtest/. The bundle size warning, physical device review and deployment remain open.

## 14 December 2026 · Gameplay menus

- 623cd4e routes goals to the relevant facility, party action or dungeon.
- a8d5dd5 connects hero preparation, Delves, West Gate, Returns, Stock and urgent requests. The first dispatch stays focused until the first return.
- 187 tests, lint and production build passed. Phone tour and offline check passed. Fresh and full-roster browser checks covered dispatch, resupply and draft retention. The fresh scenario also verified the revised flare buttons and response. Physical phone review, the existing bundle size warning and deployment remain open.

## 14 December 2026 · Guild desk

- 3daea37 connects Street to outstanding rewards, ready heroes, available party slots, supplies, reports, travel and the Ledger. No rules or save changes.
- 187 tests, lint, production build, phone tour and offline check passed. Fresh and 16-hero browser scenarios passed, with a separate check for resting and full capacity. See playtest/guild-desk.png and playtest/contact-sheet.png.
- Physical phone review, existing bundle size warning and release remain open.

## 14 December 2026 · Reset save

- 0e9e4f6 adds export and confirmed reset in Settings. Replaces the guild without clearing display preferences. The showcase omits both actions.
- 187 tests, lint, build and isolated Chromium reset flow passed. See playtest/reset-save.png. Release targets GitHub Pages from main. Real phone checks and the existing bundle warning remain open.

## 14 December 2026 · Fresh save through Poison Gardens

- Reviewed f6519aa, published by GitHub Pages as 1090157. One new browser guild continued through the simulator with Quay and tutoring. King 31.5 h, Chapel 71.1 h, Abbess 114.3 h, Gardens 135.0 h, Rue 149.7 h. Phone checkpoint replays were separate from the timed path.
- Reproduced Hire a hero at 16/16 and shrine guidance during Gardens. Another crew overwrote the detailed victory after 414 seconds from the clear checkpoint. A separate eight-hour replay from Gardens returned 58 crews. The one-hour no-response replay at Gardens entry produced 26 calls, 22 for support.
- Eight matched linked starts with three hinges and six slime reserved for building opened the Alchemist seven times by Rue versus once under the normal simulation policy. This is a bot comparison. The usual bot sells slime above four.
- 96 of 96 comparison runs cleared Rue. Eight seeds starting at 5180, stride 131. Eight visits per day over 14 days with default, linked, branch, switch, quay, tutor and two experimental policies (Fill and reserves). Three visits over 16 days with linked, branch, quay and tutor. Across the four shared policies, median Chapel duration was 63.4 h at eight visits and 73 h at three. Phone captures and raw rows are in the local playtest/campaign directory. No game changes. Physical phone testing and proposed improvements remain open.

## 14 December 2026 · Street projection, guild orders and the sluice map

538d2df keeps recent crew reports and unread first wins, supports construction reserves, daily support budgets and class changes after rest, and adds the optional Sluice Keeper’s Contract from F12. Version 1 saves migrate with automatic spending off. c357eb8 integrates the desk, Returns, Stock, West Gate, class book and morning report. Nunito carries labels and figures, Bitter carries narrative and Pixelify remains on headings. 81887a9 extends the board test and corrects singular counts.

6bdf795 gives the eleven stops one orthographic scale and a straight lane. Maintain the same projection at the river. The wheel sits at an angle so the spokes show. The gate, cellar path and stairs use the full plot centre and the near lights use streetLamp. The regression tests check the projected centre, upright facades, walking route and camera movement.

The linked and tutor campaigns on seed 5180 at eight visits per day matched the prior first kills at 148 and 170.08 hours. In one unattended hour on the four-crew Gardens checkpoint, daily scout caps of 0, 24, 48 and 96 gold left 26, 22, 18 and 10 manual calls. This sample covers one save without a dawn crossing. Check longer-term treasury impact before changing defaults. Leave the Way Hall for a later chapter.

All 191 tests, lint, the production build, the phone tour with offline showcase and scripts/playtest-board.mjs passed. The layout probe found no horizontal panel overflow across 135 combinations. Local review files are playtest/guild-update.html and playtest/contact-sheet.png. Physical devices remain unchecked. Vite still flags the main bundle size. Committed locally on work, unpublished.
