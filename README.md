# Paired Lantern Observatory

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/vansouthrace/paired-lantern-observatory-dec16/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/vansouthrace/paired-lantern-observatory-dec16/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Six painted scenes, eight differences each. Two framed panels hang side by
side in a warm indigo-and-gold observatory gallery; every scene is drawn
procedurally on canvas, and the right-hand twin hides eight quiet changes.

Competition: https://make.fun/c/best-spot-the-difference-game-20261216-0400

## How to play

Open `game/index.html` in a desktop browser. Pick a level from the gallery
menu, then compare the two panels. Click either panel where something
differs: a correct spot rings both panels in gold and ticks the found list,
a wrong click shakes the frame and costs points. Find all eight differences
to finish the scene and earn one to three stars.

The six scenes are Observatory Hill at Dusk, Harbor at Dawn, Lantern Market
at Noon, Glass Greenhouse, Library of Small Hours, and Snow Village Evening.
Differences include missing or added objects, colour changes, moved and
resized objects, and pattern or count changes.

## Features

- 6 hand-composed procedural scenes, 8 differences each, 48 in total
- Animated details (twinkling stars, swaying lanterns, drifting clouds) that
  stay perfectly in sync on both panels, so motion is never a false clue
- Big "N left" counter, timer, score with streak bonus, mistake penalty
- 3 hints per level with a pulsing ring on an unfound difference
- 1.8x magnifier lens that follows the mouse
- Full keyboard play with a crosshair, plus pause and a level menu
- Synthesized WebAudio sounds, mute toggle, stars and progress saved locally

## Controls

- Mouse: click either panel to mark a difference
- Arrow keys or WASD: move the crosshair; Tab switches panel
- Enter or Space: mark at the crosshair
- H: hint, Z: magnifier, R: restart, 1-6: select level
- M: mute, P: pause, Esc: menu

## Scoring

Each find scores 100 points plus a streak bonus for consecutive correct
spots. A wrong click costs 40 points and a hint costs 60; finishing quickly
adds a time bonus. Stars reward a clean, fast run: three stars for few
mistakes, fewer for a slower or hint-heavy solve. Best stars per scene are
kept in `localStorage`, so the gallery menu fills in as you play.

## Tech notes

Static HTML, CSS, and canvas 2D in a single file under `game/`. No network
requests, no external fonts or libraries; system fonts only. `main.ts`
(Node 22, standard library only) copies `game/` and `screenshots/` to the
output directory and writes `dossier.json` via the vendored helper.
