# Renderer

The picture is built in `src/render`. It only reads `GameState`. It never changes gold, heroes, or the save.

## Painted Kesh and dungeon panel · December 2026

The active street uses Three.js and the art in public/kesh. The art sampler in kesh/art.ts derives the local grid from world dimensions before selecting atlas coordinates. See RENDER.kesh for scenery, traveller and adaptive framebuffer scales. streetLamp shares a lit sprite and a flickering halo across foreground posts, background posts and crossings. The canal uses a horizontal lens shift to show the wheel from the bank while keeping the camera pitch and direction stable.

The nine species share traveller definitions across streets, cards and adventures. The dungeon dock draws on a capped Canvas 2D surface. The existing atlas supplies 13 enemies. The ten road creatures and four landscapes use the smaller pixel grid in `src/ui/scenes.ts`. Reuse that art for the Pedia and draw entries as they open. Keep discovery, skill triggers and rewards in the simulation so watching a battle has no influence on the result.

The forge and alchemist use `src/render/kesh/workshop.ts`. Batch static geometry by material, reuse the two groups across street rebuilds and animate only the foam. The contact shadow belongs on the ground. Check the work surface against the worker's wrist and keep the front approach clear. The old flat prop cutouts are retired.

## Earlier layout notes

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
| `heroes.ts` | Where each hero stands, walks, and carries: workstations at home, the cellar stair when sent. |
| `layout.ts` | Pure geometry for the yards: workstations, routes, who goes where, the stair. Tested in `layout.test.ts`. |
| `yards.ts` | The props in front of the buildings (tavern table, anvil, cauldron), the quay and barge, the stair trench. |
| `activities.ts` | Idle clips for the jointed rig: drink, hammer, stir, fish. |
| `fade.ts` | Darkens one figure (own copy of the body material) as it goes down the stair. |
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

## Yards and idle life

Buildings stand back `RENDER.yard.setBack` (2.9) units, leaving a flagged yard between each front and the street's kerb (`yard.kerbZ`); heroes walk the lane (`yard.laneZ`) in front of it. Home heroes take a free workstation from `buildStations()` (tavern bench, stool and front bench to drink seated; forge anvil, two sides, to hammer; alchemist cauldron, two sides, to stir; two fishing spots on the canal quay). `assignStations` gives each hero a favourite from their seed and a dwell time (`hero.dwellMs`), with held stations kept while walking; a station whose building is missing or being raised is skipped, and a hero with nothing free loiters on the street. Routes go out of the yard by its access points, along the lane, and into the next yard (`routeBetween`).

Heroes sent to the Cellars walk to the stair head, go down `stair.steps` treads (`stairDrop`), darken (`fade.ts`) and vanish into the doorway under the gate house, and climb back with the haul. The last `stair.marchShare` of the march and `returnShare` of the walk home is the stair. Heroes stand at `hero.groundY` (the cobble tops), not 0.

Dev URL params: `?cam=X` starts the camera at world x, `?travel=0.9` and `?back=0.1` put every party at that point of the march or the walk home.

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
