# Painted Kesh | Character art

The visual references are [Goblin and Corvi](../public/kesh/pair.webp). Use the goblin to judge the warmth of skin, leather and fabric. Use the Corvi to judge whether feathers, a dark coat and a dark silhouette stay distinct. Check both at gameplay size before judging the enlarged master. [Architecture](ARCHITECTURE.md) covers the town. The earlier voxel instructions are historical and can be found in Git history.

## Panel artwork

Apply the [panel environment standard](DESIGN.md#panel-environment-standard) to new scenes. Use [depths](../public/kesh/depths.webp) as the lighting and detail reference. [Roads](../public/kesh/roads.webp) has four full-width strips in quest order. [Workshops](../public/kesh/workshops.webp) has two columns and four rows in guild/tavern, alchemist/forge, market/shrine and East/West Gate pairs. Use the in-game crop from `src/ui/scenes.ts` for approval. Keep the source image unlabelled and leave the lane clear.

## How a sprite gets made

1. Pick a reference frame, facing direction, world height and ground contact. Sketch a silhouette that still identifies the species when filled solid. Give it a characteristic posture and one recognisable feature. Keep the goblin's hunch and long nose, the Corvi's beak and folded wings, the drake's snout and tail. Preserve the size gap between small folk and Stonebound.
2. Paint a transparent master alongside the reference. Use warm light from above left, a warm middle value, deep plum or umber contact shadows and selective bright edges. Separate overlapping materials with value. Reserve the sharpest highlights for eyes, brass and worn edges. Keep a small eye glint and a readable expression. Avoid uniform black tracing, flat geometric bodies and evenly distributed noise.
3. Give cloth weight with a fold and hem, leather a worn edge and buckle, scales or feathers overlapping groups. Pick one strong accent such as the goblin's scarf. Keep equipment clear of the face. For animals, let ears, wings, carapace or antlers carry the silhouette. A monster deserves the same modelling of light as a hero.
4. For walkers, paint four right-facing steps in one row, alternating extended and passing poses. Lock the ground, pack, head volume and costume through the cycle. Inspect motion in both directions. Pack transparent, isolated cells as WebP under `public/kesh`. Record the crop, visible fraction, foot and aspect ratio. Reuse the same art for cards, combat, work and exploration. Drawing tools may vary. All production characters go through this painted master, atlas and in-game review process.
5. Check a new row beside both references at noon and dusk, then on its actual panel. Inspect the smallest view first, then enlarged frames for a stray edge, a clipped tip, shifting feet or a neighbour's pixels. Check idle, walk, reversal, attacks, hit and reduced motion where applicable. Compare a representative addition before extending a batch. A passing build alone cannot establish art quality.

## Character and monster density

Use `RENDER.kesh.characterPixels` at **28 cells per world unit** for all traveller and monster sheets. This restores the original pair and dungeon standard. Keep this value independent of `environmentPixels` for scenery. Preserve species heights and comparable detail across locations. Round each displayed world dimension times density to the nearest integer, at least one. The source sheet can be larger. Transparent margins do not count towards creature height. A walker of height H and visible fraction I needs a full frame H/I units tall. Quantise locally before mirroring and atlas lookup. Camera distance and adaptive framebuffer quality can change the screen footprint.

| Visible height target | World units | Approximate visible cells |
| --- | ---: | ---: |
| Burrowkin | 0.90 | 25 |
| Goblin / Dwarf | 1.00 / 1.02 | 28 / 29 |
| Mirefolk / Human | 1.15 / 1.25 | 32 / 35 |
| Drake / Corvi / Elf | 1.32 / 1.40 / 1.43 | 37 / 39 / 40 |
| Stonebound | 1.80 | 50 |

Dungeon actors share a fit factor when space is tight. Workrooms and roads use 160 × 64 scene cells. UI portraits are close-ups. Pudding's 144 × 148 portrait (up to 90 CSS pixels wide on the street and 96 on the welcome card) is a UI crop, with no implied height on the street. Keep his broad charcoal hat, ginger belly, cream ruff, bell, short paws, crooked staff and unimpressed eyes. Keep speech clear of controls and allow clicks through it.

## Asset register

| Sheet | Layout and use |
| --- | --- |
| [pair](../public/kesh/pair.webp) | Goblin and Corvi, four columns |
| [folk](../public/kesh/folk.webp) | Human, Burrowkin, Mirefolk, Stonebound |
| [kin](../public/kesh/kin.webp) | Elf, Dwarf, Drake |
| [foes](../public/kesh/foes.webp) | Thirteen dungeon enemies, then three effects. Preserve the individual crop bounds in dungeon/stage.ts. |
| [blooms](../public/kesh/blooms.webp) | Six garden foes, ordered by first appearance in the field guide. |
| [gardens](../public/kesh/gardens.webp) | Three full-width strips for the glasshouse, cistern and orchard. |
| [wild](../public/kesh/wild.webp) | Hare, rook, slug, wasp / boar, ram, wolf, moth / grub, stag and two unused cells. Use kesh/kin.ts for the uneven edges. |
| [pudding](../public/kesh/pudding.webp) | Four frames per row. Rest, blink and yawn / wave / staff spell. Measure the paw baseline for each row. Reduced motion holds the resting frame. |

The dungeon sheet already has the painted material range. Watch the rat and king at small scale, the two mimics' silhouettes and the wisps against lit scenery. Keep the crown, bell and lantern readable without relying on colour.

## Garden stages and traveller materials

Use the [garden panels](art/gardens.webp) as the wet-glass example of the panel standard. Broken ribs and arches echo the Chapel. Keep a continuous strip of flagstone under the actors and reflections below it. Push flower clusters to the edges. Blue roof light, green water and flowering plum distinguish the three pairs of floors. Use warm light at human height to give scale. Match enemy shadows and pixel density to the travellers. Check the moth in flight and the full crown of Rue against the HP labels.

[Compare all nine rows](art/wardrobe.webp) at walking size. Choose a primary material and a smaller accent already in the drawing. Preserve the outline through every stride. Let moss follow the stone, dye follow the folds of a hood and blue light catch the tips of dark feathers. Leave defining details like the pack, eyes and boot soles readable at street scale.
