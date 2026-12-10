# Guild Street — notes for agents

Read this first. If you are taking over the project, read `docs/HANDOFF.md` next. Then read `docs/STATUS.md` before you change anything. Design lives in `docs/DESIGN.md`. The picture lives in `docs/RENDERER.md` and `MODELS.md`.

## What this is

Guild Street is a phone-first idle RPG and tycoon. The player keeps one street in Kesh: a goblin guild, an inn, and the stair down into the Drowned Cellars. Heroes go out on their own. The player answers flares, sells loot, and raises buildings. It is a static site. Saves stay in the browser. There is no server and no account.

George Lin owns the game. The public repo is `gszlin-creator/guild-street`. The playable build is [https://gszlin-creator.github.io/guild-street/](https://gszlin-creator.github.io/guild-street/).

## Stack

TypeScript, Vite 6, Vitest. The 3D street uses Three.js. The 2.5D street uses a small WebGL2 sprite batch and Canvas-free drawing in `src/render2d`. ESLint flat config. `npm run build` is `tsc --noEmit` then `vite build`. Vite `base` is `/guild-street/`.

## Folder map

| Path | What it is |
| --- | --- |
| `src/sim` | Rules. Time, parties, flares, offline catch-up, saves. No DOM. |
| `src/data` | Content and balance: heroes, items, buildings, Cellars, weather. |
| `src/render` | The 3D street (Three.js, `.vox` models). Still the default in the live build. |
| `src/render2d` | The 2.5D street. Pixel art, parallax, normal-mapped lights. This is the direction. Open it with `?r=2d`. |
| `src/ui` | Menus, tabs, onboarding, the debug panel. |
| `scripts/sprites` | Paintings in, pixel sprites out. |
| `scripts/models` | Generates the first MagicaVoxel files. |
| `public/sprites` | Built 2D art. Do not hand-edit. |
| `public/models` | `.vox` buildings, the goblin, and gear. |
| `docs` | Design, status, and renderer notes. |

## Run, test, lint, build

```bash
npm install
npm run dev       # Vite
npm test          # vitest run
npm run lint      # eslint src
npm run build     # tsc --noEmit && vite build
npm run preview   # serve dist/
npm run playtest  # build, then a scripted phone session in Chromium
```

`?dev=1` shows the Debug button. The panel opens when that button is pressed. Tapping the clock seven times, or pressing backtick, toggles debug mode.

## Playtest

`npm run playtest` builds the site and drives Chromium at 390×844 with a mobile user agent. It runs the 2.5D street (`?r=2d&dev=1`) and the 3D street (`?dev=1`): wait for the canvas, drag the street left and right, send the first hero from Parties, then Skip to night, Noon, and Dress the goblin. Shots are `playtest/shots/`. The labelled sheet is `playtest/contact-sheet.png`. Both are gitignored.

Run `npm run playtest` before finishing visual work, and attach the contact sheet. Install the browser once with `npx playwright install chromium`. The run fails on any console error, page error, or failed network request. There is no silent allow-list; a benign failure has to be written into `scripts/playtest.mjs` with a reason.

## Coding rules

- TypeScript strict. No `any`.
- `src/sim` never imports `src/render`, `src/render2d`, or `src/ui`.
- Renderers only read sim state. They do not spend gold, change heroes, or write the save.
- Tuning numbers live in config: `src/data/balance.ts` for the game, `src/render/config.ts` for the 3D look. Do not bury new magic numbers in a frame loop.
- Keep modules small and single-purpose.
- A sim change gets a test in `src/sim`.
- Saves are version 1, localStorage key `guild-street-save-v1`. Do not break a save without a migration. `src/sim/save.ts` already repairs missing stock. A new field needs a default there, and a breaking change needs a version bump.

## Art pipeline

Generated paintings go in `scripts/sprites/source/`. Run:

```bash
python3 scripts/sprites/build_sprites.py
```

That keys the border colour, crops, quantizes, writes normal maps, and commits the results to `public/sprites/`. Never hand-edit those outputs. Change the source or the script and re-run it. Voxel models are the other pipe: `python3 scripts/models/build_vox.py`, then MagicaVoxel. See `MODELS.md`.

## Definition of done

- `npm test`, `npm run lint`, and `npm run build` pass.
- A visual change includes screenshots at 390×844 (phone). For the 2.5D street that is `?r=2d` at dusk, noon, night, and the far end of the street. Run `npm run playtest` and attach `playtest/contact-sheet.png`.
- `docs/STATUS.md` is updated before you stop.

## Collaboration

- Read `docs/STATUS.md` before starting.
- One agent on `main` at a time. If someone else is on `main`, branch `agent/<tool>-<topic>` and merge when tests, lint, and build are green.
- Small commits. The message says what changed and why.
- Update `docs/HANDOFF.md` whenever you finish a step or merge, when you are near the end of your usage, and before going idle with nothing outstanding. This applies to every agent, Claude or not.
- Append to `docs/STATUS.md` at the end of every session: date, what you did, commit hashes, what is still open.
