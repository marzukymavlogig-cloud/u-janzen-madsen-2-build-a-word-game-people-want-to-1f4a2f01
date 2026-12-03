// Canvas rendering for The Word Alchemist. All art is drawn in code: the
// alchemy-lab backdrop, flasks, the cauldron, morpheme tiles and panels.
// Every frame rebuilds world.ui, the clickable regions input.js reads.
import { CONFIG, rankForScore } from './config.js';
import { answerWord } from './words.js';

const W = CONFIG.canvasWidth;
const H = CONFIG.canvasHeight;
const INK = '#1b1030';
const PANEL = '#241a3d';
const PANEL2 = '#2e2350';
const GOLD = '#f2c14e';
const TEAL = '#4fd1c5';
const PARCH = '#f7ead0';
const PARCH_DARK = '#e8d5a8';
const TEXT = '#f4efe4';
const MUTED = '#b8aecf';
const RED = '#ff7a7a';
const GREEN = '#7be495';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const words = String(text).split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function drawButton(ctx, r, label, opts = {}) {
  const { fill = GOLD, text = INK, font = 'bold 22px system-ui, sans-serif', disabled = false } = opts;
  ctx.save();
  ctx.globalAlpha = disabled ? 0.45 : 1;
  ctx.fillStyle = fill;
  rr(ctx, r.x, r.y, r.w, r.h, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = text;
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, r.x + r.w / 2, r.y + r.h / 2 + 1);
  ctx.restore();
}

function drawBackdrop(ctx, t) {
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#241640');
  grad.addColorStop(0.6, '#17102b');
  grad.addColorStop(1, '#100a1e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
  // Drifting ember motes.
  ctx.save();
  for (let i = 0; i < 26; i++) {
    const x = (i * 137.5 + t * 0.012 * (1 + (i % 3))) % W;
    const y = (i * 211.3 + t * 0.008) % H;
    ctx.globalAlpha = 0.10 + 0.08 * Math.sin(t / 900 + i);
    ctx.fillStyle = i % 3 === 0 ? GOLD : TEAL;
    ctx.beginPath();
    ctx.arc(x, H - y, 2 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  // Shelf line with flasks, drawn once per frame.
  ctx.strokeStyle = 'rgba(242,193,78,0.25)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(60, 806);
  ctx.lineTo(1220, 806);
  ctx.stroke();
  drawFlask(ctx, 90, 806, 34, '#7be495');
  drawFlask(ctx, 150, 806, 28, '#ff7a7a');
  drawFlask(ctx, 205, 806, 36, '#4fd1c5');
  drawFlask(ctx, 1090, 806, 30, '#c792ea');
  drawFlask(ctx, 1145, 806, 34, '#f2c14e');
}

function drawFlask(ctx, x, baseY, h, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  ctx.moveTo(x - 5, baseY - h);
  ctx.lineTo(x + 5, baseY - h);
  ctx.lineTo(x + 12, baseY - 8);
  ctx.lineTo(x - 12, baseY - 8);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = 'rgba(244,239,228,0.7)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

function drawCauldron(ctx, cx, cy, r, bubbling, t) {
  ctx.save();
  // Body.
  const body = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  body.addColorStop(0, '#3a2a5e');
  body.addColorStop(1, '#1c1233');
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI, false);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.stroke();
  // Brew surface: an ellipse across the bowl's opening (y = cy).
  ctx.fillStyle = bubbling ? '#5eead4' : '#3fb8a6';
  ctx.beginPath();
  ctx.ellipse(cx, cy, r - 8, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  // Bubbles.
  if (bubbling) {
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    for (let i = 0; i < 5; i++) {
      const bx = cx - r / 2 + ((i * 37 + t * 0.05) % (r - 10));
      const by = cy - ((t * 0.03 + i * 13) % 26);
      ctx.beginPath();
      ctx.arc(bx, by, 3 + (i % 2), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Legs.
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.55, cy + r * 0.75);
  ctx.lineTo(cx - r * 0.7, cy + r + 16);
  ctx.moveTo(cx + r * 0.55, cy + r * 0.75);
  ctx.lineTo(cx + r * 0.7, cy + r + 16);
  ctx.stroke();
  ctx.restore();
}

function drawTile(ctx, x, y, w, h, tile, index, selected, hinted) {
  ctx.save();
  const isSel = selected;
  ctx.fillStyle = isSel ? GOLD : PARCH;
  rr(ctx, x, y, w, h, 14);
  ctx.fill();
  ctx.lineWidth = isSel ? 4 : 2;
  ctx.strokeStyle = isSel ? '#fff3c4' : '#8a7a55';
  ctx.stroke();
  if (hinted) {
    ctx.strokeStyle = TEAL;
    ctx.lineWidth = 3;
    ctx.setLineDash([6, 4]);
    rr(ctx, x + 3, y + 3, w - 6, h - 6, 11);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.fillStyle = '#7a6a45';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(String(index + 1), x + 10, y + 8);
  ctx.fillStyle = isSel ? '#3a2a00' : INK;
  ctx.font = 'bold 30px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const label = tile.t.length > 7 ? tile.t : tile.t;
  ctx.fillText(label, x + w / 2, y + h / 2 + 6);
  ctx.fillStyle = '#7a6a45';
  ctx.font = 'italic 15px Georgia, serif';
  ctx.fillText(`"${tile.g}"`, x + w / 2, y + h - 20);
  ctx.restore();
}

function drawTopBar(ctx, world) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.fillRect(0, 0, W, 64);
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Root & Branch', 24, 33);
  ctx.fillStyle = MUTED;
  ctx.font = '16px system-ui, sans-serif';
  ctx.fillText('— The Word Alchemist', 190, 34);
  ctx.textAlign = 'center';
  ctx.fillStyle = TEXT;
  ctx.font = 'bold 20px system-ui, sans-serif';
  ctx.fillText(`Round ${world.round} / ${CONFIG.roundsPerGame}`, 640, 33);
  ctx.textAlign = 'right';
  ctx.fillStyle = TEXT;
  ctx.fillText(`Score ${world.score}`, 1010, 26);
  ctx.fillStyle = world.streak >= 3 ? GOLD : MUTED;
  ctx.fillText(world.streak > 0 ? `Streak x${world.streak}  🔥` : 'Streak —', 1010, 50);
  // Timer bar.
  const frac = Math.max(0, world.timeLeft / CONFIG.secondsPerRound);
  ctx.fillStyle = '#3a2a5e';
  rr(ctx, 1060, 22, 150, 20, 10);
  ctx.fill();
  ctx.fillStyle = frac > 0.33 ? TEAL : RED;
  if (frac > 0) { rr(ctx, 1060, 22, 150 * frac, 20, 10); ctx.fill(); }
  ctx.fillStyle = TEXT;
  ctx.font = 'bold 16px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${Math.ceil(world.timeLeft)}s`, 1135, 33);
  ctx.restore();
}

function drawStart(ctx, world, t) {
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 84px Georgia, serif';
  ctx.fillText('Root & Branch', W / 2, 150);
  ctx.fillStyle = TEAL;
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('— THE WORD ALCHEMIST —', W / 2, 205);
  ctx.fillStyle = TEXT;
  ctx.font = '21px Georgia, serif';
  ctx.fillText('Brew real words from their roots. Read the clue, pick the morphemes,', W / 2, 252);
  ctx.fillText('and distil the exact word — before the sand runs out.', W / 2, 282);

  // How-to-play panel.
  const px = 240, py = 315, pw = 800, ph = 330;
  ctx.fillStyle = PANEL;
  rr(ctx, px, py, pw, ph, 18);
  ctx.fill();
  ctx.strokeStyle = 'rgba(242,193,78,0.5)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('How to play', px + 28, py + 38);
  const lines = [
    '• Each round gives you a definition — e.g. "fear of heights".',
    '• Your rack holds morpheme tiles: prefixes, roots and suffixes.',
    '• Click tiles (or press 1–9) to drop 2–3 of them into the cauldron,',
    '  then BREW (Enter). acro- "high" + -phobia "fear" = ACROPHOBIA.',
    '• A wrong brew still teaches you: it shows what your word would mean.',
    '• 10 rounds per shift, 45 seconds each. Fast, exact brews score more;',
    '  streaks multiply the points. H gives a hint — you get 3 per shift.',
  ];
  ctx.fillStyle = TEXT;
  ctx.font = '19px system-ui, sans-serif';
  lines.forEach((line, i) => ctx.fillText(line, px + 28, py + 76 + i * 30));
  ctx.fillStyle = MUTED;
  ctx.font = '16px system-ui, sans-serif';
  ctx.fillText('Controls:  1–9 pick tiles · Enter brew · Backspace remove · H hint · P pause · M mute · R restart', px + 28, py + 302);

  const startBtn = { x: W / 2 - 160, y: 675, w: 320, h: 64 };
  drawButton(ctx, startBtn, 'START YOUR SHIFT', { font: 'bold 26px system-ui, sans-serif' });
  ctx.fillStyle = MUTED;
  ctx.font = '17px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('or press Enter', W / 2, 765);
  world.ui = { startBtn, howtoBtn: { x: px, y: py, w: pw, h: ph } };
  ctx.restore();
}

function drawPaused(ctx, world) {
  ctx.save();
  ctx.fillStyle = 'rgba(10,6,20,0.78)';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 64px Georgia, serif';
  ctx.fillText('Paused', W / 2, 300);
  ctx.fillStyle = TEXT;
  ctx.font = '22px Georgia, serif';
  ctx.fillText('The cauldron waits. Nothing bubbles while you rest.', W / 2, 350);
  const resumeBtn = { x: W / 2 - 160, y: 420, w: 320, h: 60 };
  const quitBtn = { x: W / 2 - 160, y: 500, w: 320, h: 60 };
  drawButton(ctx, resumeBtn, 'RESUME  (P)');
  drawButton(ctx, quitBtn, 'QUIT TO TITLE', { fill: PANEL2, text: TEXT });
  world.ui = { resumeBtn, quitBtn };
  ctx.restore();
}

function drawEnd(ctx, world) {
  ctx.save();
  drawBackdrop(ctx, 0);
  ctx.textAlign = 'center';
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 56px Georgia, serif';
  ctx.fillText('Shift Complete!', W / 2, 120);
  const rank = rankForScore(world.score);
  const px = 340, py = 165, pw = 600, ph = 430;
  ctx.fillStyle = PANEL;
  rr(ctx, px, py, pw, ph, 18);
  ctx.fill();
  ctx.strokeStyle = 'rgba(242,193,78,0.5)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = TEAL;
  ctx.font = 'bold 30px Georgia, serif';
  ctx.fillText(rank, W / 2, py + 52);
  ctx.fillStyle = TEXT;
  ctx.font = 'bold 44px system-ui, sans-serif';
  ctx.fillText(`Score  ${world.score}`, W / 2, py + 118);
  ctx.font = '22px system-ui, sans-serif';
  ctx.fillStyle = MUTED;
  const total = world.correctCount + world.wrongCount;
  const accuracy = total > 0 ? Math.round((world.correctCount / total) * 100) : 0;
  const rows = [
    `Correct brews:  ${world.correctCount} / ${CONFIG.roundsPerGame}`,
    `Wrong brews:  ${world.wrongCount}`,
    `Best streak:  ${world.bestStreak}`,
    `Accuracy:  ${accuracy}%`,
    `Hints left:  ${world.hintsLeft}`,
  ];
  rows.forEach((row, i) => ctx.fillText(row, W / 2, py + 172 + i * 40));
  const againBtn = { x: W / 2 - 170, y: 640, w: 340, h: 60 };
  const titleBtn = { x: W / 2 - 170, y: 714, w: 340, h: 52 };
  drawButton(ctx, againBtn, 'BREW AGAIN  (R)');
  drawButton(ctx, titleBtn, 'BACK TO TITLE', { fill: PANEL2, text: TEXT, font: 'bold 20px system-ui, sans-serif' });
  world.ui = { againBtn, titleBtn };
  ctx.restore();
}

function drawPlay(ctx, world, t) {
  ctx.save();
  drawTopBar(ctx, world);

  // Definition panel.
  const dx = 90, dy = 92, dw = 1100, dh = 118;
  ctx.fillStyle = PANEL;
  rr(ctx, dx, dy, dw, dh, 16);
  ctx.fill();
  ctx.strokeStyle = 'rgba(79,209,197,0.45)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = TEAL;
  ctx.font = 'bold 17px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('BREW THE WORD FOR:', dx + 26, dy + 34);
  ctx.fillStyle = TEXT;
  ctx.font = 'italic bold 40px Georgia, serif';
  ctx.fillText(`"${world.entry.def}"`, dx + 26, dy + 88);

  // Cauldron with selected tiles.
  const cx = 340, cy = 320;
  drawCauldron(ctx, cx, cy, 78, world.selected.length > 0, t);
  ctx.fillStyle = MUTED;
  ctx.font = '16px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('your cauldron', cx, cy + 116);
  // Selected tiles as bubbles above the cauldron.
  const selTiles = world.selected.map((i) => world.rack[i]);
  selTiles.forEach((tile, k) => {
    const bx = 470 + k * 150;
    const by = 268 + (k % 2) * 8;
    ctx.fillStyle = GOLD;
    rr(ctx, bx, by, 132, 56, 12);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.font = 'bold 26px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tile.t, bx + 66, by + 29);
  });
  if (selTiles.length === 0) {
    ctx.fillStyle = MUTED;
    ctx.font = 'italic 20px Georgia, serif';
    ctx.fillText('pick tiles below to fill the cauldron…', 640, 300);
  }
  // Brewed word preview.
  if (selTiles.length > 0) {
    ctx.fillStyle = TEXT;
    ctx.font = 'bold 24px Georgia, serif';
    ctx.fillText(selTiles.map((s) => s.t).join('') + '  ?', 640, 380);
  }

  // Rack of tiles.
  const rackY = 470;
  const tileW = 168, tileH = 104, gap = 14;
  const rackX = (W - (CONFIG.rackSize * tileW + (CONFIG.rackSize - 1) * gap)) / 2;
  ctx.fillStyle = MUTED;
  ctx.font = 'bold 16px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('MORPHEME RACK — click or press 1–6', rackX, rackY - 12);
  const tiles = [];
  world.rack.forEach((tile, i) => {
    const x = rackX + i * (tileW + gap);
    const selected = world.selected.includes(i);
    drawTile(ctx, x, rackY, tileW, tileH, tile, i, selected, false);
    tiles.push({ x, y: rackY, w: tileW, h: tileH, index: i });
  });

  // Action buttons.
  const brewBtn = { x: 340, y: 612, w: 240, h: 62 };
  const hintBtn = { x: 610, y: 612, w: 240, h: 62 };
  const clearBtn = { x: 880, y: 612, w: 110, h: 62 };
  const pauseBtn = { x: 1010, y: 612, w: 60, h: 62 };
  const muteBtn = { x: 1090, y: 612, w: 60, h: 62 };
  drawButton(ctx, brewBtn, 'BREW  (Enter)', { font: 'bold 24px system-ui, sans-serif', disabled: world.selected.length === 0 || !!world.brewResult });
  drawButton(ctx, hintBtn, `HINT  (H) · ${world.hintsLeft} left`, { fill: TEAL, font: 'bold 20px system-ui, sans-serif', disabled: world.hintsLeft <= 0 || !!world.brewResult });
  drawButton(ctx, clearBtn, 'CLEAR', { fill: PANEL2, text: TEXT, font: 'bold 20px system-ui, sans-serif' });
  drawButton(ctx, pauseBtn, 'II', { fill: PANEL2, text: TEXT, font: 'bold 22px system-ui, sans-serif' });
  drawButton(ctx, muteBtn, '♪', { fill: PANEL2, text: TEXT, font: 'bold 22px system-ui, sans-serif' });

  // Feedback / result area.
  const fy = 706;
  ctx.textAlign = 'center';
  if (world.brewResult && world.brewResult.correct) {
    ctx.fillStyle = GREEN;
    ctx.font = 'bold 34px Georgia, serif';
    ctx.fillText(world.feedback.text, W / 2, fy);
    ctx.fillStyle = TEXT;
    ctx.font = '22px Georgia, serif';
    ctx.fillText(world.feedback.detail, W / 2, fy + 38);
    ctx.fillStyle = GOLD;
    ctx.font = 'bold 24px system-ui, sans-serif';
    ctx.fillText(`+${world.brewResult.points} points`, W / 2, fy + 76);
  } else if (world.feedback) {
    ctx.fillStyle = world.feedback.kind === 'wrong' ? RED : world.feedback.kind === 'timeout' ? GOLD : TEXT;
    ctx.font = 'bold 24px Georgia, serif';
    const lines = wrapText(ctx, world.feedback.text, 1080);
    lines.forEach((line, i) => ctx.fillText(line, W / 2, fy + i * 32));
    if (world.feedback.detail) {
      ctx.fillStyle = MUTED;
      ctx.font = '20px Georgia, serif';
      const dlines = wrapText(ctx, world.feedback.detail, 1080);
      dlines.forEach((line, i) => ctx.fillText(line, W / 2, fy + lines.length * 32 + 8 + i * 28));
    }
  } else {
    ctx.fillStyle = MUTED;
    ctx.font = 'italic 20px Georgia, serif';
    ctx.fillText('Combine 2–3 tiles that mean exactly what the clue asks for.', W / 2, fy + 10);
  }

  world.ui = { tiles, brewBtn, hintBtn, clearBtn, pauseBtn, muteBtn };
  ctx.restore();
}

export function draw(ctx, world, t) {
  ctx.save();
  ctx.clearRect(0, 0, W, H);
  drawBackdrop(ctx, t);
  if (world.screen === 'start') drawStart(ctx, world, t);
  else if (world.screen === 'play') drawPlay(ctx, world, t);
  else if (world.screen === 'paused') { drawPlay(ctx, world, t); drawPaused(ctx, world); }
  else if (world.screen === 'end') drawEnd(ctx, world);
  // Live-region status for screen readers (set by world, mirrored here).
  const statusEl = document.getElementById('status');
  if (statusEl && statusEl.textContent !== world.status) statusEl.textContent = world.status;
  ctx.restore();
}

export { answerWord };
