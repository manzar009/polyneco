// Polyneco Cat Section: every sound is synthesized with Web Audio (no audio files).
// meow, purr, crunch, thud, pop, and a small lo-fi radio song with a beat clock for the visuals.

export class CatAudio {
  constructor() { this.ctx = null; this.on = true; this.music = null; }
  get c() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.master = this.ctx.createGain(); this.master.gain.value = 0.9;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  }
  noiseBuf() {
    const c = this.c; if (this._nb) return this._nb;
    const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return (this._nb = b);
  }
  // a cat "mi-aow": sawtooth through two moving formants, with a little vibrato
  meow(kind = 'normal') {
    const c = this.c; if (!c || !this.on) return 0.6;
    const t = c.currentTime + 0.01;
    const v = { normal: [1, 0.62], short: [1.15, 0.32], long: [0.92, 0.95], happy: [1.25, 0.45], sad: [0.85, 0.9] }[kind] || [1, 0.62];
    const p = v[0] * (0.92 + Math.random() * 0.16), dur = v[1] * (0.9 + Math.random() * 0.2);
    const o = c.createOscillator(); o.type = 'sawtooth';
    const f = o.frequency;
    f.setValueAtTime(520 * p, t);
    f.linearRampToValueAtTime(820 * p, t + dur * 0.22);
    f.linearRampToValueAtTime(760 * p, t + dur * 0.55);
    f.exponentialRampToValueAtTime((kind === 'sad' ? 380 : 470) * p, t + dur);
    const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 6.5; lg.gain.value = 14 * p;
    lfo.connect(lg).connect(f);
    const mk = (f0, f1, f2, q, g) => {
      const b = c.createBiquadFilter(); b.type = 'bandpass'; b.Q.value = q;
      b.frequency.setValueAtTime(f0, t); b.frequency.linearRampToValueAtTime(f1, t + dur * 0.35); b.frequency.linearRampToValueAtTime(f2, t + dur);
      const gg = c.createGain(); gg.gain.value = g; o.connect(b).connect(gg); return gg;
    };
    const env = c.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(0.5, t + 0.05);
    env.gain.setValueAtTime(0.5, t + dur * 0.6);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    mk(500, 950, 620, 5, 1.2).connect(env);
    mk(2300, 1500, 1000, 7, 0.7).connect(env);
    mk(3200, 2600, 2400, 9, 0.25).connect(env);
    env.connect(this.master);
    o.start(t); lfo.start(t); o.stop(t + dur + 0.05); lfo.stop(t + dur + 0.05);
    return dur;
  }
  purr(sec = 1.6) {
    const c = this.c; if (!c || !this.on) return;
    const t = c.currentTime + 0.01;
    const n = c.createBufferSource(); n.buffer = this.noiseBuf(); n.loop = true;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 260;
    const am = c.createGain(); am.gain.value = 0;
    const lfo = c.createOscillator(); lfo.frequency.value = 26; const lg = c.createGain(); lg.gain.value = 0.5;
    lfo.connect(lg).connect(am.gain);
    const env = c.createGain();
    env.gain.setValueAtTime(0.0001, t); env.gain.exponentialRampToValueAtTime(0.9, t + 0.25);
    env.gain.setValueAtTime(0.9, t + sec - 0.35); env.gain.exponentialRampToValueAtTime(0.0001, t + sec);
    n.connect(lp).connect(am).connect(env).connect(this.master);
    n.start(t); lfo.start(t); n.stop(t + sec); lfo.stop(t + sec);
  }
  crunch() {
    const c = this.c; if (!c || !this.on) return;
    const t = c.currentTime;
    for (let i = 0; i < 3; i++) {
      const n = c.createBufferSource(); n.buffer = this.noiseBuf();
      const b = c.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = 1500 + Math.random() * 1800; b.Q.value = 1.2;
      const g = c.createGain(), t0 = t + i * 0.055 + Math.random() * 0.02;
      g.gain.setValueAtTime(0.35, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.05);
      n.connect(b).connect(g).connect(this.master); n.start(t0, Math.random()); n.stop(t0 + 0.06);
    }
  }
  tone(f, d = 0.12, type = 'sine', v = 0.15, delay = 0, f2 = 0) {
    const c = this.c; if (!c || !this.on) return;
    const t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0008, t + d);
    o.connect(g).connect(this.master); o.start(t); o.stop(t + d + 0.02);
  }
  thud() { this.tone(160, 0.14, 'sine', 0.22, 0, 55); }
  pop() { this.tone(420, 0.09, 'sine', 0.16, 0, 900); this.tone(900, 0.08, 'triangle', 0.06, 0.05); }
  boing() { this.tone(220, 0.25, 'triangle', 0.12, 0, 520); }
  click() { this.tone(1400, 0.03, 'square', 0.05); }
  chime() { [880, 1320, 1760].forEach((f, i) => this.tone(f, 0.5, 'sine', 0.08, i * 0.09)); }
  sparkle() { [1320, 1760, 2093, 2637].forEach((f, i) => this.tone(f, 0.16, 'sine', 0.05, i * 0.05)); }

  // ---------- radio: a gentle lo-fi loop, 88 BPM ----------
  get musicOn() { return !!this.music; }
  startMusic() {
    const c = this.c; if (!c || this.music) return;
    const bus = c.createGain(); bus.gain.value = 0.0001; bus.gain.exponentialRampToValueAtTime(0.42, c.currentTime + 0.6);
    const warm = c.createBiquadFilter(); warm.type = 'lowpass'; warm.frequency.value = 3200;
    bus.connect(warm).connect(this.master);
    const dl = c.createDelay(1); dl.delayTime.value = 60 / 88 * 0.75; const fb = c.createGain(); fb.gain.value = 0.28;
    const dw = c.createGain(); dw.gain.value = 0.3; dl.connect(fb).connect(dl); dl.connect(dw).connect(bus);
    // vinyl crackle
    const cr = c.createBufferSource(); cr.buffer = this.noiseBuf(); cr.loop = true;
    const crf = c.createBiquadFilter(); crf.type = 'highpass'; crf.frequency.value = 4000;
    const crg = c.createGain(); crg.gain.value = 0.012; cr.connect(crf).connect(crg).connect(bus); cr.start();
    const bpm = 88, sp = 60 / bpm / 2; // eighth notes
    const N = (m) => 440 * Math.pow(2, (m - 69) / 12);
    const chords = [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]]; // Fmaj7 Em7 Dm7 Cmaj7
    const roots = [41, 40, 38, 36];
    const scale = [72, 74, 76, 79, 81, 84, 86];
    const m = { bus, dl, cr, step: 0, next: c.currentTime + 0.12, t0: c.currentTime + 0.12, bpm, sp, timer: 0, mel: 3 };
    const note = (t, f, d, type, v, dest = bus) => {
      const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g).connect(dest); o.start(t); o.stop(t + d + 0.05);
    };
    const drum = (t, kind) => {
      if (kind === 'k') { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.18); g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.3); o.connect(g).connect(bus); o.start(t); o.stop(t + 0.32); return; }
      const n = c.createBufferSource(); n.buffer = this.noiseBuf(); const f = c.createBiquadFilter(), g = c.createGain();
      if (kind === 's') { f.type = 'bandpass'; f.frequency.value = 1900; f.Q.value = 0.8; g.gain.setValueAtTime(0.35, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.16); }
      else { f.type = 'highpass'; f.frequency.value = 7500; g.gain.setValueAtTime(0.07, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.04); }
      n.connect(f).connect(g).connect(bus); n.start(t, Math.random()); n.stop(t + 0.2);
    };
    const tick = () => {
      while (m.next < c.currentTime + 0.15) {
        const s = m.step, t = m.next, bar = Math.floor(s / 8) % 4, e = s % 8;
        if (e === 0) chords[bar].forEach((n, i) => { note(t + i * 0.018, N(n), 2.6, 'triangle', 0.05); note(t + i * 0.018, N(n) * 1.003, 2.2, 'sine', 0.05); });
        if (e === 0 || e === 5) note(t, N(roots[bar]), 0.6, 'sine', 0.32);
        if (e === 0 || e === 3 && Math.random() < 0.4 || e === 4 && bar % 2) drum(t, 'k');
        if (e === 2 || e === 6) drum(t, 's');
        drum(t + (e % 2 ? sp * 0.12 : 0), 'h');
        if (Math.random() < (e % 2 ? 0.25 : 0.5)) {
          m.mel = Math.max(0, Math.min(scale.length - 1, m.mel + [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)]));
          const f = N(scale[m.mel]); note(t, f, 0.5, 'sine', 0.09); note(t, f * 2, 0.25, 'triangle', 0.015);
          const g = c.createGain(); g.gain.value = 0.5; const o = c.createOscillator(); o.type = 'sine'; o.frequency.value = f;
          const eg = c.createGain(); eg.gain.setValueAtTime(0.04, t); eg.gain.exponentialRampToValueAtTime(0.0001, t + 0.35); o.connect(eg).connect(m.dl); o.start(t); o.stop(t + 0.4);
        }
        m.step++; m.next += sp;
      }
    };
    tick(); m.timer = setInterval(tick, 30);
    this.music = m;
  }
  stopMusic() {
    const m = this.music; if (!m) return; this.music = null;
    clearInterval(m.timer);
    const c = this.ctx, t = c.currentTime;
    m.bus.gain.cancelScheduledValues(t); m.bus.gain.setValueAtTime(m.bus.gain.value, t); m.bus.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
    setTimeout(() => { try { m.cr.stop(); m.bus.disconnect(); } catch (e) {} }, 600);
  }
  // beat phase 0..1 within the current quarter note, and the beat index
  beat() {
    const m = this.music; if (!m || !this.ctx) return null;
    const q = 60 / m.bpm, x = (this.ctx.currentTime - m.t0) / q;
    return x < 0 ? null : { i: Math.floor(x), p: x - Math.floor(x) };
  }
  dispose() { this.stopMusic(); }
}
