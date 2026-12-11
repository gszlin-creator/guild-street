# Art style: character design language

George approved this as the default on 2026-12-10. It applies to **heroes, villagers and monsters**.
Buildings and environment will get their own section (next).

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
  - Bead (A) is a fallback for tiny creatures: a small dark-brown eye with one warm glint.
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

George's standing rule (2026-12-10): monsters follow the character design language, but pushed **more
monstrous**. Same kit, density, no outlines, shared shading ramp, keyframed strike and hit clips; different
attitude. Menace over cuteness.

- Sculpted organic voxels at the same density as heroes (`src/render/sculpt.ts`, runtime builders in
  `src/render/dungeon/creatures.ts`). Dynamic poses: hunched, lunging, coiled, never standing at attention.
- **Asymmetry and wrongness**: one ear torn, one arm too long, a lopsided jaw, mismatched eyes, a hump,
  extra growths (barnacles, fungus, bone). Proportions are off on purpose: oversized heads or maws, wrong
  limb lengths.
- **Teeth and claws**: visible, uneven fangs, jagged mouths, hooked claws. Mouths read as open or snarling.
- **Eyes**: heavy-lidded slit eyes (`eyeSlit`) with a hard glow for most; bead eyes (`eyeBead`) only for
  tiny skittering things, and set small and cold, not cute. No brows, blush or friendly glints.
- Fantasy first: creatures, not people in costume. Scars, rot, rust and wet. Warm saturated mid-tones with
  one hostile accent (glowing eyes, bone, a flame).
- A wide size range (rats tiny, bosses huge). Bosses are the most wrong of all.
- Strike clips lean on anticipation and a sudden snap (`strikeEnvelope`); idle motion is twitchy or heavy,
  not bouncy.

## Cost

At res 100, a squat goblin is a few tens of thousands of triangles. Geometry is cached per part key, so
every instance of the same look shares it. Measure frame time with a full street before raising the density.
