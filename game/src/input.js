// Keyboard and mouse input. Keyboard: 1-9 pick tiles, Enter brews, Backspace
// removes the last tile, H hint, R restart, P pause, M mute, Space/Enter
// starts from the title screen. Mouse: click tiles and on-screen buttons.
// Click regions come from world.ui, rebuilt by render every frame.
import { audio } from './audio.js';

export function attachInput(canvas, world) {
  function toLogical(event) {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(rect.width / 1280, rect.height / 860);
    const ox = (rect.width - 1280 * scale) / 2;
    const oy = (rect.height - 860 * scale) / 2;
    return {
      x: (event.clientX - rect.left - ox) / scale,
      y: (event.clientY - rect.top - oy) / scale,
    };
  }

  function inside(p, r) {
    return r && p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;
  }

  canvas.addEventListener('click', (event) => {
    audio.ensure();
    const p = toLogical(event);
    const ui = world.ui || {};
    if (world.screen === 'start') {
      if (inside(p, ui.startBtn)) world.newGame();
      else if (inside(p, ui.howtoBtn)) world.showHowto = !world.showHowto;
      return;
    }
    if (world.screen === 'end') {
      if (inside(p, ui.againBtn)) world.newGame();
      else if (inside(p, ui.titleBtn)) world.toStart();
      return;
    }
    if (world.screen === 'paused') {
      if (inside(p, ui.resumeBtn)) world.togglePause();
      else if (inside(p, ui.quitBtn)) world.toStart();
      return;
    }
    // play screen
    for (const tile of ui.tiles || []) {
      if (inside(p, tile)) { world.pickTile(tile.index); return; }
    }
    if (inside(p, ui.brewBtn)) world.brew();
    else if (inside(p, ui.hintBtn)) world.useHint();
    else if (inside(p, ui.clearBtn)) world.clearSelection();
    else if (inside(p, ui.pauseBtn)) world.togglePause();
    else if (inside(p, ui.muteBtn)) audio.toggleMute();
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key;
    if (key === 'm' || key === 'M') { audio.toggleMute(); return; }
    if (world.screen === 'start') {
      if (key === 'Enter' || key === ' ') { audio.ensure(); world.newGame(); }
      if (key === 'h' || key === 'H') world.showHowto = !world.showHowto;
      return;
    }
    if (world.screen === 'end') {
      if (key === 'r' || key === 'R' || key === 'Enter') world.newGame();
      return;
    }
    if (key === 'p' || key === 'P' || key === 'Escape') { world.togglePause(); return; }
    if (world.screen === 'paused') {
      if (key === 'r' || key === 'R') world.newGame();
      return;
    }
    if (key >= '1' && key <= '9') {
      const idx = Number(key) - 1;
      if (idx < world.rack.length) world.pickTile(idx);
    } else if (key === 'Enter') world.brew();
    else if (key === 'Backspace') { event.preventDefault(); world.removeLast(); }
    else if (key === 'h' || key === 'H') world.useHint();
    else if (key === 'r' || key === 'R') world.newGame();
    else if (key === 'c' || key === 'C') world.clearSelection();
  });
}
