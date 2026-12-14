<!-- Schedule: best-fishing-game-20261213-1200, deadline 2026-12-14T12:00:00Z, final round counts the latest entry. -->
# Tessa's Crane — Fish the Harbor Shift

[![make.fun bounty](https://img.shields.io/badge/make.fun-best--fishing--game-orange)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![playable](https://img.shields.io/badge/playable-static%20HTML5-blue)](game/index.html)
[![make.fun bounty](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/hioraeriska/tessa-crane-fishing-v4-20261214/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/hioraeriska/tessa-crane-fishing-v4-20261214/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)

Tessa Vale turned the harbor crane into the biggest fishing rod on the coast.
Land **12 fish worth 900 coins** before the **6:14 ferry** sails — and mind
**Old Brassback**, the 650-coin legend in the deep water.

## How to play

- **A/D or mouse** — drive the crane trolley along the jib
- **SPACE / click** — drop the brass lure; press again to hold it in a lane
- **W/S** — trim the lure depth across the Shallows, the Current, Deep Water
- **Hold SPACE** to reel a hooked fish in; **release** to ease line tension.
  Keep tension in the green for a Clean Catch (+25%). Snap or slack loses it.
- **B** — Tessa's Market: spend coins on line, reel drum, lure and trolley
  upgrades, and read the chalkboard log of what the day was worth.
- **P** pause · **M** mute · **R** new shift

Eight species from Silver Sardine to Harbor Sturgeon, a tide current that
pushes the middle lane, synthesized harbor sound, and a market that prices
every catch by weight.

## Run it

Static files, no build step, no network: open `game/index.html` in desktop
Chrome, or serve the folder with any static server. `node main.ts` (Node 22)
hands the entry in: it copies `game/` and `screenshots/` to
`MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `dossier.json`.

Original idea, art, sounds and names. MIT licensed.
