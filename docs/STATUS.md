# Status

Handoff log. Newest entry at the bottom of the log. Read this before you start, and append to it before you stop.

## Current state

Live game: [https://gszlin-creator.github.io/guild-street/](https://gszlin-creator.github.io/guild-street/). The 3D street is what loads. `?r=2d` is the 2.5D street, and that is the direction.

The sim is playable: one street, eight cellar floors, flares, the larder, the forge, the market nudge, offline catch-up, and a version-1 save. The 2.5D view shows the guild, the inn, the forge, the market, and the cellar gate, with a squat goblin rig and pixel gear on the sockets.

## Known issues

- Cobbles read as horizontal stripes with repeating orange streaks, like rails. They need a real cobble texture, not the current ground painting stretched into rows.
- Goblins are small and muddy on screen. They need more size and more contrast.
- The 3D post pass has ghosting and magnification bugs. It is effectively superseded by the 2.5D street.

## Next

1. Make 2.5D the default (`?r=2d` without the query).
2. A cobble texture.
3. A bigger, clearer goblin.
4. Painted art for every plot type, then the plots that are still a stake (alchemist, shrine).

## Open decisions

- Retire the 3D renderer, or keep it behind a debug switch once 2.5D is the default?

## Log

### 2026-12-09

Renderer split, then the 2D test street, then the 2.5D pass with the ugly goblin.

- `d1ee2db` — Split `src/render` into single-purpose modules and a typed look config. No visual change intended.
- `c00d4d4` — Added `src/render2d` behind `?r=2d`, and the sprite pipeline from the magenta paintings into `public/sprites`.
- `80b57f8` — Dropped the Python bytecode that had slipped into that commit.
- `b547d00` — Lit 2.5D street: parallax planes, normal maps, point lights, perspective cobbles, and the squat goblin cut from `goblin-parts-ugly.jpg`, with `handR`, `handL`, and `head` sockets.

3D is still the default on the live site. Docs for other agents landed in the commit that added this file.
