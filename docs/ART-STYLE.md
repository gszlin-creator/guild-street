# Art style: character design language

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

Use the same kit and rules. Blobs and tapered capsules at the same density, a face with glinting eyes and
brows, no outlines, the shared shading ramp, and keyframed attack and hit clips. The size range is wider
than heroes' (rats tiny, golems huge).

## Cost

At res 100, a squat goblin is a few tens of thousands of triangles. Geometry is cached per part key, so
every instance of the same look shares it. Measure frame time with a full street before raising the density.

## Buildings and environment

George approved the street on 2026-12-10 (v2: "palette and colour are perf"; v3: "more rickety and warped and
less straight", "push it harder, and up the poly count"). The language below is what the street, dungeon and
gate studies use.

References: `docs/art/env-street.png` (the street at dusk), `docs/art/env-dungeon.png` (the Drowned Cellars),
`docs/art/env-gate.png` (the town gate at character scale, with the goblin). The mock that made them is
`docs/art/town-sculpt.ts` (`?view=street|dungeon|gate`). It is reference only. Numbers below are in world
units, where a goblin stands about 0.9 tall and a house floor is 1.15 to 1.4.

### In one line

A dense, walled, urban-fantasy town in wood, stone and iron, lit by flame at dusk. Every building is rickety,
leaning, bowed and patched, voxelised fine in front and coarse and hazy behind. A massive building looms in the
distance. Think of the warm density of a Behance voxel town, built with the same bevelled-SDF kit as the characters.

### Palette: wood, stone, iron, flame

Keep to these families. Saturated colour is for flame, glass glow and one accent per building (banners, awnings).

| Material | Hex | Use |
| --- | --- | --- |
| Weathered boards | `#6e5038` `#5e4430` `#7a5c3e` `#544236` `#685440` | Plank walls and gables, varied per board (×0.88 to 1.12). |
| Timber frame | `#34241a`, sill beams `#2a1c14` | Posts, braces, beams. Always darker than the infill. |
| Old timber (props, shoring) | `#3a2e24` `#30261e` `#463828` `#2a2018` `#4e3e2e` | Keep it brown, not red: flame light turns red-brown wood salmon. |
| Street stone | `#7e7a72` `#6c6862` `#76716a` `#86807a` `#66625c` `#5e5a54` | Ground floors, walls, the gatehouse. |
| Cellar stone | `#66625c` `#5a5652` `#6e6a62` `#605a54` `#767068` `#56544e` | Cooler and damper than the street. |
| Dressed stone | voussoirs `#b0a490` `#9a8e7c`, keystone `#c8bca6`, quoins `#9a9284` | Lighter, so arches and corners read. |
| Mortar | `#3a3632` | Always recessed. |
| Moss | `#4a5a32` | Only at the foot of walls and in joints, under 10%. |
| Roofs | clay `#6a5442` `#5c4838` `#7a6048`; slate `#5a6270` `#4e5662`; shingle `#4a3a2e` `#3e3228` `#56463a` | |
| Iron | `#2c2c30`, highlight `#4a4a52`, rust `#5a3a28` | Straps, nails, grates, brackets, lamps. Rust is a speck, not a stripe. |
| Brass | `#e0b44a` | Handles, sign plates, banner devices. |
| Accent cloth | banner `#a83a32`, hem `#7a2424`, awning `#5a4a3a` `#72604a` | One accent per building. |
| Cobbles | `#6a645c` `#5e5852` `#746c62` `#58524c`, joints `#4a3e34` | |
| Glow | window `#ffc468`, door `#ffa040`, flame core `#fff0c0` → `#ffb850` → `#ff8030` → tips `#e8602a` | Unlit and not tone mapped (see Lighting). |

### Rickety construction

Nothing is straight. Every building gets its own seeded lean, bow and offsets, so no two match. These are
the street's numbers (`house()` in the mock):

- **Lean**: each house leans left or right by 0.06 to 0.12, applied as `x += lean · y² · 0.35`. It grows with
  height, so upper floors overhang the street (about 0.3 to 0.6 at the eaves of a three-storey house).
- **Bow**: the whole frame snakes sideways by `sin(y · 1.1 + seed) · bow`, with bow between 0.08 and 0.16.
- **Per-floor offset**: every floor above the ground floor slides sideways by up to ±0.12 against the one below.
  Floors also drift in depth by 0.05 per unit of height (forward, back or none, per house).
- **Jetties**: each floor juts 0.12 to 0.2 further out than the one below.
- **Roof-ridge sag**: the ridge dips by up to 0.24 in the middle of its run. Gables keep a round window.
- **Props**: some houses are shored up by raking timbers tilted 0.38 to 0.42 rad, with iron bands.
- **Plank bridges** between upper floors sag 0.14 over a 1.6 span. Boards tilt individually (±0.015) and
  have gaps, rope rails sit on timber posts every 0.4, and iron straps run underneath.
- **Timbers** (`timber()`) are square-section, bow mid-span (lintels sag 0.16 to 0.26, posts bow ±0.09 and
  lean 0.12 to 0.24 over their height), and carry iron straps with nail heads 0.1 to 0.17 from each end.
  End grain is lighter, and the odd knot is darker.
- **Stone sags and bulges too.** Courses droop mid-span between supports (the cellar's top course drops
  0.26), wall faces bulge out up to 0.07 at mid-height, piers lean 0.03 to 0.07 per unit, gate towers splay
  outward by 0.26 at the top, arch springs differ left to right, and crowns droop 0.05 to 0.1.
- **Relief everywhere**: plaster sits 0.03 behind the timber frame, windows are recessed 0.08, mortar is
  recessed 0.03 to 0.035, and individual blocks stand proud by up to 0.035. Relief is what makes the cavity
  shading and the toon ramp read as wood and stone.
- **Wear**: courses are uneven in width (street ashlar 0.36 to 0.68 wide, 0.26 high), merlons are chipped,
  some slates and shingles are missing, boards have gaps, soot darkens the foot of walls, and rain streaks
  run down from the top.

Push the lean further than feels safe. George wants it warped, and at higher density the lean reads as
craft, not as a bug. (At low density the same lean read as blocky and off, which is why density went up.)

### Voxel density by depth

- **Front row (playable street, gate, dungeon)**: 38 voxels per unit (`res=38`). The goblin is at 100.
- **Cobbles**: 44 per unit. Small props (lamps, sconces, chains, candles, banners): 40 to 64, so links and
  flames survive.
- **Back rows**: the first back row is at 18 to 24 with haze 0.3 to 0.5, and the second at 12 to 16 with haze
  0.6 to 0.68. Rows step back about 4 units each.
- **Massive distant building**: res 3, haze 0.72, scaled 1.5, about 30 units back. Note that the camera is
  orthographic, so it does not shrink.
- **Haze** lerps a mesh's colours toward `#262a38` by its fade amount. Glow voxels keep their colour: they
  only take 35% of the fade, so lit windows still twinkle through the haze. Keep glow windows on every row.
- Measure before going denser. A front-row house at 38 builds in well under a second in the mock, but the
  game must cache geometry per building look, the same way characters are cached per part key.

### Lighting: flame-lit dusk

- **Ambient**: a cool dusk hemisphere (`#6a7898` sky, `#2a1c14` ground, 0.75). The background is `#1e2230`.
- **Moon**: a cool directional (`#8a9cc8`, 0.6 to 0.7) from upper left. It is the only shadow caster on the street.
- **Warm fill**: `#ff9a50` at 0.3 to 0.35 from behind right, so roofs get a warm edge.
- **Flame is the key light.** Street lamps use PointLight `#ffa04a`, power 3 to 7, distance 4.5, decay 1.7. Put lamps
  on brackets by doors and arches, hang a string of lanterns across the street (`#ffc468` / `#ff8a50` /
  `#fff0a0`), and light many windows (about 70%) with glow.
- **Glow voxels** use an unlit material with `toneMapped: false`: windows, door slots, flames, coals, and
  lantern cores. They bloom in the game's post pass.
- **Fog**: `#262a38`, starting just behind the front row (33 to 70 at street framing). Depth blur in the game's
  tilt-shift does the rest.
- ACES tone mapping, exposure 1.05 (1.15 in the dungeon). Camera pitch is 24°, orthographic.

### City layering and the massive building

1. The front row is the playable street: four or five jettied houses, the gatehouse, a round tower and an
   alley arch, at full density.
2. Two back rows of houses, denser and taller as they recede, step back about 4 units each, coarser and hazier.
3. One massive building far behind (a cathedral: a nave block, two towers with spires and a central spire),
   visible above everything. It is a perspective trick. It reads as enormous and far because it is coarse,
   hazed and taller than any street building.

Gaps between front-row houses show the back rows, never the sky. The walled city should feel packed.

### Gates

- The gatehouse is two towers flanking an arched passage, under a crenellated curtain wall. The towers have
  machicolation corbels, a parapet with chipped merlons, and warped slate pyramid roofs. The roofs' faces sag
  in by 0.1 and their apex drifts outward, with an iron finial and a red pennant.
- Arches have a ring of lighter voussoirs (0.24 deep, keystone proud by 0.08) and a portcullis hanging half
  raised (an iron grid on a 0.15 pitch with spiked feet).
- Towers get pale quoins (0.3 courses, alternating 0.34 and 0.2 long), a plinth course and a string course,
  arrow slits (some lit), and a banner on an iron rod (cloth folds, notched hem, brass device).
- A rickety timber hoarding is cantilevered over the gate on joists and struts. It has a gappy plank parapet
  with a loophole and a lean-to shingle roof, and it droops to one side (0.07 tilt plus 0.08 sag).
- Through the arch you see the lane beyond: a lit shopfront and its gable. Never show a black hole or a flat
  colour card.
- Lamps flank the arch, and crates, barrels and a notice board clutter the wall foot.

### Cobbles

Rows 0.16 deep and stones 0.22 wide, offset half a stone each row. Each stone is a bevelled `rbox`
(0.095 × 0.04 × 0.065, radius 0.03), lifted 0 to 0.025 at random, with four tones and dark earth joints.
That is a real cobble texture, made of geometry, not stretched rows.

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
