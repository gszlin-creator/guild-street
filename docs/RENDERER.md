# Renderer

The picture is built in `src/render`. It only reads `GameState`. It never changes gold, heroes, or the save.

## Layout

| Module | Job |
| --- | --- |
| `street.ts` | One frame. Calls the modules below in order. |
| `scene.ts` | WebGL renderer, tone mapping, clear colour. |
| `camera.ts` | Pose, drag, wheel, the side-arrow nudge, and tapping a plot. |
| `lighting.ts` | Sun, fill, hemisphere, fog, and the clock-to-colour map. |
| `city.ts` | Sky gradient, stars, and the three hazy rooftop rows. |
| `post.ts` | Detail / Simple. HDR target, downsampled Gaussian blur, then bloom, tilt-shift, vignette, tone mapping. |
| `toon.ts` | The shared toon ramp and material. Every lit surface uses it. |
| `ground.ts` | Slab, curb, gutter, cobbles, and the street lamp posts. |
| `plots.ts` | Each building: a `.vox` file when one has loaded, otherwise the procedural fallback, plus scaffold and the inn sign. |
| `buildings.ts` | Procedural block models. |
| `modelFiles.ts` | Which file belongs to which building level, species, and item. |
| `vox.ts` | MagicaVoxel read, greedy mesh, baked corner shade. |
| `figures.ts` | Hero mesh and snap-on gear. |
| `heroes.ts` | Where each hero stands, walks, and carries. |
| `townsfolk.ts` | The four walkers. |
| `particles.ts` | Embers, rain, snow, dust. |
| `actors.ts` | The hero-card portrait. |
| `config.ts` | Camera angle, fog, colours, blur, bloom, light levels. |
| `blocks.ts` | Shared box stamps. |

## Frame

1. Coast the camera if the pointer is up.
2. Resize the drawing buffer when the canvas changed.
3. Rebuild the ground and plots only when the buildings, weather, night, or a newly loaded model changed. Scaffold scale updates every frame.
4. Rebuild the skyline when night or the effect tier changed.
5. Move heroes and townsfolk.
6. Set lights and the sky from the hour, season, and weather.
7. Step particles.
8. Aim the camera and slide the skyline a fraction of the scroll (parallax).
9. Hand the point lights to the lamps nearest the camera.
10. Draw into a HalfFloat target (8-bit if the device refuses), blur a quarter-size copy, then composite bloom, tilt-shift, and tone mapping. If no target works, draw the scene directly.

Look numbers (camera, fog, sky colours, bloom, blur, light levels, cobbles, and the skyline palette) live in `config.ts`. Brick and cloth colours stay next to the procedural models in `buildings.ts` and `figures.ts`.

## Add something

**A building.** Add its procedural shape in `buildings.ts` (`FOOT` and `buildingModel`). It shows up on the street because `PLOTS` is built from `STREET_ORDER`.

**A building level from a file.** Export a `.vox` into `public/models/` (see `MODELS.md`). Point `BUILDING_VOX` in `modelFiles.ts` at `building id → level → filename`. Other levels keep the procedural model.

**A hero species.** Draw the body in `figures.ts` (`skinOf`, `speciesBits`). To use a file instead, add the species to `HERO_VOX` and a `.json` with `sockets` for `handR`, `handL`, and `head`.

**A gear item.** Add the item id to `ITEM_GEAR` with a `.vox` file and a socket name. `origin` in that file's `.json` is the voxel that meets the hand or the head.

**A weather type.** The sim already names the weather. In `lighting.ts`, `applyLighting` is where rain, storm, and fog change the sky and the sun. In `particles.ts`, `stepMotes` is where rain and snow move. A new id needs both, or it will look like a clear day.

## 2D test street

`?r=2d` draws a pixel-art street with `src/render2d` instead of the 3D view. The 3D renderer is still the default, and this path only reads `GameState`. Drag, the side arrows, and tapping a plot behave like the 3D camera. The debug panel (`?dev=1`) can switch between them.

The paintings live in `scripts/sprites/source/`. `scripts/sprites/build_sprites.py` (Pillow and numpy) keys out whatever crimson or magenta is on the border, cleans the fringe, crops, and area-samples onto one texel size so the buildings land between 96 and 128 pixels tall. The city and the ground use that same density. Each building and each goblin part also gets a normal map (`*.n.png`) from luminance plus an edge bevel. The squat goblin comes from `goblin-parts-ugly.jpg`: a closed-mouth head and a grin, a torso cut from the pot belly down to the loincloth, two legs split at the hip, and separate near and far arms. The rig is about three heads tall. Output, including `manifest.json`, is `public/sprites/`.

```
python3 scripts/sprites/build_sprites.py
```

`?r=2d` draws with a small WebGL2 sprite batch. Back to front, with different drag speeds: a blurred skyline tucked behind the roofs and faded into the sky, a row of dim rooftop blocks, the building sprites (lit by their windows, the forge, and the cellar), perspective cobbles, heroes and townsfolk, then dark foreground props. Point lights use the normal maps, four per sprite. The goblin is a skeleton: opposite arm and leg on the walk, a breathing idle with an occasional head tilt, and a swing when he reaches the gate. Knife, shield, and helmet attach at `handR`, `handL`, and `head`. Detail keeps a soft blur on the top and bottom bands. Simple skips it.
