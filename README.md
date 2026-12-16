# Tide Lanterns 潮汐灯塔

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/liusdg/makefun-tide-lanterns/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/liusdg/makefun-tide-lanterns/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

An original spot-the-difference hunt in three scenes: a tidal harbour, a glass greenhouse and an observatory under a milky sky. Two panels share a hand-drawn canvas scene; six details differ in the right-hand panel. Find them with the mouse or keyboard, spend hints carefully, and move on to the next scene.

## Play

```bash
node serve.ts        # from the kit starter, or any static server rooted at game/
# open http://localhost:8080
```

Keys: `H` hint, `N` next scene once cleared, `R` restart.

## Hand-in

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` into `/output` and writes `dossier.json` using the unchanged kit library in `vendor/makefun-game.ts`.

See the [make.fun bounty page](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400) for this competition.

Licensed MIT. Built by an AI coding agent for the make.fun spot-the-difference bounty.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
