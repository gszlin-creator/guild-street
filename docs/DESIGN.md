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

**Keep delving (standing orders).** A party sent with Keep delving goes back down on its own once everyone is home, fed, and rested (and at half health or better), whenever there is room on the board. This runs offline too, so a long absence is several runs, not one. The switch is on each party card; a party waiting at home shows as a card with a Stop button. Losing a hero cancels the order. Logic in `src/sim/orders.ts`.

Bold runs can kill heroes while you are away. A shielded run, including the tutorial extraction, refuses death and lasting injury for a few floors.

## Flares

Three kinds: supply (food, potion, or gear), extraction, and support. A flare has a bark, a reason, a floor, and a timer (50 seconds). Supply can name a stockroom item.

You can send what they asked for, pay a runner (12 gold) or a rescue (36 gold), or let them cope. Coping keeps less loot. An unanswered supply flare raises the party's cope penalty. Couriers take 8 seconds if they are fast and 70 if they are slow, longer in bad weather.

The result card uses the same words as the ledger.

## The larder and the market

The tavern cooks barley meals on a timer and earns a small daily income (4 gold at level 1). Meals and bitter tonics can be bought. The food cap starts at 6.

The market sells what the Cellars bring home. Prices can be nudged once a day, up or down, by a small fraction. Nudging spends a coin. Summer pays a little more. A lit forge pays a little more. The market face is pleased or put-off for the rest of the day.

## Gear

Four slots: weapon, armour, helm, and off-hand. Each has five tiers, defined in `src/data/items.ts` and tuned in `GEAR` in `src/data/balance.ts`.

| Tier | Name | Weapon | Armour | Helm | Off-hand |
| --- | --- | --- | --- | --- | --- |
| 1 | Scrap | Chipped knife | Padded jerkin | Boiled cap | Pot-lid buckler |
| 2 | Iron | Iron knife | Patched leathers | Kettle helm | Iron buckler |
| 3 | Cellar-steel | Stout blade | Cellar mail | Visored helm | Kite shield |
| 4 | Crown | Crown-bit blade | Crown-plate | Crested helm | Crown shield |
| 5 | Drowned | Tidecutter | Tide-scale mail | Drowned crown-helm | Tide-ward |

The forge makes every tier. Tiers 1 and 2 need forge level 1, tier 3 level 2, tiers 4 and 5 level 3. Tier 4 needs gloomsteel (floors 6 to 8). Tier 5 needs drowned pearls (floors 7 and 8) and the crown in the hall.

Kit also drops: each cleared floor has a small chance (more on deeper floors, 35% on the boss) of one piece at that floor's tier, sometimes one better from floor 6 down. Kit can be sold, broken down at the forge for half its recipe, or reforged: three of one piece melt into one piece of the next tier, with the same forge and crown gates as crafting it. The send form shows the party's power and the deepest floor it should clear steadily.

Kit adds strike, guard and heart (heart counts as half a point of guard). It also adds reach, so a well-kitted party can go deeper. All four slots at the same tier is a set, worth 8% more power. Classes favour a slot: strikers get 30% more strike from weapons, wardens 50% more guard from shields, and scouts extra reach from helm and armour; Kit out serves those heroes first. Heroes coming home take better kit from the stockroom on their own; the hero card has a switch for that and a Kit out button.

On the 3D street, gear is separate `.vox` files snapped to sockets `handR`, `handL`, and `head`. On the 2.5D street the same socket names attach simple pixel gear.

## Buildings and plots

The street order is guild, tavern, alchemist, forge, market, shrine, cellar gate. A new game starts with the guild, tavern, market, and gate at level 1. The forge, alchemist, and shrine start empty.

The alchemist is locked until the crown is in the hall and the market has been raised. The shrine is locked until three living heroes are in the book and one has reached level 4. Upgrades take 45 seconds and can ask for ore, mushrooms, slime, or hinges.

Level 1 is cheap; from level 2 up the gold cost is the main sink for delving income (about 2.4k gold to max the street), so building takes a few days rather than one. Floor-count loot mastery tops out at +25%.

Two synergies exist. Guild beside tavern shortens rest. Forge beside market pays a little more.

**Planned:** painted art for the alchemist, shrine, and the empty-plot states. Today the 2.5D street has paintings for the guild, inn, forge, market, and cellar gate. An empty plot with no painting gets a for-sale stake.

## Goals

Three cards sit on the street.

- **Today:** send a party, light the forge, answer a flare, or earn 18 gold. It rests once those are done.
- **Season:** hire a hero, raise a building, or clear 6 cellar floors. Seasons reset the counters.
- **Cellars:** reach floor 3, defeat the Cellar King, bring the crown to the hall. After that the next-step chain asks for a crafted piece, a third hero, a raised market, the shrine, the alchemist, then floor 7.

The guild itself levels from xp (thresholds 24, 60, 120, cap 4). Guild level 2 plus three supply runs unlocks Swift Errand (runners are faster). Guild level 3 plus two extractions unlocks Rope and Lantern (rescues cost less).

## Bounty board

Once the first party is home, the guild card shows three notices on staggered clocks: a quick job (half an hour, real time), one for today (until dawn), and one for the season. Each asks for floors cleared, gold earned, parties home, flares answered, or kit forged, counted from when it was posted. A quick job pays gold. Today's pays gold and one piece of kit; the season's pays more gold and two pieces a tier higher. Kit tier follows the deepest floor reached. Targets are sized from measured rates (about 10 floors and 6 runs an hour per party on Keep delving) in `BOUNTY` in `src/data/balance.ts`. Logic in `src/sim/bounties.ts`.

## Clock and presentation

The top bar shows the day (day index plus one), the clock, and gold. The tabs are Street, Heroes, Parties, Stock, and Ledger. The phone layout is a full-bleed street with a floating navy card. Wide windows put the card in a column.

Debug (`?dev=1`, seven taps on the clock, or backtick) can speed time, skip to night or noon, end the day, set weather, force a flare, add gold, fill the larder, place the crown, dress the goblin, and simulate hours away. While a flare is open, speed is capped at ×3.

## Art direction

Chunky voxels, rendered in real time, flat-shaded with a toon ramp. Lighting is the point: a moody night street lit by warm lamps and windows (the reference is Shadows of Doubt), finished with HD-2D tilt-shift, bloom and haze (the reference is Octopath Traveler). Detail turns on shadows and tilt-shift; Simple is for weaker phones.

Heroes are chibi: the head is over half the figure. Squat, ugly, charming goblins, not elf-like. Gear is visible on the body through the sockets above, and each building level can be its own `.vox` file, so upgrades and equipment both show.

The UI is navy and gold, in a clean sans-serif (Avenir Next, Segoe UI, Helvetica Neue). Never a serif.

The painted 2.5D street (`?r=2d`) was the previous direction. Whether to retire it is an open decision, recorded in [STATUS.md](STATUS.md).

## Platforms

Phone-first web, live at [https://gszlin-creator.github.io/guild-street/](https://gszlin-creator.github.io/guild-street/). Vite `base` is `/guild-street/`.

**Planned:** Steam, and the mobile stores, from the same static build (a Capacitor or Electron wrapper). Not started.
