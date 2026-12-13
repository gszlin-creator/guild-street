# Art style: character design language

## Painted Kesh · 13 December 2026

Use 20 detail pixels per world unit for scenery and 28 for travellers. Anchor buildings, feet, tools and shadows to the same ground plane. Keep a warm pool of light around each occupied window. Preserve cool canal reflections between the lamps. Check the guild square, both yards and canal at phone size before changing depth or bloom.

Rooms and grasslands use 160 × 64 scenes. Keep a clear centre for a worker and two distinct silhouettes for combat. Show upgrades through additional fittings, and time of day through the sky and distant hills. Use crisp, integer pixel edges on the canvas.

Pudding is a 48 × 48 ginger cat with a wide belly, short paws, a cream ruff, narrowed eyes, bell, hazel staff and broad charcoal hat. Let him peek from the edge. Keep text clear of controls, allow clicks through his speech and respect reduced motion.

## Earlier character and voxel references

George approved this as the default on 2026-12-10. The first part applies to **heroes, villagers and monsters**.
Buildings and environment have their own section at the end ([Buildings and environment](#buildings-and-environment)).

Reference: `docs/art/goblin-reference.png` (the squat goblin, idle and lunge, with the old rig on the
left for contrast) and `docs/art/goblin-face.png`. The mock that made them is `docs/art/goblin-sculpt.ts`.
The shared kit to build with is `src/render/sculpt.ts`, and its numbers are in `RENDER.sculpt`.

## In one line

Voxels sculpted organically, like MrMustache's voxel characters. Rounded, tapered shapes and real
faces replace stacked boxes. Add JRPG charm (big glinting eyes, readable expressions, warm colour)
and Monogon-style dynamism in the poses.

## Fantasy first

George wants a strong fantasy feel. **Don't anthropomorphise other races or monsters too much.**
- Only humans get a fully human build and face. Every other species keeps a body plan that reads as its own
  creature: a hunch, digitigrade legs, odd limb counts or lengths, tails, wings, carapaces, mossy stone,
  amphibian skin. Its anatomy should not be a person in a costume.
- Faces stay expressive (eyes and brows), but they sit on non-human heads: snouts, beaks, wide frog mouths, stone
  slabs with glowing slits. Don't give a monster a human nose, mouth and ears.
- Monsters are creatures first. Slimes are blobs, skeletons are bone, golems are rock, rats are rats. Give
  them charm through silhouette and eyes, not human expressions or clothes. Gear on monsters should be
  scavenged or grown (bone, chitin, rust), not tailored.
- Proportions differ by species, not just scale: long-armed and hunched, stubby and round, tall and gangly.

## Shapes

- Build every part as a signed-distance shape, not a box.
  - `rbox` (soft-cornered box) is the base: flat planes with bevelled edges.
  - Blend parts with `smin` (cheeks into skull, belly into chest).
  - Use `capsule` for tapering limbs, noses, ears, horns and tails.
  - Use `ellipsoid` for bulbs and blobs.
- Limbs taper from root to tip (`limb()`): rounded-square cross-section, thicker at the shoulder and hip.
- Avoid pure spheres for big masses. Voxelised spheres terrace and read as noise, while bevelled boxes read clean.
- Resolution is `RENDER.sculpt.res` = 100 voxels per local unit, about 2.5 times the old rig. Faces need it:
  at 72 the eyes break up.
- No black outlines (`RENDER.sculpt.outline = false`). The silhouette comes from rim light and value contrast.
- Shading is baked in: `voxelise` darkens voxels in creases (cavity term) and adds a 3% colour grain.
  Keep colours flat and let the cavity term and the shared toon ramp do the shading. Don't paint noise.

## Proportions

- Heads are moderate, about 1/4 of height for small folk, and never big-head chibi. George turned that down.
- Goblins and other small species are **squat**: short legs, wide pot-bellied trunk, thick limbs,
  slightly oversized hands and feet.
- Goblin reference numbers (local units, before the 1.22 root scale):
  - pelvis at 0.283; thigh 0.10, shin 0.095; upper arm 0.11, forearm 0.10.
  - Shoulder joints at ±0.122; trunk half-width about 0.11.
  - Head skull `rbox` half-size [0.098, 0.09, 0.088].
- Species read at very different sizes (`BUILD` in `src/render/rig.ts`): burrowkin 0.72, goblin 0.8,
  mirefolk 0.94, human 1.0, corvi 1.14, stonebound 1.45. Monsters should also span a wide size range.

## Faces (the charm)

- Paint faces on the front plane (+z). Eyes are small and soft. No pure black-and-white, and no big
  anime eyes. George chose these on 2026-12-10 (`docs/art/eye-styles.png`):
  - **Almond (B)** for humans and the friendlier races: a soft cream almond tilted up at the outer corner,
    an amber or coloured iris, a dark-brown pupil, one warm glint and a lid crease above. About 6 by 4 voxels.
  - **Slit (C)** for goblins and monsters: a heavy upper lid over a glowing iris with a slit pupil and a
    small glint.
  - **Bead (A)** may be used for any character where it fits, not only tiny creatures: a small dark-brown
    eye with one warm glint. It suits small or simple critters (rats, slimes), shy or plain townsfolk, and
    anyone whose charm should come from the brows and silhouette rather than the eye. George, 2026-12-10:
    "can also use A when you think it's appropriate".
  - Kit functions: `eyeAlmond`, `eyeSlit` and `eyeBead` in `src/render/sculpt.ts`.
- Brows are thick and angled to give expression (cheeky, angry, worried). They do most of the acting.
- A grin or mouth line curves at the corners. Small tusks or teeth poke up from the lower lip where the species fits.
- Add blush spots on the cheeks for living creatures.
- Give each species one big signature feature. For goblins it's the large pointed nose with a bulb tip
  and big swept ears with pink insides. Exaggerate it rather than add detail elsewhere.
- Undead and constructs use the slit or a plain glow (stone slits, ember sockets).

## Colour

- Use warm, saturated mid-tones with one strong accent per character (the goblin's red scarf). Clothes are
  ochre, leather and moss, not near-black.
- Skin and hide need three values at most: base, a low tone (under the jaw and tips) and blush.
- Metals are clean steel or brass with a darker fuller or edge line.

## Gear and accessories

- Fit gear slim to the body (laced vest, satchel and strap, wraps on forearms and shins). Oversized,
  boxy helms and shoulder pieces are out.
- One or two accessories carry personality (scarf, earring, satchel). They can be Trailers for motion.

## Motion

- Use Monogon-style poses: wide stances, full arm extension and a body twist into each strike.
  Idles have attitude (weight on one leg, a hand on the hip, a cocked head).
- Keyframe clips in `src/render/motion.ts` (anticipation, hit-stop, overshoot). The dungeon panel's strike
  window (t 0..1 over ~0.5 s) still applies.

## Monsters

George's standing rule (2026-12-10, refined 2026-12-11): monsters follow the character language (sculpted organic
voxels, no outlines, shared shading ramp, keyframed strike and hit clips, expressive eyes) but are clearly
monstrous. Two things were tried and rejected: extra teeth on round bodies (it just adds teeth), and
sharp, spiky, angular bodies (spiky in odd places, loses clarity). The target is the **corvi and stonebound recipe**:

- **One signature silhouette per monster**, recognisable as a cut-out at panel size: the crow is beak, crest,
  wing-arms and tail; the stonebound is a boulder mass with a moss cap. A monster is one idea: a bell, a crook-hooded
  bell of robe, a banded moray, a long-tailed rat. No two share an outline.
- **Rounded without being blocky.** Confident, chunky masses with soft chamfers (ellipsoids, thick capsules, large-radius
  `rbox`), not thin sticks, not hard planes. Distinct proportions per monster: tall, long, squat, hunched.
- **Few strong features.** Eyes plus one or two readable features (a beak, a brow, a tail, a hood, a lure). Detail
  comes from **surface pattern and plates** (feather scallops, cracks, bands, barnacle lumps, scallop hems), not
  from extra geometry.
- **Teeth, claws and spikes are rare accents**: one pair of tusks or incisors, never a row; spines only where they
  are the signature.
- Broken symmetry in one place (a bitten ear, one heavy shoulder, one long arm), not everywhere.
- **Eyes**: heavy-lidded slit eyes (`eyeSlit`) with a hard glow, or bead eyes on tiny things. No brows or blush.
- Fantasy first: creatures, not people in costume. Warm saturated mid-tones, two or three hues and one hostile accent.
  Readable on the dark dungeon background (no near-black bodies).
- A wide size range (rats tiny, bosses huge). Bosses have the strongest single shape.
- **Match the heroes' detail budget.** Same voxel resolution, a comparable palette (three or four related tones per
  material plus highlights and shadows, not flat fills), layered materials (cloth with folds and trim, fur or scale
  plates with lighter edges, bronze with bands and verdigris), faces with eyes and a heavy brow, surface wear
  (stains, scars, bare patches, barnacles), and a little worn kit (collar and trinkets, belt, beads, keys, hooks,
  regalia). Compare every new monster beside a hero with `?monsters&only=<id>&hero=goblin`.
- Strike clips lean on anticipation and a sudden snap (`strikeEnvelope`).

Review process: mock old vs new in `?monsters&v=2` (`src/render/dungeon/creatures2.ts` on branch
`agent/claude-monster-silhouettes`) and get George's nod before remodelling the rest.

## Cost

At res 100, a squat goblin is a few tens of thousands of triangles. Geometry is cached per part key, so
every instance of the same look shares it. Measure frame time with a full street before raising the density.

## Buildings and environment

Approved so far (2026-12-10): the palette ("palette and colour are perf") and flame-lit dusk. Revised after
George's 19:40 to 20:05 notes: the environment matches the characters' fidelity; the uniform lean looked
"odd and forced and symmetrical" and is replaced by ruin-style rugged unevenness; overgrowth is trees and
vines out of stonework, never grass; buildings get bigger and wider; and the city is urban fantasy, not pure
medieval.

**References.** Our studies: `docs/art/arch-studies.png` (three buildings, barge and quay at character
density with clutter and baked light, a goblin and a human for scale), `docs/art/arch-phone.png` (phone
framing), and close-ups `arch-port.png`, `arch-ruin.png`, `arch-stack.png`. The mock is `docs/art/arch-studies.ts` (`?view=street|phone|ruin`,
`&res=`). Older street, dungeon and gate studies are `env-*.png` from `town-sculpt.ts`; their lean is
superseded. George's five voxel references live in project files, not the repo (they are other artists'
work), and stand for:

1. Density of buildings, and water woven through the town (canals under houses, bridges, a mill wheel).
2. Moss and greenery: organic, fluid masses; the reference for trees.
3. Floor and lighting: uneven ground, warm windows and lamps against cool dusk.
4. Ruins: rugged unevenness (broken tops, missing blocks, mixed repairs) instead of leaning.
5. An overgrown, rickety stack: organic additions and accretion, not lean.

Those are offline path-traced renders. On a phone we keep their shapes, materials and layering, and fake the
rest (see "What a phone can and can't do").

### In one line

A dense, weathered trading port in stone, wood and iron, lit by flame at dusk, where every building is a
history of repairs and additions, ruins sprout trees and vines, water runs along the quays, and a few brass,
rune-light and foreign touches hint at a bigger world.

### Palette: wood, stone, iron, flame (plus the accents)

Keep to these families. Saturated colour is for flame, glass glow, foliage and one accent per building.

| Material | Hex | Use |
| --- | --- | --- |
| Street stone | `#857e72` `#786f64` `#8e8576` `#6e675e` `#7f776a` `#958b7a` | Ashlar and rubble walls, quays. Dark repairs `#5e5850` `#544e48` `#665f56`. |
| Golem-cut stone | `#8a7a62` `#7e6e58` `#968468` | Old megaliths at the foot of ruins and in the quay: warmer, bigger, carved. |
| Mortar / earth | `#3a342e` / `#2e2822` | Always recessed. Earth in missing setts and joints. |
| Timber | `#4a3626` `#3e2e20` `#56402c` `#342618` `#5e4630` | Frames, planks, struts, the barge. Keep it brown, not red. |
| Plaster | `#8a7458` `#7e6a50` `#947c5e` `#746248` | Infill between timbers, with patches where it fell off. |
| Clay roof | `#8a4a32` `#7a4230` `#9a5638` `#6e3c2c` `#84503a` | The western base. Some tiles mossed (`mix` toward `#4a5236`). |
| Glazed roof (visitor) | `#3e5e58` `#466a62` `#365450` | Foreign accent: curved-eave roofs from the east. |
| Iron | `#2c2a2c`, highlight `#4a4848`, rust `#5e3a26` | Straps, brackets, fire cages, bollards. |
| Brass | `#c0903a`, highlight `#e8c068` | Steam pipes, valves, finials, sign brackets: the steampunk/magitech accent. |
| Foliage | `#2e4a26` `#36562a` `#40622e` `#4c6e34` `#5a7a3a`; warm `#8a4a24` `#9a5a28` `#6e3a20` | Trees and vines. Lighter on top; a few warm leaves in each mass. |
| Bark | `#6a5a4a` `#5a4c40` `#7a6854` | Lighter than timber so trunks and roots read on stone. |
| Setts | `#6e675c` `#625c54` `#78706a` `#5a544e` `#827a6c` | Worn tops 8% lighter. Puddles `#3a4658`. |
| Water | `#1a3440`, ripples `#3e6670` | Dark and glossy; lamps reflect as broken glow streaks. |
| Glow: flame | `#fff0c8` core, `#ffc068`, embers `#ff8a3a`, lanterns `#ff7a3a` | Unlit, not tone mapped. |
| Glow: rune light | `#7ae8e0`, low `#3aa8a8` | The one cool glow. Ancient magic and magitech: golem eyes, rune grooves, rune lamps. |

### Shape language: rugged, not leaning

Unevenness comes from age, damage and accretion, each with a cause you could explain. Never from tilting a
whole building. Buildings stand plumb; their parts don't line up.

- **Settled courses, not leaning walls.** Each ashlar course has its own height (0.17 to 0.31) and its own
  slight tilt (±0.018 per unit). Blocks vary in width (0.3 to 0.66) and proudness (0 to 0.03), corners are
  chipped by a different amount each, about 3% are missing (dark hole) and 8% are darker replacements.
- **Broken tops.** Ruins step down in whole blocks: the wall top is a profile quantised to course heights,
  falling away from one side, so it reads as collapse, not as a wave.
- **Mixed construction.** One building is usually two or three eras: golem-cut megaliths at the foot, coursed
  ashlar or rubble above, a timber or plank floor on top, a later add-on above that. Each era has its own
  material and density of detail.
- **Accretion.** Upper floors are wider than the base and sit on visible struts; add-ons are offset to one side;
  dormers step back; outside stairs, bay windows and lean-to roofs bolt on. Asymmetry comes from these, so
  avoid mirrored facades.
- **Gentle timber, not wobbly timber.** Beams may bow 0.02 to 0.03 and vary in thickness along their length;
  posts are within ±0.02 of plumb. Bracing goes on some panels only.
- **Roofs.** Ridges sag a little toward one end (0.05 to 0.08), tile rows overlap with a visible step, a few
  tiles are missing or mossed, and eaves are uneven. Chimneys are off-centre.
- **Wear.** Soot at the foot of walls, rain streaks below broken tops, shutters hanging askew, patched planks.

### Overgrowth: trees and vines out of stonework

- **Only from ruins and stone.** No grass, no lawns, no fields. The ground stays urban: setts, flags, quays and
  water. Moss is allowed only as small patches on the top edges of stonework and in roof tiles.
- **Trees grow out of wall heads**, with thick gnarled trunks (three to five tapering segments, blended) and
  roots that drape down the wall face to the ground. Canopies are a few big lumpy masses blended together
  into shelves, flat-ish underneath, lighter on top, with a perforated leafy surface. One tree per ruin.
- **Vines hang in curtains** from beams, ledges and broken tops: a ragged bottom edge, strands longer than the
  mass, holes, and a few warm leaves. They also creep up stone bases from the ground. Keep vines off timber
  frames' centres so windows stay clear.
- Foliage takes the light: lighter on top, darker beneath, so masses read as volumes and not as stickers.

### Water woven through the town

- The street runs along a **quay**: a coping of long dressed blocks with a rounded lip, then a coursed wall
  down to dark water, wet and algae-stained near the waterline. Iron bollards with rope.
- Boats moor along it. **The barge** has a planked hull with sheer (ends ride high), seams, a painted strake
  in teal with brass at the ends, a rub rail, a deck, a roped tarp pile, crates and barrels, a stub mast with
  a furled sail on its yard, a tiller, and a lantern on an iron crook.
- Lamps and windows reflect as broken glow streaks on the water; ripples are thin light lines.
- Later: canals under buildings, a humped bridge, a mill wheel (George's earlier asks).

### Scale: bigger, wider buildings

A ground floor is about 1.9 tall (a 1.25 human reaches two thirds of a door), upper floors 1.5 to 1.8.
Street-front buildings are 3.3 to 4 wide and 4.5 to 6.5 tall, so each has room for a bay, a dormer, a pipe, a
sign or a tree. Fewer, bigger buildings with more going on beat many narrow ones.

### Urban fantasy: a fading port with visitors

The base stays a weathered western port so the street reads as one place today. On top of that, a small,
fixed set of accents says the world is bigger:

- **Ancient magic**: golem-cut megaliths with carved faces and rune grooves lit `#7ae8e0`.
- **Magitech and steam**: brass pipes with rings and valves running down walls into rune-lit lamps; brass
  flues and caps on roofs.
- **Visitors' architecture**: an add-on built in another region's style (first: an eastern room with
  red-brown boards, a lattice window, glazed tiles, curved eaves lifting at the corners and brass finials),
  paper lanterns, painted signs on brass brackets.

**How upgrades layer them in.** Building level 1 is plain western stone and timber, patched and partly
ruined.
Each upgrade adds at most one accent. At levels 2 and 3, repairs and brass (a pipe, a rune lamp, a new sign)
arrive. Levels 4 and 5 bring add-ons in a visitor's style, and later a whole storey. Accents stay at most
about a fifth of a facade. Regional variants (desert, eastern, cathedral city) come later, with the world sheet.

### Clutter: dense, but each piece earns its place

George likes clutter (21:10): "as much as you can without being overpowering". It is also where regional
styles will show later, so build it as a kit per style, not as one-offs.

- **Every building carries 8 to 15 small things** on its face: window boxes with trailing plants and a few
  flowers, shutters (one hanging askew), sills and lintels, a door hood, steps, potted plants, a hanging basket,
  a wall lantern, a hanging sign, herbs drying, a balcony or terrace with railing and pots, laundry, a pulley
  with a crate, a bird cage, chimes, a cat. Roofs get a second chimney, a weathervane, steam from a flue.
- **The street and quay** get sacks, barrels and crates in clusters by doors, rope coils, buckets, baskets of
  fish, an oar, a lobster pot, a handcart, a ladder into the water, mooring rings, fallen leaves under trees.
- **Keep it readable.** Clutter hugs walls, doorways and the quay edge, and leaves the walking line and the
  heroes' stations clear. Windows stay visible; at most one big item (cart, stall) per building front.
- **Style kits.** The western-port kit is the default (clay pots, iron lanterns, painted boards). A visitor's
  kit swaps the same slots: an eastern room brings paper lanterns, glazed pots, a striped awning stall, chimes.
  Later regions (desert, cathedral city) fill the same slots with their own pieces.

### Baked lighting

The references are path-traced. Live path tracing is not practical on a phone, but the buildings never move,
so their light can be computed once and stored (George approved baking at 21:12; aesthetics and believability
first, within phone limits).

- **Baked into each building's vertex colours (HDR):** sky visibility from 20 hemisphere rays per corner
  (soft occlusion in every crevice), one bounce of coloured light from what those rays hit (warm wood and clay
  bleed onto stone), the moon with a ray-traced shadow, and every lamp and window light with its own shadow ray.
  Light is computed per corner, so it interpolates smoothly across faces.
- **Live on top:** characters (toon-lit by the same lamps and moon, with moon shadows on a catcher over the
  street), glow voxels, flicker, bloom and depth blur. Flicker modulates the baked lamp term per lamp.
- **Cost:** the study street (2M faces) bakes in about 8 s on one desktop core. In the game, bake per
  building look when the look first appears (in a worker), cache it, and re-bake neighbours only when a
  building upgrades.
- **Limits:** a moving light does not bounce; heroes don't pick up bounced colour from walls (a light probe can
  fake that); fine shadow detail is limited by the bake grid (20 cells per unit).

### Voxel density by depth

- **Front row (street-front buildings, props, street floor, boats)**: 80 voxels per unit, the same as
  the characters (about 82). 64 is the floor. Below about 50 the setts and vines turn to mush next to a hero.
- **Mid row (directly behind the street)**: 24 to 32, haze 0.4.
- **Far rows**: 14 to 18, haze 0.6. **Massive distant building**: 4, haze 0.72.
- **Depth blur.** Far layers render into a quarter-size target and are blurred up behind the street (the game's
  tilt-shift does the same). Haze lerps toward `#3e4560` and the far layers are unlit, so they read as
  silhouettes with lit windows, not as flat walls.
- **Dungeon backdrops** follow the same rule: the fight plane at character density, the back wall and
  alcoves coarser and darker.

### What a phone can and can't do

The references are path-traced offline. In real time on a phone:

- **We keep**: the shapes, materials, layering, warm and cool light, emissive windows and runes, soft shadows
  from one moon light, a few flickering point lights, depth blur and bloom.
- **We bake**: sky occlusion, one bounce and shadowed lamp light (see Baked lighting)
- **We fake**, reflections (glow streaks on the
  water, not mirrors), atmospheric scattering (haze and fog colour), and foliage translucency (lighter tops).
- **We lose**: true global illumination, soft contact shadows everywhere, glossy reflections, and per-leaf
  detail at a distance.
- **Cost.** At 80 per unit with clutter the study plate is about 4.4M triangles, because every exposed voxel
  face is its own quad with its own colour (and the bake gives every corner its own light). The street camera
  never sees faces pointing down or away, so those are skipped (already a third fewer). For the game the plan is: greedy-merge faces with a colour
  texture per part (expected 5 to 10 times fewer triangles), build each building once per look and cache it,
  and voxelise off the main thread. That needs measuring on a phone before the street switches over.

### City layering and the massive building

1. The front row is the playable street and quay: three to five big buildings (house, ruin, stack), the
   gatehouse, at full density.
2. Two back rows of houses, denser and taller as they recede, step back about 4 units each, coarser and hazier.
3. One massive building far behind (a cathedral: a nave block, two towers with spires and a central spire),
   visible above everything. It is a perspective trick. It reads as enormous and far because it is coarse,
   hazed and taller than any street building.

Gaps between front-row houses show the back rows, never the sky. The walled city should feel packed.

### Gates

- The gatehouse is two towers flanking an arched passage, under a crenellated curtain wall. The towers have
  machicolation corbels, a parapet with chipped merlons, and slate pyramid roofs whose faces sag a
  little (0.05 to 0.1), with an iron finial and a red pennant. Unevenness comes from broken merlons, mixed
  repairs and settled courses, not from the towers splaying.
- Arches have a ring of lighter voussoirs (0.24 deep, keystone proud by 0.08) and a portcullis hanging half
  raised (an iron grid on a 0.15 pitch with spiked feet).
- Towers get pale quoins (0.3 courses, alternating 0.34 and 0.2 long), a plinth course and a string course,
  arrow slits (some lit), and a banner on an iron rod (cloth folds, notched hem, brass device).
- A rickety timber hoarding is cantilevered over the gate on joists and struts. It has a gappy plank parapet
  with a loophole and a lean-to shingle roof, and its boards sag between joists (0.04 to 0.08).
- Through the arch you see the lane beyond: a lit shopfront and its gable. Never show a black hole or a flat
  colour card.
- Lamps flank the arch, and crates, barrels and a notice board clutter the wall foot.

### Street floor

Setts in running rows 0.15 deep, each row its own stone width (0.16 to 0.26) and offset. Each sett is domed
with a bevel, set at its own height (±0.015), about 2.5% are missing (earth). The surface has a gentle hump
and dips (±0.035), drains toward the quay, and has puddles. Joints are dark earth. Worn tops are lighter.

### Dungeon (the Drowned Cellars)

- **Same rules underground**: wood, stone and iron, flame-lit, warped. It is darker than the street:
  background `#0c0a0e`, fog 14.4 to 20, and a dim cool hemisphere (`#5a70a8`, 0.95, flattened by the toon
  ramp) under a faint moon fill. Flame does almost all the work.
- **Walls** are coursed cellar stone, 0.29 high and 0.42 to 0.78 wide. The courses sag mid-span and the face
  bulges. Piers are leaning and bulging, with big two-per-course blocks. Damp streaks run down from the crowns,
  and moss creeps up from the floor.
- **Alcoves** are deep (1.6), under lopsided arches with pale voussoirs. Surfaces darken and cool toward
  `#14121a` by up to 62% with depth. Each alcove holds a small story and its own flame:
  - a cell behind a bent iron grate, with shackles on chains and straw;
  - a warped, iron-banded door left ajar, its gap glowing, with a lantern on a chain from the crown;
  - stores: staved barrels with iron hoops, and candles guttering on a sagging shelf.
- **Timber shoring** runs in front of the piers: leaning, bowed posts, a lintel that sags between them, knee
  braces, and wedge shims under the feet.
- **Floor**: irregular flagstones in rows 0.3 deep and 0.3 to 0.52 wide. Each one is tilted (up to ±0.06
  slope) and sunk (0 to 0.04). About 30% are cracked, and moss grows in the joints. A puddle reflects the
  brazier as a warm streak.
- **Light**: torches in iron sconces on every pier (`#ff8a3a`, power 2.2), and a brazier on an iron tripod
  that is the one shadow caster (`#ffa050`, power 3.2). Candles, the door gap and the lantern add small
  warm pools. Keep the torches' own cups from casting shadows: at that range they throw huge dark stripes.
- **Clutter**: bones, rubble, a bucket, coiled rope. Clutter gives scale, so put a little near the fight spot.
- **Frame**: at the dungeon panel's character scale (about 4.4 units tall), the goblin stays readable and lit
  from one side.
