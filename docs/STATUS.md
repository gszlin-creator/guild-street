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

### 2026-12-09

Source moved to GitHub; Pages now deploys from Actions on push to main.

- `b87dd32` — Merged the source history (`3116d33`) into `main` without rewriting it. The previous built site is `site-archive` at `6c69bed`. The prototype branch `cursor/guild-street-prototype-a347` is `126af49`.
- `64ac2bf` — Vite `base` is `/guild-street/`. `.github/workflows/pages.yml` runs `npm ci`, `npm test`, and `npm run build` on push to `main`, then publishes `dist` to `gh-pages`.
- `c43f1fa` — The publish step authenticates with the Actions token. Workflow run [48433756330](https://github.com/gszlin-creator/guild-street/actions/runs/48433756330) succeeded.

The token cannot change the Pages source (`pages=write` and `administration=write` are missing). Pages is still “Deploy from a branch”, branch `main`, folder `/`. That serves the source `index.html`, not the build. Switch it to branch `gh-pages`, folder `/ (root)`.

### 2026-12-09

Automated playtest, so routine visual checks do not need an agent driving a browser.

- `a85ac26` — `npm run playtest` builds the site and drives Chromium at 390×844 through the 2.5D street (`?r=2d&dev=1`) and the 3D street (`?dev=1`): canvas, drag left, drag right, send the first hero, Skip to night, Noon, Dress the goblin. Shots are `playtest/shots/`. The labelled sheet is `playtest/contact-sheet.png`. `.github/workflows/playtest.yml` runs on push and pull request and uploads that folder. Pages deploy does not wait on it.
- `65c48cb` — The drag step waits out a slow frame rate. CI's first run failed because the 2.5D camera was still coasting.

George has applied the Pages setting: Deploy from a branch, `gh-pages`, folder `/ (root)`. The live URL serves the built page. If that setting is ever missing, put it back there; this token still cannot change it.
