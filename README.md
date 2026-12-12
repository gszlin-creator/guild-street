# Guild Street

A phone-first idle guild game set in Kesh. Your heroes walk into the Drowned Cellars on their own. You answer the occasional flare, sell what they bring home, and raise the buildings.

Play it: [https://gszlin-creator.github.io/guild-street/](https://gszlin-creator.github.io/guild-street/). Swipe between ten HD-2D views. [Explore the upgraded street](https://gszlin-creator.github.io/guild-street/?showcase) in a disposable session. A hobby of George Lin. No server, no account. The save stays in the browser.

## Docs

- [AGENTS.md](AGENTS.md) — start here if you are an agent
- [docs/DESIGN.md](docs/DESIGN.md) — what the game is
- [docs/STATUS.md](docs/STATUS.md) — where it stands
- [docs/RENDERER.md](docs/RENDERER.md) — how the picture is drawn
- [MODELS.md](MODELS.md) — swapping a voxel model

## Run

```bash
npm install
npm run dev
```

`npm test` runs the sim tests. `npm run lint` checks `src`. `npm run build` typechecks and writes `dist/`.
