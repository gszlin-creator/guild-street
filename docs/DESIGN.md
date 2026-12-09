# Guild Street — design

This is the source of truth for what the game is. It describes what the code does today. Anything that is not built is marked **Planned**.

The picture is in [RENDERER.md](RENDERER.md). Voxel files are in [MODELS.md](../MODELS.md).

## Pitch

An idle RPG and tycoon set in Kesh. The player keeps a goblin guild on one street. Heroes walk into the Drowned Cellars on their own. The player answers the occasional flare, sells what they bring home, feeds them, and raises the buildings. It is a hobby of George Lin. No account, no server. The save lives in the browser.

## Core loop

1. Name the inn and meet the first goblin.
2. Send a party of one to four through the cellar gate.
3. They march, delve floor by floor, and walk home. You do not steer them in the tunnels.
4. A flare may ask for food, a tonic, gear, a rescue, or support. Answer it from the stockroom, pay a runner, or let them cope.
5. Loot and gold come home. Sell at the market, cook meals, forge blades and coats.
6. Spend gold and materials to raise the street. The day, the season, and the Cellars each have a goal on the board.

The first session is gentle. Nothing permanent is lost until the forge is lit. The first extraction cannot kill or maim. After that, a party only dies while you are away if that run was marked bold.

## Time, weather, offline

One game day is two real hours (`src/data/balance.ts`). A season is twelve game days: spring, summer, autumn, winter. Dawn is 05:00, when the guild sleeps and levels are announced. A new game starts at 16:45, dusk.

Weather is clear, cloudy, rain, fog, snow, or storm. It changes courier speed, threat, and tavern income. The street's light follows the hour and the weather. The renderers do not decide the weather. The sim does.

Offline catch-up uses the same rules at normal speed, never the debug clock. Gaps under 1.5 seconds are ignored. Under three minutes, progress happens quietly. Longer absences open a recap, capped at eight hours.

## Heroes

A hero has a name, a species, an archetype, and a class (scout, striker, or warden). Species in the book today: goblin, human, burrowkin, corvi, mirefolk, stonebound. The first hero is a goblin. Recruits are rolled from the weights in `src/data/species.ts`.

Stats are strike, guard, heart, hp, grit, and morale, plus quirks and injuries. Level cap is 12. Experience to the next level is `70 + (level - 1) * 48`. A floor clear gives `4 + floor` xp, less if they retreat.

Status is home, away, dead, or retired. Home heroes rest. Dead heroes can leave a plaque. Gear is one weapon and one armour, from the stockroom.

**Planned:** more species art. On the 2.5D street every hero is still drawn as the squat goblin.

## Parties and the Cellars

A party is one to four heroes. The street starts with one party slot. They march to the gate, delve, and return. Floor time is 150 seconds, 200 on the boss floor, 180 on the understreet. The march is 20 seconds and the walk home is 25.

The dungeon is one place: the Drowned Cellars, eight floors in `src/data/dungeon.ts`.

| Floor | Name |
| --- | --- |
| 1 | The Wet Stairs |
| 2 | Slime Vaults |
| 3 | Smuggler Traps |
| 4 | The Drowned Stacks |
| 5 | The Cellar King (boss, drops the rusted crown) |
| 6 | The Understreet |
| 7 | The Broken Vault |
| 8 | The Old Gate |

Loot is ore, rat leather, slime, hinges, mushrooms, and oil, plus gold. The king drops the crown. Deeper floors are a goal after the crown is in the hall, not a second dungeon.

Bold runs can kill heroes while you are away. A shielded run, including the tutorial extraction, refuses death and lasting injury for a few floors.

## Flares

Three kinds: supply (food, potion, or gear), extraction, and support. A flare has a bark, a reason, a floor, and a timer (50 seconds). Supply can name a stockroom item.

You can send what they asked for, pay a runner (12 gold) or a rescue (36 gold), or let them cope. Coping keeps less loot. An unanswered supply flare raises the party's cope penalty. Couriers take 8 seconds if they are fast and 70 if they are slow, longer in bad weather.

The result card uses the same words as the ledger.

## The larder and the market

The tavern cooks barley meals on a timer and earns a small daily income (4 gold at level 1). Meals and bitter tonics can be bought. The food cap starts at 6.

The market sells what the Cellars bring home. Prices can be nudged once a day, up or down, by a small fraction. Nudging spends a coin. Summer pays a little more. A lit forge pays a little more. The market face is pleased or put-off for the rest of the day.

## Gear

Weapons: chipped blade, knife, blade, crownblade. Armour: leathers, mail. The forge turns ore, leather, and hinges into them. Recipes and prices are in `src/data/items.ts`.

On the 3D street, knife, shield, and helmet are separate `.vox` files snapped to sockets `handR`, `handL`, and `head`. On the 2.5D street the same socket names attach simple pixel gear. Mail shows a helmet and a shield. Leathers show a shield. A blade shows on `handR`.

## Buildings and plots

The street order is guild, tavern, alchemist, forge, market, shrine, cellar gate. A new game starts with the guild, tavern, market, and gate at level 1. The forge, alchemist, and shrine start empty.

The alchemist is locked until the crown is in the hall and the market has been raised. The shrine is locked until three living heroes are in the book and one has reached level 4. Upgrades take 45 seconds and can ask for ore, mushrooms, slime, or hinges.

Two synergies exist. Guild beside tavern shortens rest. Forge beside market pays a little more.

**Planned:** painted art for the alchemist, shrine, and the empty-plot states. Today the 2.5D street has paintings for the guild, inn, forge, market, and cellar gate. An empty plot with no painting gets a for-sale stake.

## Goals

Three cards sit on the street.

- **Today:** send a party, light the forge, answer a flare, or earn 18 gold. It rests once those are done.
- **Season:** hire a hero, raise a building, or clear 6 cellar floors. Seasons reset the counters.
- **Cellars:** reach floor 3, defeat the Cellar King, bring the crown to the hall. After that the next-step chain asks for a crafted piece, a third hero, a raised market, the shrine, the alchemist, then floor 7.

The guild itself levels from xp (thresholds 24, 60, 120, cap 4). Guild level 2 plus three supply runs unlocks Swift Errand (runners are faster). Guild level 3 plus two extractions unlocks Rope and Lantern (rescues cost less).

## Clock and presentation

The top bar shows the day (day index plus one), the clock, and gold. The tabs are Street, Heroes, Parties, Stock, and Ledger. The phone layout is a full-bleed street with a floating navy card. Wide windows put the card in a column.

Debug (`?dev=1`, seven taps on the clock, or backtick) can speed time, skip to night or noon, end the day, set weather, force a flare, add gold, fill the larder, place the crown, dress the goblin, and simulate hours away. While a flare is open, speed is capped at ×3.

## Art direction

The 2.5D street is the direction. Pixel art with HD-2D lighting: parallax planes, normal-mapped point lights, fog, embers, and a soft blur on the top and bottom edges. The street is sideways and scrollable, with room for more plots. Every building that has art should be reachable by drag or the side arrows.

Heroes are squat, ugly, charming goblins, about three heads tall. Not elf-like. Gear is visible on the body through the sockets above.

The UI is navy and gold, in a clean sans-serif (Avenir Next, Segoe UI, Helvetica Neue). Never a serif.

The 3D voxel street is still the default when the page loads. It has known ghosting and magnification bugs in the post pass. **Planned:** make `?r=2d` the default. Whether to retire the 3D renderer is an open decision, recorded in [STATUS.md](STATUS.md).

## Platforms

Phone-first web, live at [https://gszlin-creator.github.io/guild-street/](https://gszlin-creator.github.io/guild-street/). Paths are relative so the build can sit under `/guild-street/`.

**Planned:** Steam, and the mobile stores, from the same static build (a Capacitor or Electron wrapper). Not started.
