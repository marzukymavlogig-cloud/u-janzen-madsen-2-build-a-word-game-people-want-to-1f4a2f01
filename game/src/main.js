// Entry point: canvas setup, fixed-timestep game loop, shot presets.
import { CONFIG } from './config.js';
import { createWorld } from './world.js';
import { draw } from './render.js';
import { attachInput } from './input.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const params = new URLSearchParams(window.location.search);
const seedParam = params.get('seed');
const seed = seedParam !== null ? (Number(seedParam) >>> 0 || 1) : ((Math.random() * 0xffffffff) >>> 0);

const world = createWorld(seed);
world.showHowto = true;
attachInput(canvas, world);

function resize() {
  const scale = Math.min(window.innerWidth / CONFIG.canvasWidth, window.innerHeight / CONFIG.canvasHeight);
  canvas.width = CONFIG.canvasWidth;
  canvas.height = CONFIG.canvasHeight;
  canvas.style.width = `${Math.floor(CONFIG.canvasWidth * scale)}px`;
  canvas.style.height = `${Math.floor(CONFIG.canvasHeight * scale)}px`;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}
window.addEventListener('resize', resize);
resize();

let shotApplied = false;
let shotReady = false;
let last = performance.now();

function frame(now) {
  const dt = Math.min(100, now - last);
  last = now;
  world.update(dt);
  draw(ctx, world, now);
  if (!shotApplied) {
    shotApplied = true;
    applyShot(world, params);
    draw(ctx, world, now);
    // One more frame so the staged scene is fully painted.
    requestAnimationFrame(() => {
      draw(ctx, world, performance.now());
      window.__shotReady = true;
      shotReady = true;
    });
  }
  if (!shotReady && !params.get('shot')) window.__shotReady = true;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Test/debug handle (used by the play-test; harmless in play).
window.__alchemist = { world, CONFIG };
