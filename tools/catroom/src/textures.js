// Canvas-drawn textures for the cat room: no image files, so the room loads fast and works offline.
import * as THREE from 'three';

export function canvasTex(w, h, draw, { repeat } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  t._canvas = c; t._g = g;
  return t;
}
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

export const floorTex = () => canvasTex(1024, 1024, (g, w, h) => {
  const cols = ['#E9B583', '#E3AA76', '#EDBD8D', '#DFA36F', '#E6B07D'];
  const n = 8, pw = w / n;
  for (let i = 0; i < n; i++) {
    let y = -rnd() * 300;
    while (y < h) {
      const L = 260 + rnd() * 300; g.fillStyle = cols[Math.floor(rnd() * cols.length)];
      g.fillRect(i * pw, y, pw, L);
      g.strokeStyle = 'rgba(150,90,50,.08)'; g.lineWidth = 2;
      for (let k = 0; k < 4; k++) { g.beginPath(); const x0 = i * pw + 10 + rnd() * (pw - 20); g.moveTo(x0, y + 10); g.bezierCurveTo(x0 + 8, y + L * 0.3, x0 - 8, y + L * 0.6, x0 + 4, y + L - 10); g.stroke(); }
      g.fillStyle = 'rgba(120,70,35,.35)'; g.fillRect(i * pw, y, pw, 3);
      y += L;
    }
    g.fillStyle = 'rgba(120,70,35,.3)'; g.fillRect(i * pw, 0, 3, h);
  }
});

export const wallpaperTex = (base, dot, wains, wainsLine) => canvasTex(1024, 768, (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  const top = h * 0.70;
  g.fillStyle = dot;
  for (let y = 32; y < top - 10; y += 64) for (let x = ((y - 32) / 64) % 2 ? 0 : 32; x < w; x += 64) {
    g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill();
  }
  g.fillStyle = wains; g.fillRect(0, top, w, h - top);
  g.fillStyle = wainsLine; g.fillRect(0, top, w, 10);
  g.globalAlpha = 0.5; for (let x = 0; x < w; x += 64) g.fillRect(x, top + 18, 4, h - top - 18); g.globalAlpha = 1;
});

export const stripeTex = (a, b) => canvasTex(1024, 768, (g, w, h) => {
  g.fillStyle = a; g.fillRect(0, 0, w, h);
  g.fillStyle = b; for (let x = 0; x < w; x += 64) g.fillRect(x, 0, 28, h * 0.7);
  const top = h * 0.70; g.fillStyle = '#FFFFFF'; g.globalAlpha = .55; g.fillRect(0, top, w, h - top); g.globalAlpha = 1;
  g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(0, top, w, 10);
});

export const rugTex = () => canvasTex(512, 512, (g, w, h) => {
  const cs = ['#FF8FB1', '#FFC93C', '#FF9F59', '#7FD1C1', '#FFF3E4', '#FF8FB1', '#FFC93C'];
  for (let i = 0; i < cs.length; i++) { g.fillStyle = cs[i]; g.beginPath(); g.arc(w / 2, h / 2, w / 2 - i * 34, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.setLineDash([6, 10]); g.lineWidth = 3;
  for (let r = 40; r < w / 2; r += 34) { g.beginPath(); g.arc(w / 2, h / 2, r, 0, 7); g.stroke(); }
});

export const weaveTex = () => canvasTex(256, 128, (g, w, h) => {
  g.fillStyle = '#D69A5C'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 16) for (let x = 0; x < w; x += 32) {
    const o = (y / 16) % 2 ? 16 : 0;
    g.fillStyle = '#E8B47A'; rr(g, x + o + 2, y + 2, 26, 12, 6); g.fill();
    g.fillStyle = 'rgba(120,70,30,.25)'; g.fillRect(x + o + 2, y + 12, 26, 2);
  }
}, { repeat: [3, 1] });

export const yarnTex = (col) => canvasTex(256, 128, (g, w, h) => {
  g.fillStyle = col; g.fillRect(0, 0, w, h);
  g.lineWidth = 3;
  for (let k = 0; k < 3; k++) {
    g.strokeStyle = k === 1 ? 'rgba(255,255,255,.35)' : 'rgba(0,0,0,.13)';
    for (let i = -h; i < w + h; i += 10) { g.beginPath(); g.moveTo(i + k * 3, 0); g.bezierCurveTo(i + 20, h * 0.4, i - 20, h * 0.6, i + (k - 1) * 30, h); g.stroke(); }
  }
});

export const cardboardTex = () => canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#D9A467'; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(160,100,40,.18)'; for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 2);
  g.fillStyle = '#E9C9A0'; g.fillRect(w * 0.42, 0, w * 0.16, h);
  g.fillStyle = '#B9763A'; g.font = 'bold 44px Nunito, sans-serif'; g.textAlign = 'center'; g.globalAlpha = .7;
  g.fillText('NEKO', w / 2, h * 0.68); g.globalAlpha = 1;
  // paw
  g.fillStyle = '#C0784A'; g.beginPath(); g.ellipse(w * 0.5, h * 0.33, 16, 13, 0, 0, 7); g.fill();
  [[-22, -18], [-8, -30], [8, -30], [22, -18]].forEach(([x, y]) => { g.beginPath(); g.ellipse(w * 0.5 + x, h * 0.33 + y, 6, 8, 0, 0, 7); g.fill(); });
});

export const bookSpineTex = (col, band) => canvasTex(64, 256, (g, w, h) => {
  g.fillStyle = col; g.fillRect(0, 0, w, h);
  g.fillStyle = band; g.fillRect(0, 26, w, 14); g.fillRect(0, h - 40, w, 14);
  g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(14, 80, w - 28, 6); g.fillRect(18, 96, w - 36, 6);
});

export const clockFaceTex = () => canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#FFFDF8'; g.beginPath(); g.arc(w / 2, h / 2, w / 2, 0, 7); g.fill();
  g.fillStyle = '#3A2A20'; g.font = 'bold 30px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2; g.fillText(i % 3 ? '·' : String(i), w / 2 + Math.sin(a) * 98, h / 2 - Math.cos(a) * 98); }
  g.fillStyle = '#F07A1F'; g.beginPath(); g.ellipse(w / 2, h * 0.68, 12, 9, 0, 0, 7); g.fill();
  [[-13, -11], [-5, -17], [5, -17], [13, -11]].forEach(([x, y]) => { g.beginPath(); g.arc(w / 2 + x, h * 0.68 + y, 4.5, 0, 7); g.fill(); });
});

export const pictureTex = (kind) => canvasTex(256, 320, (g, w, h) => {
  if (kind === 0) { // fish on blue
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8FD3FF'); gr.addColorStop(1, '#3BA8F5'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,.5)'; [[60, 80, 10], [190, 60, 7], [170, 250, 12], [70, 260, 6]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
    g.fillStyle = '#FF9F59'; g.beginPath(); g.ellipse(128, 165, 70, 42, 0, 0, 7); g.fill();
    g.beginPath(); g.moveTo(190, 165); g.lineTo(235, 130); g.lineTo(235, 200); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(90, 155, 12, 0, 7); g.fill(); g.fillStyle = '#3A2A20'; g.beginPath(); g.arc(88, 155, 6, 0, 7); g.fill();
    g.strokeStyle = '#FFC93C'; g.lineWidth = 8; [130, 160].forEach(x => { g.beginPath(); g.arc(x, 165, 34, -0.9, 0.9); g.stroke(); });
  } else if (kind === 1) { // sunny hills
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#FFE2A8'); gr.addColorStop(1, '#FFB3A1'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#FFC93C'; g.beginPath(); g.arc(170, 110, 42, 0, 7); g.fill();
    g.fillStyle = '#7FD1A1'; g.beginPath(); g.ellipse(60, 300, 170, 110, 0, 0, 7); g.fill();
    g.fillStyle = '#4FB58A'; g.beginPath(); g.ellipse(220, 320, 150, 100, 0, 0, 7); g.fill();
  } else if (kind === 2) { // cat silhouette with heart
    g.fillStyle = '#FFD6E5'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#FF6FA8'; g.beginPath(); g.moveTo(128, 120); g.bezierCurveTo(128, 80, 70, 80, 70, 120); g.bezierCurveTo(70, 160, 128, 180, 128, 200); g.bezierCurveTo(128, 180, 186, 160, 186, 120); g.bezierCurveTo(186, 80, 128, 80, 128, 120); g.fill();
    g.fillStyle = '#3A2A20'; g.beginPath(); g.ellipse(128, 270, 46, 40, 0, 0, 7); g.fill(); g.beginPath(); g.arc(128, 222, 30, 0, 7); g.fill();
    g.beginPath(); g.moveTo(102, 210); g.lineTo(104, 180); g.lineTo(122, 198); g.fill(); g.beginPath(); g.moveTo(154, 210); g.lineTo(152, 180); g.lineTo(134, 198); g.fill();
  } else { // polyneco letters
    g.fillStyle = '#C9B6FF'; g.fillRect(0, 0, w, h);
    const L = [['あ', '#FF6FA8'], ['A', '#FFC93C'], ['ñ', '#34C77B'], ['ع', '#3BA8F5']];
    g.font = 'bold 84px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    L.forEach(([s, c], i) => { g.fillStyle = c; g.fillText(s, 72 + (i % 2) * 112, 100 + Math.floor(i / 2) * 130); });
  }
});

export const skyTex = (mode) => canvasTex(256, 256, (g, w, h) => {
  const S = { day: ['#7CC8FF', '#CDEBFF'], evening: ['#FF9A76', '#FFD39A'], night: ['#1D2350', '#3B3F7A'] }[mode];
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, S[0]); gr.addColorStop(1, S[1]); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  if (mode === 'night') {
    g.fillStyle = '#FFF6D6'; for (let i = 0; i < 40; i++) { g.globalAlpha = 0.4 + rnd() * 0.6; g.beginPath(); g.arc(rnd() * w, rnd() * h * 0.8, rnd() * 1.8 + 0.5, 0, 7); g.fill(); }
    g.globalAlpha = 1; g.fillStyle = '#FFF3C4'; g.beginPath(); g.arc(190, 60, 24, 0, 7); g.fill();
    g.fillStyle = S[0]; g.beginPath(); g.arc(200, 54, 21, 0, 7); g.fill();
  } else {
    g.fillStyle = mode === 'day' ? '#FFF1A8' : '#FFE08A'; g.beginPath(); g.arc(196, mode === 'day' ? 62 : 190, 26, 0, 7); g.fill();
  }
  // far city/hills
  g.fillStyle = mode === 'night' ? '#2A2F66' : mode === 'evening' ? '#E98A7A' : '#9ED8B5';
  g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 32) g.lineTo(x, h - 40 - 24 * Math.sin(x * 0.03) - (x % 64 ? 8 : 0)); g.lineTo(w, h); g.fill();
  if (mode === 'night') { g.fillStyle = '#FFD86B'; for (let i = 0; i < 10; i++) g.fillRect(rnd() * w, h - 30 + rnd() * 20, 4, 5); }
});

export const cloudTex = () => {
  const t = canvasTex(512, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.92)';
    const cloud = (x, y, s) => { [[0, 0, 26], [24, -10, 30], [52, 0, 24], [26, 8, 26]].forEach(([dx, dy, r]) => { g.beginPath(); g.arc(x + dx * s, y + dy * s, r * s, 0, 7); g.fill(); }); };
    cloud(40, 70, 1); cloud(300, 120, 0.8); cloud(170, 40, 0.6); cloud(420, 60, 0.9);
  });
  t.wrapS = THREE.RepeatWrapping; return t;
};

export const spriteTex = (kind) => canvasTex(128, 128, (g, w, h) => {
  g.clearRect(0, 0, w, h);
  if (kind === 'heart') {
    g.fillStyle = '#FF5C8A'; g.beginPath(); g.moveTo(64, 40); g.bezierCurveTo(64, 14, 18, 14, 18, 48); g.bezierCurveTo(18, 78, 64, 96, 64, 112); g.bezierCurveTo(64, 96, 110, 78, 110, 48); g.bezierCurveTo(110, 14, 64, 14, 64, 40); g.fill();
    g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(40, 44, 9, 6, -0.6, 0, 7); g.fill();
  } else if (kind === 'note' || kind === 'note2') {
    g.fillStyle = kind === 'note' ? '#9B7BF7' : '#3BA8F5'; g.strokeStyle = g.fillStyle; g.lineWidth = 9; g.lineCap = 'round';
    g.beginPath(); g.ellipse(46, 92, 17, 13, -0.4, 0, 7); g.fill();
    g.beginPath(); g.moveTo(61, 88); g.lineTo(61, 22); g.stroke();
    if (kind === 'note') { g.beginPath(); g.moveTo(61, 22); g.quadraticCurveTo(86, 34, 92, 60); g.stroke(); }
    else { g.beginPath(); g.ellipse(96, 84, 17, 13, -0.4, 0, 7); g.fill(); g.beginPath(); g.moveTo(111, 80); g.lineTo(111, 16); g.stroke(); g.beginPath(); g.moveTo(61, 24); g.lineTo(111, 16); g.stroke(); }
  } else if (kind === 'star') {
    g.fillStyle = '#FFC93C'; g.beginPath();
    for (let i = 0; i < 10; i++) { const r = i % 2 ? 22 : 54, a = i / 10 * Math.PI * 2 - Math.PI / 2; g.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); }
    g.fill();
  } else if (kind === 'fish') {
    g.fillStyle = '#3BA8F5'; g.beginPath(); g.ellipse(56, 64, 36, 22, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(88, 64); g.lineTo(116, 42); g.lineTo(116, 86); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(38, 58, 7, 0, 7); g.fill();
  } else if (kind === 'zz') {
    g.fillStyle = '#9B7BF7'; g.font = 'bold 72px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('z', 64, 64);
  } else if (kind === 'q') {
    g.fillStyle = '#F07A1F'; g.font = 'bold 84px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', 64, 68);
  } else if (kind === 'shadow') {
    const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(70,35,15,.45)'); gr.addColorStop(1, 'rgba(70,35,15,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }
});
