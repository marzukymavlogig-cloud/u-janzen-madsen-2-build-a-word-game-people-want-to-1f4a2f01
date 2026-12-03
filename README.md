# Root & Branch — The Word Alchemist

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/marzukymavlogig-cloud/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/marzukymavlogig-cloud/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A word game people want to play: **morpheme alchemy**. Every round hands you a
definition and a rack of morpheme tiles — prefixes, roots and suffixes. Combine
2–3 tiles in the cauldron to brew the exact word the definition asks for.

## The twist

Words are built from meaning, not letters. Each tile shows its gloss:
`acro-` means "high", `-phobia` means "fear", so `acro + phobia` brews
**ACROPHOBIA** — fear of heights. A wrong brew is never a dead end: the game
tells you what your word *would* mean ("that brews HYDROPHOBIA — water +
fear"), so every mistake teaches you a real word. Sixty original definitions
cover phobias, -philes, rulers, sciences and more, each with its exact
morpheme answer and a rack full of tempting decoys.

## Rules

- **10 rounds per shift**, **45 seconds** per round. Run out of time and the
  round is lost — the answer is revealed and the next round begins.
- A correct brew scores **100 points + 5 per second left + 25 per streak**.
  Wrong brews reset your streak but you may try again within the timer.
- **3 hints per shift**: a hint drops the next correct morpheme into your
  cauldron (or reveals the word's first letter).
- End of the shift you get a summary — score, accuracy, best streak — and a
  rank from **APPRENTICE BREWER** up to **GRAND MASTER ALCHEMIST**.

## Controls

- **Mouse**: click tiles to pick them, click BREW / HINT / CLEAR / pause.
- **Keyboard**: `1–9` pick tiles · `Enter` brew · `Backspace` remove last tile ·
  `H` hint · `C` clear · `P` pause · `M` mute · `R` restart.

## Tech

Vanilla JavaScript + canvas, no libraries, no network requests. All art is
drawn in canvas code, all sound is synthesized with WebAudio. Open
`game/index.html` from a static server (`node serve.ts`, then
http://localhost:8080) in desktop Chrome.
