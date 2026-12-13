# Guild Street | Balance reference

Use [Design](DESIGN.md) for the player loop. These are current rules, with unmodified values unless stated. A change to the simulation should include the corresponding table, test and player-facing description. The calculations below describe the implementation. They do not certify long-term pacing.

## What a decision buys

The guild starts with 12 gold. A first forge costs 32 gold and two ore, leaving a 20 gold gap before earnings. A hire normally costs 36 gold, or 31 in spring. At the first return a free hero can progress through the Cellars, take one road request or fill a post. A hero committed to a standing order cannot start a shift or request. One road journey can run alongside up to four dungeon parties after the Salt Road charter.

| Plot | Build | To level 2 | To level 3 |
| --- | --- | --- | --- |
| Guild | Open | 540 | 1,200 + 3 ore |
| Tavern | Open | 432 | 960 + 2 mushrooms |
| Alchemist | 90 + 6 slime | 1,680 | 2,400 |
| Forge | 32 + 2 ore | 1,008 + 4 ore | 1,680 + 4 ore + 2 hinges |
| Market | Open | 576 | 1,320 |
| Shrine | 80 + 3 hinges | 1,680 | Capped |
| Gate | Open | 380 + 3 hinges | 1,050 + 6 hinges + 4 amber |

All construction costs **15,108 gold**, 13 ore, 2 mushrooms, 6 slime, 14 hinges and 4 amber. Each step takes 45 seconds. The gate's two posts pause together. The shrine needs three active heroes including one at level four. The alchemist needs the crown installed and market level two. [Prices](../src/data/buildings.ts) · [Gates and formulas](../src/sim/derive.ts)

## Income, recovery and labour

- Passive tavern cooking takes 90 / level seconds, divided again by 1.35 in autumn. Pantry limits are 6, 10 and 14. Base gold per day is 4 × (0.65 + 0.4 × level), with night, weather, winter and legacy multipliers. The cook's shifts are separate.
- Base rest takes 200 / (0.7 + 0.3 × tavern level) seconds. Shared hearth multiplies by 0.85, legacy by at least 0.70 and hunger by 1.65. A fed hero at the initial tavern rests 170 seconds without legacy.
- Sale price multiplies base by 1 + 0.06 per market upgrade, 1.10 in summer, 1.08 with trade heat and the legacy factor. Round before the daily nudge. A free attempt has 55% chance of +15%, otherwise −10%, with a one-coin minimum movement where possible. Buyable supplies resell for at most their purchase price minus one. Autumn meals cost 75% before rounding.
- When out of food or tonics, a supply flare can buy a meal or tonic at the current market price and dispatch it immediately. Only the runner adds a delivery fee. Gear still requires spare stock.
- A shift takes 900 seconds divided by **1 + 0.18 per upgrade + 0.20 for aptitude + 0.15 for Apprentice**. At level one over eight uninterrupted hours this gives 32 batches, or 38 with aptitude alone. Time grants 0.5 XP/minute. Batches, successful manual specials and eligible completed transactions grant 2 XP each. Only automatic batches advance the third-batch bonus.
- Rank thresholds are 0, 8, 32, 72, 128 and 200 XP. Apprentice is free at rank two. After Apprentice, a hinge at rank three unlocks the extra unit every third batch. One amber at rank four unlocks a manual two-unit action with a 30-minute cooldown. Progress belongs to each worker/post pair. [Work](../src/sim/work.ts)

## Combat calculations

1. Add kit and trait adjustments. Kit vitality grants half its value in guard. Base power is 1.15 × strike + 0.8 × guard + 1.3 × level. Multiply by morale (0.84 + 0.0026 × morale score), archetype (0.92 + 0.08 × loot factor), set and training. Minimum power is one.
2. Training adds 4% for class aptitude, 7% for the four special combinations from level three, 5% for a trained matching stance and 3% for the species root. The bonuses add within this factor. Full matching tier adds a separate 8%. The warrior stance requires a shield.
3. For each foe start at 100%, add one weakness bonus (12% or trained 18%), active (8% on its turn) and elemental bonus, then subtract fatigue if applicable. A heavy fire-weak target hit with fire, ordinary weakness and no active gives 100 + 12 + 2 − 4 = 110%. A second matching school cannot double the weakness. [Training](../src/sim/training.ts)
4. Delves average encounter multipliers across all foe occurrences on that floor. Apply individual and friendship effects, group effects, flat support and archetype modifiers. No food multiplies power by 0.84. Reach is mean level + mean kit reach + 0.9 × (mean morale / 100 − 0.65). Each unit short adds 35% of threat, including fractional gaps.
5. Threat also scales with night (×1.20), winter (×1.08), weather and traits. Margin is adjusted power × a random factor in [0.90, 1.12) divided by threat. A party that stays clears at 0.78 or above, with bruising below 1. Retreat tolerance, protection and flares affect outcomes. The send preview omits several live modifiers. [Resolution](../src/sim/advance.ts)

| Destination | Floors | Base threats in order | Base duration |
| --- | --- | --- | --- |
| Cellars | 1–4 | 13, 20, 26, 37 | 300 s |
| King | 5 | 105 | 400 s |
| Understreet | 6–8 | 180, 255, 380 | 360 s |
| Chapel | 9–13 | 268, 305, 342, 385, 428 | 360 s |
| Abbess | 14 | 503 | 400 s |
| Poison Gardens | 15–19 | 432, 474, 510, 530, 565 | 360 s |
| Mother of Rue | 20 | 610 | 400 s |

The first King victory sends the party home and opens the Chapel as a separate route. The threat drop from 8 to 9 compares two destinations. A route to the first King takes 27 min 25 s including both walks at neutral speed, before delays. A cleared floor gives 4 + depth XP before traits. The failed-floor award is max(2, ceil(0.4 × base)). Hero levels consume XP at dawn. Guild thresholds are cumulative.

## Roads and drops

Road score is the arithmetic mean of hero power × encounter multiplier over stages, with no dungeon margin roll. Equal to target succeeds. Win grants two goods, 12% chance of equipment and 15 seconds of rest. Failure costs ceil(max HP / 4), retains at least 1 HP and requires 45 seconds of rest. Honey consumes its meal regardless of outcome.

| Road | Stages | Target | Seconds | Gold | XP | Amber | Goods | Kit tier if rolled |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- | --- |
| Clover | Hare, rook, slug | 12 | 180 | 4 | 3 | 1 | Mushroom | 1 |
| Honey | Wasp, boar | 20 | 240 | 9 | 6 | 1 | Tonic | 2 |
| Sheepfold | Ram, wolf | 34 | 320 | 13 | 9 | 1 | Leather | 3 |
| Kingsward | Grub, moth, stag | 84 | 440 | 25 | 12 | 2 | Hinge | 4, then 6–9 after Abbess |

Dungeon equipment chance is 3% + 0.6 percentage points per depth, or 25% on a boss, capped at 95% after modifiers. From floor 6 a 15% roll improves base tier by one within the normal Cellars/Chapel caps of 4/5. On floors 11–14 a separate 28% roll **on a successful drop** replaces the tier with 6–9 respectively. Unique remains a craft. After five crafts, ore recipes cost one less to a minimum of one. Loot mastery adds 5% per 40 cleared floors up to 25% at 200. [Gear](../src/sim/gear.ts) · [Roads](../src/sim/west.ts) · [Tuning](../src/data/balance.ts)

## Balance review

The earlier 48-seed sweep recorded three accessible roads with level-six Crown kit and four with level-nine Amber kit. Treat these as examples. Check weak matchups and mixed equipment too. At guaranteed success and immediate manual re-entry, Clover gives about 18.5 amber per hour versus 15.8 for Kingsward including rest. Check whether this early amber advantage is desirable before increasing late costs. Kingsward pays more gold and higher-tier gear. Track time to first forge, second party, King and first Unique across active and eight-hour offline sessions. Long-run pacing remains open.

## 13 December 2026 · Progression check

Ran `npm run sim:progress -- 8 30` on the existing balance with eight seeds per schedule. Times use the simulator’s day labels, where day 1 begins at first launch.

| Daily visits | Cellar King median | Chapel entry median | Drowned Abbess median |
| --- | --- | --- | --- |
| 3 | 2.6 | 8.6 | 10.6 |
| 8 | 2.5 | 6.5 | 8.5 |
| Hourly from 7 to 23 | 2.5 | 4.8 | 7.5 |

All 24 saves defeated the Abbess. The standard player bot skips West Gate requests and sells unreserved amber. It cannot establish the time to finish construction because the last Gate upgrade requires four wild amber. No baseline save maxed every building.

A separate 14-day comparison with one seed per schedule reserved four amber and attempted Clover Downs with a spare rested hero of at least 14 power. The three-visit and hourly saves maxed all buildings. The eight-visit save ended at Gate level two. This small comparison confirms the upgrade is reachable. It does not establish typical completion times. No rewards or costs changed in response to the runs.

## Reopened Quay · 13 December 2026

[Jobs and gates](DESIGN.md#the-reopened-quay). The 55-power repair is a bridge from Sheepfold to Kingsward. The initial projection cleared 236 of 288 level-six, untrained, tier-three heroes using eight seeds per species and class. Fishing is deliberately easier so a lost parcel can be replaced. Each win pays one amber. The 12% equipment roll uses tier 3 for repair and fishing and tier 4 for delivery and escort. XP is three times that tier. The ore premium applies once after rounding and does not stack. Cellar ore cannot be bought.

The dungeon forecast and floor resolution share the same power and threat calculations. Dispatch assumes current weather, time and supplies. The actual roll multiplies power by 0.90 up to 1.12. Changes to supplies and conditions can move the result. West Gate requests use the stage mean without a random power roll. The reference Kingsward case is in src/sim/quay.test.ts.


## Classes and formations · 13 December 2026

See [class book](DESIGN.md#class-book) for the twelve class records and [attack order](DESIGN.md#slots-and-attack-order) for the sequence. Tuning lives in PATHS in src/data/balance.ts.

- Each advanced class starts with the parent’s normal level 6 stats and a fresh point budget. Class specialities add 0.06 alongside other encounter modifiers, once per matching foe. This can apply without matching equipment. A new class draws no materials from the previous class and earns no XP while inactive.
- Multiply each qualifying member’s contribution by 1.04 before shared effects. All four qualifying raises their combined contribution by 4%. Apply this once, including when a party repeats. Re-evaluate positions among survivors. The extra charter never raises party size.
- Before tuning further, compare first clears of the Chapel, time to rebuild a new class, and gold earned per overnight session at hall level 3. Four smaller parties share twelve heroes, meals and tonics. Monitor starvation when four standing orders resume together.

### Overnight charter check

Run `npx vite-node scripts/sim-charter.ts` for seeds 100–107. Each save starts with the same twelve level-eight adventurers in tier-five gear for both configurations. The level-three hall and tavern have the charter, 14 meals and automatic kit changes disabled. Each team repeats the Chapel for eight simulated hours with default roles and the same roster order.

| Arrangement | Mean returns | Mean gold gained | Mean meals left | Mean floors cleared per hero |
| --- | ---: | ---: | ---: | ---: |
| Three parties of four | 54.75 | 1,594 | 14.0 | 53.0 |
| Four parties of three | 88.13 | 1,905 | 13.9 | 47.6 |

The split teams earned about 20% more gold and each adventurer cleared about 10% fewer floors. Grouping also changes which roles line up. These are eight simulated rosters with a well-stocked tavern. Check lower supply levels before generalising to all guilds.

## Poison Gardens

Reach stops scaling at the Abbess’s depth of 14. Beyond that, rising base threat, longer stretches without food and changing enemy weaknesses set the difficulty. Otherwise a level 12 crew would pay an additional 210% of base threat at 20 compared to the same kit at 14. Regular Garden gear drops start at tier 6 and rise by one every two floors. The separate 28% roll on a successful equipment drop gives tier 9 throughout the Gardens.

Run `npx vite-node scripts/sim-gardens.ts` for 288 unattended expeditions. Each row uses seeds 101–124 for a Warrior, Ranger, Mage and Rogue with the same tier of ordinary gear, two meals and one tonic. Linked order is Guard, Strike, Aid, Strike. The branch crew uses Ferryman, Reed Scout, Glasswright and Lockkeeper. Counts are cumulative clears out of 24. A crew that turned back at the cistern still counts for the nursery.

| Level / tier | Formation | 15 | 16 | 17 | 18 | 19 | 20 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 9 / 5 | All three configurations | 0 | 0 | 0 | 0 | 0 | 0 |
| 10 / 7 | All Guard | 13 | 0 | 0 | 0 | 0 | 0 |
| 10 / 7 | Linked | 14 | 1 | 0 | 0 | 0 | 0 |
| 10 / 7 | Linked branches | 15 | 2 | 0 | 0 | 0 | 0 |
| 11 / 8 | All Guard | 24 | 24 | 18 | 8 | 7 | 0 |
| 11 / 8 | Linked | 24 | 24 | 19 | 12 | 11 | 0 |
| 11 / 8 | Linked branches | 24 | 24 | 19 | 12 | 11 | 1 |
| 12 / 9 | All Guard | 24 | 24 | 23 | 20 | 20 | 9 |
| 12 / 9 | Linked | 24 | 24 | 24 | 21 | 21 | 14 |
| 12 / 9 | Linked branches | 24 | 24 | 24 | 22 | 22 | 15 |

Ordering helped this crew most at the cistern and boss. Branches offer a smaller advantage that depends on the mix of foes. This sample holds species and gear constant and does not measure the campaign time required to acquire that kit.

## Fresh campaigns through Poison Gardens

13 December 2026 · [48 campaign records](campaign.csv). All cleared Rue. Reproduce the two schedules with these commands.

```sh
npm run --silent sim:campaign -- 6 12 8
npm run --silent sim:campaign -- 4 16 3 default,linked,branch
```

Each row starts a fresh town at 18:00 with one Ranger. The bot spends 20 minutes on the opening and five minutes per later visit. It uses ordinary town purchases, saves amber for training, sends the highest level heroes first, repeats expeditions, waits for steady forecasts to enter new regions and ignores flares. Offline gains are capped at eight hours. Milestones are elapsed hours sampled up to an hour apart. Seeds start at 4000 and increase by 131. Matching starts helps compare decisions, though different actions change later random draws. Small samples describe this bot's play style.

| Visits/day | Strategy | Runs | King | Chapel | Abbess | Gardens | Rue |
|---|---|---:|---:|---:|---:|---:|---:|
| 8 | Default roles | 6 | 33 | 63.6 | 158 | 167.1 | 178.5 |
| 8 | Linked roles | 6 | 33 | 64.1 | 150.5 | 162.1 | 168.5 |
| 8 | Early branches | 6 | 33 | 67.1 | 151 | 163.1 | 169.1 |
| 8 | Mage detour | 6 | 33 | 76.1 | 162.5 | 182.1 | 193 |
| 8 | Quay, three crews | 6 | 33 | 74.6 | 147.5 | 190.6 | 198.5 |
| 8 | Quay, four crews | 6 | 33 | 74.6 | 147.5 | 188.1 | 208.1 |
| 3 | Default roles | 4 | 59 | 106.5 | 189.1 | 224.6 | 241.5 |
| 3 | Linked roles | 4 | 59 | 112.6 | 197 | 230.1 | 233 |
| 3 | Early branches | 4 | 59 | 115.1 | 207 | 235.1 | 247.1 |

Table cells are milestone medians. The comparisons below use differences within individual runs or matched starts before taking the median.

- Across the first three strategies, median completion took 7.1 days at eight visits and 9.9 days at three. Chapel entry to Abbess took 83 and 84 hours respectively. The wait to enter the Gardens took 7 and 24.6 hours. Garden entry to victory took 8.5 and 9.5 hours. In 18 of 30 campaigns the party reached floor 20 within two hours of entering.
- Guard → Strike → Aid → Strike beat default roles on six of ten starts. Promoting eligible heroes as soon as they came home delayed victory against the same formation on base classes in nine of ten comparisons. Median delays were 16.5 and 20.5 hours. Check the cost of interrupting repeats and buying new skills separately before adjusting branch stats.
- The starter trained Mage to level four and returned to Ranger in a median 16.5 hours. The script checks restored Ranger progress. Median finish delay against early branching was five hours.
- Both Quay groups did the optional jobs. All six four-crew runs fielded four simultaneous parties, typically around hour 159. Splitting twelve heroes into target sizes 4/3/3/2 delayed the clear on four of six starts against three parties of four, by a median 6.5 hours across all six pairs. Test the value of the extra slot for parallel errands separately.

Next experiment: shorten the Chapel middle and move some progression into floors 15–19. Measure the time players spend learning pollen before changing Rue. No balance values changed in this pass.
