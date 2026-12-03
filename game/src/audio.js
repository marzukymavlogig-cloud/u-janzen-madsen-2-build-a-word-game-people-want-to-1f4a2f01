// Synthesized sound effects with WebAudio: no audio files, no network.
// Everything is a short oscillator blip; muted state lives here.
export const audio = {
  ctx: null,
  muted: false,

  ensure() {
    if (!this.ctx) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AC();
      } catch {
        this.ctx = null;
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  },

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  },

  tone(freq, durMs, type = 'sine', volume = 0.12, whenMs = 0) {
    if (this.muted) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const t0 = ctx.currentTime + whenMs / 1000;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(volume, t0);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + durMs / 1000);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + durMs / 1000 + 0.02);
  },

  pick() { this.tone(520, 90, 'triangle', 0.10); },
  unpick() { this.tone(320, 70, 'triangle', 0.08); },
  hint() { this.tone(660, 120, 'sine', 0.10); this.tone(880, 140, 'sine', 0.10, 110); },
  tick() { this.tone(980, 50, 'square', 0.04); },
  success() {
    this.tone(523, 140, 'triangle', 0.12);
    this.tone(659, 140, 'triangle', 0.12, 120);
    this.tone(784, 220, 'triangle', 0.12, 240);
  },
  fail() {
    this.tone(220, 180, 'sawtooth', 0.07);
    this.tone(160, 240, 'sawtooth', 0.07, 120);
  },
  timeout() { this.tone(440, 200, 'square', 0.07); this.tone(330, 260, 'square', 0.07, 180); },
  fanfare() {
    [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 260, 'triangle', 0.12, i * 150));
  },
};
