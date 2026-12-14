// Schedule: best-fishing-game-20261213-1200, deadline 2026-12-14T12:00:00Z, final round counts the latest entry.
// Harbor sound, synthesized: gulls, cable hum, reel clicks, market bell.

export class HarborAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  wake() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
  }

  tone(freq, dur, type, gain, slideTo) {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const amp = this.ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    amp.gain.setValueAtTime(gain || 0.06, t);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(amp).connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  cast() { this.tone(620, 0.18, "sine", 0.04, 240); }
  splash() { this.tone(180, 0.22, "triangle", 0.07, 70); }
  bite() { this.tone(980, 0.09, "square", 0.035); setTimeout(() => this.tone(1240, 0.1, "square", 0.035), 90); }
  click() { this.tone(1500, 0.03, "square", 0.018); }
  strain() { this.tone(92, 0.16, "sawtooth", 0.025, 78); }
  snap() { this.tone(1400, 0.12, "sawtooth", 0.06, 180); }
  coin() { this.tone(1320, 0.08, "sine", 0.05); setTimeout(() => this.tone(1760, 0.14, "sine", 0.05), 70); }
  bell() { this.tone(784, 0.7, "sine", 0.07); this.tone(1175, 0.5, "sine", 0.035); }
  gull() { this.tone(1150, 0.28, "sine", 0.022, 760); }
  win() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => this.tone(f, 0.32, "triangle", 0.06), i * 130)); }
  lose() { [392, 330, 262].forEach((f, i) => setTimeout(() => this.tone(f, 0.34, "triangle", 0.055), i * 170)); }
}
