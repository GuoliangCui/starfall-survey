# Starfall Survey

[![make.fun · best space exploration game](https://make.fun/badge/best-space-exploration-game-20261204-1200.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![rank](https://make.fun/badge/best-space-exploration-game-20261204-1200/GuoliangCui/starfall-survey/rank.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![reward](https://make.fun/badge/best-space-exploration-game-20261204-1200/GuoliangCui/starfall-survey/reward.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)

An original space exploration game built for make.fun's
"Make the best space exploration game" bounty ($175 USDC prize pool).
Zero dependencies: one static HTML file, playable offline in a desktop browser.

## The mission

You pilot the survey ship **SV Meridian** in a procedurally generated star
sector of 14 worlds. Chart every world, gather samples and fuel crystals,
sell samples at **Aegis Station** to fund upgrades — and recover the **3 lost
Aegis Relics** hidden in ruins on distant worlds. Bring all three home to win.
Run out of hull, or drift out of fuel, and the survey is lost.

## How to play

| Input | Action |
| --- | --- |
| Mouse | Aim the ship |
| W / ↑ | Thrust (Shift = boost, burns more fuel) |
| S / ↓ | Brake |
| A / D | Strafe |
| E | Scan an uncharted world · land on a charted one · dock at the station |
| 1–7 | Panel actions while landed / docked (or click the buttons) |
| P | Pause |

- **Scanning** a world charts it (+40 score) and reveals its type, resources
  and hazard level. Deep scans can detect a relic signature.
- **Landing** lets you collect samples, harvest fuel crystals (+12 fuel each)
  and search ruins for a relic (+250 score).
- **At the station** you can sell samples (12 credits each), refuel, repair,
  and buy four upgrades: Ion Engine Mk II (fuel economy), Extended Fuel Tank,
  Aegis Shielding (radiation/impact protection) and Deep-Space Scanner.
- **Hazards:** a drifting asteroid band crosses the sector (impacts cost hull),
  and high-hazard worlds are wrapped in radiation fields that drain the hull
  of an unshielded ship.
- The HUD shows fuel, hull, samples, credits, relics, charted worlds, score and
  the mission clock; a sector minimap tracks everything you have charted, and
  the survey log records what you found.

## Design notes

- **Deterministic sectors.** `generateSector(seed)` in `game/index.html` is a
  pure function (mulberry32 RNG): the same seed always builds the same sector —
  planet placement, types, resources, hazards, the asteroid band, starfield
  and nebulae. Relics are always placed on three of the more distant worlds,
  so a winning run must roam the whole sector and manage its fuel.
- **One file.** The whole game — rendering (parallax starfield, nebulae,
  gradient-shaded planets with rings and radiation halos), physics, panels and
  screens — is `game/index.html` (~39 KB), with no build step and no network
  requests. Sound-free by design.
- **Screenshot staging.** The game reads `?seed=N` and `?shot=start|play|end`
  URL parameters and stages a deterministic scene, which is how the images in
  `screenshots/` are produced (see `shots.json`).

## Run it

```sh
node serve.ts          # serves game/ on http://localhost:8080
# or open game/index.html with any static file server
```

Hand-in (what the grader runs):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # copies game/ + screenshots/, writes out/dossier.json
```

## License

MIT — see `LICENSE`. `vendor/makefun-game.ts`, `main.ts` and `serve.ts` come
from the make.fun competition kit starter.
