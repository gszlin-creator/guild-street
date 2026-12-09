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
| `post.ts` | Detail / Simple, the colour target, tilt-shift, and bloom. |
| `ground.ts` | Slab, curb, gutter, cobbles. |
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
9. Draw into an 8-bit target, then the tilt-shift and bloom pass. If that target cannot be created, draw the scene directly.

Look numbers (camera, fog, sky colours, bloom, blur, light levels, cobbles, and the skyline palette) live in `config.ts`. Brick and cloth colours stay next to the procedural models in `buildings.ts` and `figures.ts`.

## Add something

**A building.** Add its procedural shape in `buildings.ts` (`FOOT` and `buildingModel`). It shows up on the street because `PLOTS` is built from `STREET_ORDER`.

**A building level from a file.** Export a `.vox` into `public/models/` (see `MODELS.md`). Point `BUILDING_VOX` in `modelFiles.ts` at `building id → level → filename`. Other levels keep the procedural model.

**A hero species.** Draw the body in `figures.ts` (`skinOf`, `speciesBits`). To use a file instead, add the species to `HERO_VOX` and a `.json` with `sockets` for `handR`, `handL`, and `head`.

**A gear item.** Add the item id to `ITEM_GEAR` with a `.vox` file and a socket name. `origin` in that file's `.json` is the voxel that meets the hand or the head.

**A weather type.** The sim already names the weather. In `lighting.ts`, `applyLighting` is where rain, storm, and fog change the sky and the sun. In `particles.ts`, `stepMotes` is where rain and snow move. A new id needs both, or it will look like a clear day.

## 2D test street

`?r=2d` draws a pixel-art street with `src/render2d` instead of the 3D view. The 3D renderer is still the default, and this path only reads `GameState`. Drag, the side arrows, and tapping a plot behave like the 3D camera. The debug panel (`?dev=1`) can switch between them.

The paintings live in `scripts/sprites/source/`. `scripts/sprites/build_sprites.py` (Pillow and numpy) keys out the magenta, cleans the pink fringe, crops, and area-samples onto one texel size so the buildings land between 96 and 128 pixels tall. The city and the ground use that same density. The goblin sheet is cut into four frames about 32 pixels tall. Every sprite is then snapped to one 40-colour palette. Output, including `manifest.json` (frame sizes and where the windows, the forge mouth, and the cellar glow sit), is `public/sprites/`.

```
python3 scripts/sprites/build_sprites.py
```

Back to front, a frame is: the sky gradient for the hour, the blurred city on a slow parallax, a haze band, the plot sprites (or a timber placeholder, or a for-sale stake when the plot is empty and has no painting), the ground tile, townsfolk, heroes, a day or night colour grade, fog, additive glows, embers, then a soft blur on the top and bottom bands. Detail keeps that blur. Simple skips it. The inn, forge, market, and cellar gate use their paintings even before the plot is built, so the test shows the art.
