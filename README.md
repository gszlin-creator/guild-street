# Guild Street

A phone-first idle guild game. You keep the inn and the street in Kesh. Your heroes walk into the Drowned Cellars on their own. You answer the occasional flare, sell what they bring home, and raise the buildings.

This is the first playable prototype, a hobby project by George Lin. It is a static site: no server, no account. Saves live in the browser.

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints. On a computer, use the device toolbar for a phone, or just resize the window. The layout reflows when the window gets wide enough for two panes.

```bash
npm test
npm run build
```

`npm run build` typechecks, then writes the static site to `dist/`. Serve that folder from any static host. Paths are relative, so it also works under a subpath and inside a later Capacitor or Electron wrapper.

`npm run preview` serves `dist/` locally after a build.

## Where the game lives

| Path | What it is |
| --- | --- |
| `src/data/` | Heroes, items, buildings, the Cellars, weather, and every balance number. |
| `src/sim/` | The rules. Time, names, expeditions, flares, offline catch-up, save files. No DOM. |
| `src/render/` | The street. Voxel models are drawn to sprites, then scrolled on a canvas. |
| `src/ui/` | Menus, the tab bar, onboarding, and the debug panel. |

`src/sim` does not import from `src/render` or `src/ui`. A later port can take the data files and the sim and leave the street behind.

## Tuning

Start with `src/data/balance.ts`. Times are real milliseconds. One in-game day is two hours. A season is twelve in-game days. Offline progress uses the same rules at normal speed, ignores gaps under a second and a half, stays quiet under three minutes, and stops after eight hours.

Other numbers live next to the things they describe:

- `src/data/items.ts` prices and forge recipes
- `src/data/buildings.ts` upgrade costs
- `src/data/dungeon.ts` floor threat and loot
- `src/data/personalities.ts` how each archetype behaves
- `src/data/weather.ts` seasonal weather

Names are built in `src/sim/names.ts` from the syllable tables in `src/data/names.ts`.

## Debug

The debug panel is hidden. Open it by tapping the clock seven times, pressing backtick, or adding `?dev=1`. It sits over the street and does not push the menus down. It can run time at ten or sixty times, skip to night, end the day, force a flare, place the crown, and simulate one, four, or eight hours away. Those hours use the normal speed, not the multiplier. While a flare is on screen, time slows to at most ×3 so the choice stays clickable.

## The first session

Name the inn, meet the goblin, send them into the Cellars, answer the flare, and light the forge. Nothing permanent is lost until the forge is lit. The first extraction call cannot kill or maim anyone. After that, a party only dies while you are away if you marked that run as bold.
