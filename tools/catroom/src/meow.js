// Neko's meow, shared by the 3D room and the rest of the app (build: splice.py copies it into app/index.html).
// A kitten "mi-aow": a soft glottal pulse with a rising then falling pitch, shaped by moving
// vowel formants (i to a to u), a nasal "m" at the start, a little breath, and lips closing at the end.
// nekoMeow(ctx, dest, kind, gain) plays it now and returns how long it lasts, in seconds.
export function nekoMeow(c, dest, kind = 'normal', gain = 1) {
  const K = {
    // f0 Hz: start, peak, end · length s · vowel path · loudness
    normal: { f: [560, 830, 520], d: 0.62, v: 'iau', g: 1 },
    short: { f: [700, 900, 700], d: 0.3, v: 'ia', g: 0.85 },
    long: { f: [520, 780, 430], d: 0.98, v: 'iau', g: 1 },
    happy: { f: [640, 980, 760], d: 0.42, v: 'ia', g: 0.95, trill: true },
    sad: { f: [600, 650, 380], d: 0.95, v: 'iu', g: 0.85 },
    ask: { f: [520, 600, 860], d: 0.5, v: 'ai', g: 0.9 }
  }[kind] || null;
  const k = K || { f: [560, 830, 520], d: 0.62, v: 'iau', g: 1 };
  const r = 0.94 + Math.random() * 0.12, d = k.d * (0.9 + Math.random() * 0.2);
  const t = c.currentTime + 0.012, end = t + d;

  // glottal source: harmonics falling off gently (rounder than a sawtooth)
  if (!c.__nekoWave) {
    const n = 40, re = new Float32Array(n), im = new Float32Array(n);
    for (let h = 1; h < n; h++) im[h] = Math.pow(h, -1.25) * (h % 2 ? 1 : 0.8);
    c.__nekoWave = c.createPeriodicWave(re, im);
  }
  const o = c.createOscillator(); o.setPeriodicWave(c.__nekoWave);
  const f = o.frequency, [a0, a1, a2] = k.f.map(x => x * r);
  f.setValueAtTime(a0 * 0.92, t);
  if (k.trill) { // "brr-mew": a few quick pitch flutters first
    for (let i = 0; i < 4; i++) { f.linearRampToValueAtTime(a0 * (i % 2 ? 0.9 : 1.08), t + 0.025 * (i + 1)); }
  }
  f.linearRampToValueAtTime(a1, t + d * 0.32);
  f.linearRampToValueAtTime(a1 * 0.96, t + d * 0.55);
  f.exponentialRampToValueAtTime(a2, end);
  const vib = c.createOscillator(), vg = c.createGain(); vib.frequency.value = 5.2 + Math.random(); vg.gain.value = a1 * 0.012;
  vib.connect(vg).connect(f);

  // a little breath noise riding on the voice
  let nb = c.__nekoNoise;
  if (!nb) { nb = c.createBuffer(1, c.sampleRate, c.sampleRate); const dd = nb.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = Math.random() * 2 - 1; c.__nekoNoise = nb; }
  const ns = c.createBufferSource(); ns.buffer = nb; ns.loop = true;
  const nh = c.createBiquadFilter(); nh.type = 'bandpass'; nh.frequency.value = 3800; nh.Q.value = 0.8;
  const ng = c.createGain(); ng.gain.value = 0.05; ns.connect(nh).connect(ng);

  // vowel formants (F1, F2, F3) for a small cat mouth
  const V = { i: [520, 2700, 3700], a: [1050, 1750, 3300], u: [620, 1150, 3000] };
  const path = k.v.split('').map(x => V[x]);
  const mix = c.createGain(); mix.gain.value = 1;
  [[0, 1.0, 7], [1, 0.62, 10], [2, 0.22, 12]].forEach(([fi, g, q]) => {
    const b = c.createBiquadFilter(); b.type = 'bandpass'; b.Q.value = q;
    b.frequency.setValueAtTime(path[0][fi], t);
    path.forEach((p, i) => { if (i) b.frequency.linearRampToValueAtTime(p[fi], t + d * (i === path.length - 1 ? 0.92 : 0.38)); });
    const gg = c.createGain(); gg.gain.value = g * 2.4;
    o.connect(b).connect(gg).connect(mix);
    if (fi === 2) ng.connect(b);
  });
  // a touch of the raw voice so it is not too thin
  const dry = c.createGain(); dry.gain.value = 0.06; o.connect(dry).connect(mix);

  // the mouth: closed "m" at the start (low-pass opens), closing again at the end
  const lips = c.createBiquadFilter(); lips.type = 'lowpass'; lips.Q.value = 0.7;
  lips.frequency.setValueAtTime(700, t);
  lips.frequency.exponentialRampToValueAtTime(7000, t + Math.min(0.09, d * 0.2));
  lips.frequency.setValueAtTime(7000, t + d * 0.7);
  lips.frequency.exponentialRampToValueAtTime(k.v.endsWith('u') ? 1100 : 2600, end);

  const env = c.createGain(), pk = 0.32 * k.g * gain;
  env.gain.setValueAtTime(0.0001, t);
  env.gain.exponentialRampToValueAtTime(pk * 0.55, t + 0.04);
  env.gain.linearRampToValueAtTime(pk, t + d * 0.3);
  env.gain.linearRampToValueAtTime(pk * 0.8, t + d * 0.7);
  env.gain.exponentialRampToValueAtTime(0.0001, end);
  // a soft room so it does not sound dry
  const dl = c.createDelay(0.2); dl.delayTime.value = 0.045; const fb = c.createGain(); fb.gain.value = 0.18;
  const wet = c.createGain(); wet.gain.value = 0.16;
  mix.connect(lips).connect(env); env.connect(dest); env.connect(dl); dl.connect(fb).connect(dl); dl.connect(wet).connect(dest);

  o.start(t); vib.start(t); ns.start(t);
  const stop = end + 0.05; o.stop(stop); vib.stop(stop); ns.stop(stop);
  setTimeout(() => { try { wet.disconnect(); dl.disconnect(); fb.disconnect(); } catch (e) {} }, (d + 0.8) * 1000);
  return d;
}
