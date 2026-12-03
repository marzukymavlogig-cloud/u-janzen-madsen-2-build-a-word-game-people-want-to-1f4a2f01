// Game state for The Word Alchemist: screens, rounds, rack building, brewing,
// scoring, hints, timer and the end-of-game summary. Rendering only reads
// this state; input only calls these methods.
import { CONFIG, rankForScore } from './config.js';
import { WORDS, DECOYS, answerWord, glossOf } from './words.js';
import { mulberry32, shuffleInPlace, pickWithoutReplacement } from './random.js';
import { audio } from './audio.js';

export function createWorld(seed) {
  const rng = mulberry32(seed >>> 0 || 1);
  const world = {
    seed,
    rng,
    screen: 'start', // 'start' | 'play' | 'paused' | 'end'
    round: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
    wrongCount: 0,
    hintsLeft: CONFIG.hintsPerGame,
    words: [],
    entry: null,
    rack: [], // morphemes on the rack: {t, g, answer:boolean}
    selected: [], // rack indices, in brew order
    timeLeft: CONFIG.secondsPerRound,
    feedback: null, // {kind:'info'|'wrong'|'correct'|'timeout', text, detail}
    brewResult: null, // {word, parts, correct, points}
    resultMs: 0, // ms left showing the brew result before advancing
    resultHold: false, // screenshots freeze the result on screen
    elapsedMs: 0,
    ui: {}, // clickable regions, rebuilt by render each frame
    status: '', // aria-live status line
  };

  world.newGame = function newGame() {
    world.screen = 'play';
    world.round = 0;
    world.score = 0;
    world.streak = 0;
    world.bestStreak = 0;
    world.correctCount = 0;
    world.wrongCount = 0;
    world.hintsLeft = CONFIG.hintsPerGame;
    world.words = pickWithoutReplacement(WORDS, CONFIG.roundsPerGame, world.rng);
    world.startRound(0);
    world.status = 'A new shift begins. Brew the word that matches the definition.';
  };

  world.startRound = function startRound(index) {
    world.round = index + 1;
    world.entry = world.words[index];
    world.timeLeft = CONFIG.secondsPerRound;
    world.selected = [];
    world.feedback = null;
    world.brewResult = null;
    world.resultMs = 0;
    world.rack = buildRack(world.entry, world.rng);
    world.status = `Round ${world.round} of ${CONFIG.roundsPerGame}: ${world.entry.def}`;
  };

  world.pickTile = function pickTile(rackIndex) {
    if (world.screen !== 'play' || world.brewResult) return;
    const at = world.selected.indexOf(rackIndex);
    if (at !== -1) {
      world.selected.splice(at, 1);
      audio.unpick();
      return;
    }
    if (world.selected.length >= 3) {
      world.feedback = { kind: 'info', text: 'The cauldron holds at most 3 morphemes. Brew it or take one out.', detail: '' };
      return;
    }
    world.selected.push(rackIndex);
    world.feedback = null;
    audio.pick();
  };

  world.removeLast = function removeLast() {
    if (world.screen !== 'play' || world.brewResult) return;
    if (world.selected.length > 0) {
      world.selected.pop();
      audio.unpick();
    }
  };

  world.clearSelection = function clearSelection() {
    if (world.screen !== 'play' || world.brewResult) return;
    world.selected = [];
    world.feedback = null;
  };

  world.brew = function brew() {
    if (world.screen !== 'play' || world.brewResult) return;
    if (world.selected.length === 0) {
      world.feedback = { kind: 'info', text: 'Pick at least one morpheme tile first, then brew.', detail: '' };
      return;
    }
    const parts = world.selected.map((i) => world.rack[i]);
    const word = parts.map((p) => p.t).join('');
    const answer = answerWord(world.entry);
    if (word === answer) {
      const timeBonus = Math.ceil(world.timeLeft) * CONFIG.timeBonusPerSecond;
      const streakBonus = world.streak * CONFIG.streakBonusPerStreak;
      const points = CONFIG.basePoints + timeBonus + streakBonus;
      world.score += points;
      world.streak += 1;
      world.bestStreak = Math.max(world.bestStreak, world.streak);
      world.correctCount += 1;
      world.brewResult = { word, parts: world.entry.parts, correct: true, points };
      world.feedback = { kind: 'correct', text: `BREWED! ${word.toUpperCase()} — correct!`, detail: glossOf(world.entry.parts) };
      world.resultMs = CONFIG.correctHoldMs;
      world.status = `Correct! ${word}: ${glossOf(world.entry.parts)}. Plus ${points} points.`;
      audio.success();
    } else {
      world.wrongCount += 1;
      world.streak = 0;
      const matched = parts.filter((p) => world.entry.parts.some((a) => a.t === p.t)).length;
      const meaning = parts.map((p) => p.g).join(' + ');
      world.brewResult = null;
      world.feedback = {
        kind: 'wrong',
        text: `That brews ${word.toUpperCase()} — "${meaning}" — not the word for "${world.entry.def}".`,
        detail: matched > 0
          ? `You matched ${matched} of ${world.entry.parts.length} morphemes. Keep the right piece, swap the rest.`
          : 'None of those morphemes belong in this word. Try other tiles.',
      };
      world.selected = [];
      world.status = `Wrong brew: ${word} means ${meaning}. Try again.`;
      audio.fail();
    }
  };

  world.useHint = function useHint() {
    if (world.screen !== 'play' || world.brewResult) return;
    if (world.hintsLeft <= 0) {
      world.feedback = { kind: 'info', text: 'No hints left this shift.', detail: '' };
      return;
    }
    // A hint drops the next correct morpheme you have not picked yet into
    // the cauldron (or, if all are picked, reveals the word's first letter).
    const missing = world.entry.parts.filter((p) => !world.selected.some((i) => world.rack[i].t === p.t));
    world.hintsLeft -= 1;
    if (missing.length === 0) {
      world.feedback = { kind: 'info', text: `Hint: the word starts with "${answerWord(world.entry)[0].toUpperCase()}".`, detail: '' };
    } else {
      const next = missing[0];
      const idx = world.rack.findIndex((r, i) => r.t === next.t && !world.selected.includes(i));
      if (idx !== -1 && world.selected.length < 3) {
        world.selected.push(idx);
        world.feedback = { kind: 'info', text: `Hint: "${next.t}" belongs in this word — it means "${next.g}".`, detail: '' };
      } else {
        world.feedback = { kind: 'info', text: `Hint: one of the missing pieces means "${next.g}".`, detail: '' };
      }
    }
    audio.hint();
  };

  world.togglePause = function togglePause() {
    if (world.screen === 'play') { world.screen = 'paused'; world.status = 'Paused.'; }
    else if (world.screen === 'paused') { world.screen = 'play'; world.status = 'Back to brewing.'; }
  };

  world.restart = function restart() {
    world.newGame();
  };

  world.toStart = function toStart() {
    world.screen = 'start';
    world.status = 'Title screen.';
  };

  world.endGame = function endGame() {
    world.screen = 'end';
    world.brewResult = null;
    world.feedback = null;
    world.status = `Shift over. Score ${world.score}, rank ${rankForScore(world.score)}.`;
    audio.fanfare();
  };

  world.advance = function advance() {
    if (world.round >= CONFIG.roundsPerGame) world.endGame();
    else world.startRound(world.round);
  };

  world.update = function update(dtMs) {
    if (world.screen !== 'play') return;
    world.elapsedMs += dtMs;
    if (world.brewResult) {
      if (!world.resultHold) {
        world.resultMs -= dtMs;
        if (world.resultMs <= 0) world.advance();
      }
      return;
    }
    if (world.feedback && world.feedback.kind === 'timeout') {
      world.resultMs -= dtMs;
      if (world.resultMs <= 0) world.advance();
      return;
    }
    const before = Math.ceil(world.timeLeft);
    world.timeLeft -= dtMs / 1000;
    if (world.timeLeft <= 5.5 && Math.ceil(world.timeLeft) !== before && world.timeLeft > 0) audio.tick();
    if (world.timeLeft <= 0) {
      world.timeLeft = 0;
      world.streak = 0;
      world.feedback = {
        kind: 'timeout',
        text: `Time's up! The word was ${answerWord(world.entry).toUpperCase()} — ${glossOf(world.entry.parts)}.`,
        detail: '',
      };
      world.resultMs = CONFIG.timeoutHoldMs;
      world.status = `Time up. The word was ${answerWord(world.entry)}.`;
      audio.timeout();
    }
  };

  return world;
}

function buildRack(entry, rng) {
  const answerTexts = new Set(entry.parts.map((p) => p.t));
  const tiles = entry.parts.map((p) => ({ t: p.t, g: p.g, answer: true }));
  const decoyPool = DECOYS.filter((d) => !answerTexts.has(d.t));
  shuffleInPlace(decoyPool, rng);
  const need = CONFIG.rackSize - tiles.length;
  for (let i = 0; i < need; i++) {
    const d = decoyPool[i % decoyPool.length];
    tiles.push({ t: d.t, g: d.g, answer: false });
  }
  shuffleInPlace(tiles, rng);
  return tiles;
}
