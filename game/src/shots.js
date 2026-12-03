// Screenshot presets: ?shot=start|play|brew|end&seed=N stages a fixed scene
// and sets window.__shotReady once it has been drawn, so the screenshot
// runner knows the frame is ready. The play/brew/end presets use a fixed
// seed so the staged scenes are reproducible.
import { CONFIG, rankForScore } from './config.js';
import { answerWord, glossOf } from './words.js';

export function applyShot(world, params) {
  const shot = params.get('shot');
  if (!shot) return false;
  if (shot === 'start') {
    world.screen = 'start';
  } else if (shot === 'play') {
    world.newGame();
    // Stage a round in progress: one correct tile already in the cauldron.
    const idx = world.rack.findIndex((r) => r.t === world.entry.parts[0].t);
    if (idx !== -1) world.selected.push(idx);
    world.timeLeft = 31;
    world.feedback = { kind: 'info', text: 'One piece in the cauldron — find the rest.', detail: '' };
  } else if (shot === 'brew') {
    world.newGame();
    const indices = world.entry.parts.map((p) => world.rack.findIndex((r) => r.t === p.t));
    world.selected = indices;
    world.brew();
    world.resultHold = true; // freeze the breakdown on screen
  } else if (shot === 'end') {
    world.newGame();
    world.score = 2840;
    world.correctCount = 8;
    world.wrongCount = 6;
    world.bestStreak = 5;
    world.streak = 3;
    world.hintsLeft = 1;
    world.round = CONFIG.roundsPerGame;
    world.screen = 'end';
    world.status = `Shift over. Score 2840, rank ${rankForScore(2840)}.`;
  }
  return true;
}

export { answerWord, glossOf };
