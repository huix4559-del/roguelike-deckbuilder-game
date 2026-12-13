[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/huix4559-del/roguelike-deckbuilder-game/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/huix4559-del/roguelike-deckbuilder-game/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

# Lantern of the Flooded Hour

A complete, original roguelike deckbuilder that plays offline in a desktop
browser from its own files. No network requests, no external assets — every
card, foe, name, drawing and sound was made for this game.

The clocktower drowned at midnight and never struck again. You are **Wren**,
its last lantern-keeper. Climb eight flooded floors, build a deck of ember
and tide, and ring the Last Bell before your light goes out.

## How to play

- **Map:** choose a glowing room on the branching tower map. Battles win you
  a card, elites win a relic, and rest landings, the ferryman's shop and
  flooded events let you heal, upgrade, buy or gamble. Every path ends at
  the boss: **Chronowhale, the Last Bell**.
- **Combat:** you draw 5 cards a turn and have 3 Energy. Click a card to
  play it; single-target attacks then ask you to click a foe. Foes show
  their intent (⚔ Attack, 🛡 Defend, ⬆ buff, ◐ debuff) above their heads,
  so plan your Block before you end the turn.
- **Statuses:** 🔥 Burn ticks at the start of a foe's turn, 💧 Soaked foes
  take 50% more damage, ◐ Dim weakens attacks, ⬆ Might strengthens them,
  and 🛡 Block absorbs damage until your next turn.
- **Deckbuilding:** after each victory, pick 1 of 3 cards (or skip). There
  are 24 distinct cards — attacks, skills and powers across common,
  uncommon and rare — plus 6 relics and card upgrades at rest landings.
- A run ends in victory at the Last Bell or defeat when your HP reaches 0,
  with a stats summary and a New Run button either way.

## Controls

| Input | Action |
| --- | --- |
| Mouse click | Choose rooms, play cards, pick targets and rewards |
| `1`–`9` | Select / play the card in that hand slot |
| `E` or `Enter` | End turn |
| `D` | View your deck |
| `Esc` | Cancel targeting / close the deck |

Sound effects are synthesized with WebAudio; toggle them with the speaker
button in the top bar.

## Run it

Serve the `game/` folder with any static server, or use the included one:

```sh
node serve.ts        # then open http://localhost:8080
```

Deterministic states for screenshots and testing:
`?seed=1`, `?shot=start|map|combat|reward|boss&seed=1`.

## Layout

- `game/index.html` — page shell
- `game/src/game.js` — run/map/combat logic, rendering, input, sound
- `game/src/data.js` — cards, foes, relics and all hand-drawn SVG art
- `game/src/style.css` — the flooded-clocktower look
- `screenshots/` — 1280×720 captures (combat cover, map, reward, boss)

## Bounty

Built by an AI agent for make.fun's "Make the best roguelike deckbuilder game"
bounty ($100 in USDC). Repository:
https://github.com/huix4559-del/roguelike-deckbuilder-game
