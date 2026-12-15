// Polyneco · the learning path as a walk through Neko's house.
// mountHousePath(host, opts) builds a long cut-away diorama (kitchen, bedroom, garden, lobby by the stairs,
// kitchen again, laundry room, common room) that scrolls from left to right. Every room is one unit,
// every glowing paw mat is one lesson, a chest sits after lesson 3 and a story book closes each room.
// Wooden signboards at each doorway point to the next room. The app draws its HUD on top and listens
// to onEvent('station' | 'chest' | 'book' | 'locked' | 'room' | 'cat').
import * as THREE from 'three';
import { M, mesh, sph, cyl, rbox } from './room.js';
import { buildCat } from './cat.js';
import { CatAudio } from './audio.js';
import * as TX from './textures.js';

const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const V2 = (x, y) => new THREE.Vector2(x, y);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const G = (x = 0, y = 0, z = 0, p) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const tag = (o, pick, data) => { o.userData.pick = pick; if (data) o.userData.data = data; return o; };
const ease = { out: t => 1 - Math.pow(1 - t, 3), back: t => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); } };

export const RW = 5.2;          // room width (x)
const BACK = -2.2, FRONT = 1.7, WALLH = 2.6;
// the camera stands inside the house, so floors and ceilings run on past it (FF) and the lobby is two storeys tall
const FF = FRONT + 8.5, LOBBY_H = 4.6;
const DOOR_W = 1.4, DOOR_H = 2.1;
const roomKind = (units, i) => (i >= 0 && i < units.length) ? HOUSE[(units[i].room ?? i) % HOUSE.length].id : '';
export const HOUSE = [
  { id: 'kitchen', name: 'Kitchen' }, { id: 'bedroom', name: 'Bedroom' }, { id: 'garden', name: 'Garden' },
  { id: 'lobby', name: 'Lobby' }, { id: 'kitchen2', name: 'Kitchen' }, { id: 'laundry', name: 'Laundry room' },
  { id: 'common', name: 'Common room' }
];
// lesson mats inside a room (x from the room's left edge, z) and the special spots
const MATS = [[0.75, 0.5], [1.6, -0.3], [2.45, 0.55], [3.35, -0.25], [4.25, 0.45]];
const CHEST = [2.95, 1.05], BOOK = [4.55, -0.75], SIGN = [4.98, -0.78], DOOR_Z = 0.15;

// ---------------------------------------------------------------- textures
const tileTex = (a, b, n = 8) => TX.canvasTex(512, 512, (g, w, h) => {
  const s = w / n; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? a : b; g.fillRect(x * s, y * s, s, s); }
  g.strokeStyle = 'rgba(120,80,50,.10)'; g.lineWidth = 3; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, h); g.stroke(); g.beginPath(); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke(); }
});
const plankTex = (a, b) => TX.canvasTex(512, 512, (g, w, h) => {
  g.fillStyle = a; g.fillRect(0, 0, w, h); const n = 6, s = h / n;
  for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect(0, i * s, w, s - 4); g.fillStyle = 'rgba(110,60,30,.18)'; g.fillRect(0, i * s + s - 4, w, 4); const off = (i * 173) % w; g.fillRect(off, i * s, 4, s); }
  g.strokeStyle = 'rgba(110,60,30,.07)'; g.lineWidth = 2; for (let k = 0; k < 40; k++) { const y = (k * 37) % h; g.beginPath(); g.moveTo((k * 91) % w, y + 8); g.quadraticCurveTo(w / 2, y + 2, ((k * 91) % w) + 140, y + 10); g.stroke(); }
});
const grassTex = () => TX.canvasTex(512, 512, (g, w, h) => {
  g.fillStyle = '#8ED67F'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1400; i++) { const x = (i * 97) % w, y = (i * 61 + (i * i) % 37) % h; g.strokeStyle = i % 3 ? 'rgba(70,160,80,.35)' : 'rgba(200,240,170,.45)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (i % 5) - 2, y - 8); g.stroke(); }
  for (let i = 0; i < 26; i++) { g.fillStyle = ['#FFF', '#FFE27A', '#FFB3CC'][i % 3]; g.beginPath(); g.arc((i * 151) % w, (i * 233) % h, 3, 0, 7); g.fill(); }
});
const wallTex = (base, line, stripe) => TX.canvasTex(512, 512, (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  if (stripe) { g.fillStyle = line; for (let x = 0; x < w; x += 64) g.fillRect(x, 0, 26, h * 0.62); }
  else { g.fillStyle = line; for (let y = 24; y < h * 0.62; y += 64) for (let x = (y / 64 % 2) * 32 + 16; x < w; x += 64) { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); } }
  g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(0, h * 0.62, w, h * 0.38);
  g.fillStyle = 'rgba(120,70,40,.10)'; for (let x = 0; x < w; x += 56) g.fillRect(x, h * 0.62, 3, h * 0.38);
  g.fillStyle = '#FFF6EC'; g.fillRect(0, h * 0.62 - 8, w, 10);
});
const backsplash = () => TX.canvasTex(512, 256, (g, w, h) => {
  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h); g.strokeStyle = '#D7ECF2'; g.lineWidth = 4;
  for (let y = 0; y <= h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); for (let x = (y / 32 % 2) * 32; x <= w; x += 64) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 32); g.stroke(); } }
});
function textTex(lines, { w = 512, h = 256, bg = null, fg = '#5A3418', sub = '#8A5634' } = {}) {
  return TX.canvasTex(w, h, (g) => {
    g.clearRect(0, 0, w, h); if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); }
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const [a, b] = lines;
    g.fillStyle = fg; g.font = `900 ${b ? 84 : 96}px Nunito, "M PLUS Rounded 1c", sans-serif`;
    fitText(g, a, w * 0.9, b ? 84 : 96, 900); g.fillText(a, w / 2, b ? h * 0.38 : h / 2);
    if (b) { g.fillStyle = sub; fitText(g, b, w * 0.88, 44, 800); g.fillText(b, w / 2, h * 0.74); }
  });
}
function fitText(g, t, max, size, wt) { let s = size; g.font = `${wt} ${s}px Nunito, "M PLUS Rounded 1c", sans-serif`; while (g.measureText(t).width > max && s > 18) { s -= 4; g.font = `${wt} ${s}px Nunito, "M PLUS Rounded 1c", sans-serif`; } }
function matTex(state, n, col) {
  return TX.canvasTex(256, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const c = state === 'done' ? '#34C77B' : state === 'locked' ? '#CDBFB2' : col;
    g.fillStyle = c; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill();
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(128, 128, 98, 0, 7); g.fill();
    g.strokeStyle = c; g.fillStyle = c; g.lineCap = 'round'; g.lineJoin = 'round';
    if (state === 'done') { g.lineWidth = 26; g.beginPath(); g.moveTo(78, 132); g.lineTo(114, 168); g.lineTo(180, 94); g.stroke(); }
    else if (state === 'locked') { g.lineWidth = 16; g.beginPath(); g.arc(128, 112, 30, Math.PI, 0); g.stroke(); g.fillRect(86, 112, 84, 64); }
    else {
      // a paw print with the lesson number on the big pad
      [[84, 92, 18], [114, 74, 18], [144, 74, 18], [174, 92, 18]].forEach(([x, y, r]) => { g.beginPath(); g.ellipse(x, y, r * 0.8, r, 0, 0, 7); g.fill(); });
      g.beginPath(); g.ellipse(128, 150, 50, 42, 0, 0, 7); g.fill();
      g.fillStyle = '#FFFFFF'; g.font = '900 64px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 128, 154);
    }
  });
}

// ---------------------------------------------------------------- small reusable props
function flowerPot(p, x, z, y = 0, s = 1, potCol = '#F07A4F', cols = ['#FF6FA8', '#FFC93C', '#9B7BF7', '#FF8F5A']) {
  const pot = G(x, y, z, p); pot.scale.setScalar(s);
  mesh(new THREE.LatheGeometry([[0, 0], [0.07, 0], [0.09, 0.12], [0.1, 0.13], [0.1, 0.15], [0.085, 0.15]].map(([a, b]) => V2(a, b)), 24), M(potCol, { roughness: 0.8, side: THREE.DoubleSide }), 0, 0, 0, pot);
  mesh(cyl(0.085, 0.085, 0.01, 16), M('#6B4430'), 0, 0.14, 0, pot);
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2, r = i ? 0.055 : 0, fx = Math.cos(a) * r, fz = Math.sin(a) * r, fh = 0.22 + (i % 2) * 0.07;
    const st = mesh(cyl(0.006, 0.006, fh, 5), M('#4FB55A'), fx * 0.5, 0.14 + fh / 2, fz * 0.5, pot); st.rotation.set(fz * 2.5, 0, -fx * 2.5); st.castShadow = false;
    const fl = G(fx * 1.3, 0.14 + fh, fz * 1.3, pot);
    for (let k = 0; k < 5; k++) { const b = k / 5 * Math.PI * 2; const pe = mesh(sph(0.026, 10, 6), M(cols[i % cols.length], { roughness: 0.7 }), Math.cos(b) * 0.03, 0, Math.sin(b) * 0.03, fl); pe.scale.set(1, 0.45, 1); pe.castShadow = false; }
    mesh(sph(0.018, 8, 6), M('#FFF3C4'), 0, 0.008, 0, fl).castShadow = false;
  }
  return pot;
}
function vase(p, x, y, z, col = '#3BA8F5') {
  const v = G(x, y, z, p);
  mesh(new THREE.LatheGeometry([[0, 0], [0.06, 0], [0.09, 0.08], [0.08, 0.16], [0.04, 0.24], [0.05, 0.27]].map(([a, b]) => V2(a, b)), 24), M(col, { roughness: 0.3, side: THREE.DoubleSide }), 0, 0, 0, v);
  const cols = ['#FF6FA8', '#FFC93C', '#FFFFFF', '#FF8F5A', '#9B7BF7'];
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2, fx = Math.cos(a) * 0.07, fz = Math.sin(a) * 0.07, fh = 0.34 + (i % 3) * 0.05;
    const st = mesh(cyl(0.005, 0.005, fh, 5), M('#4FB55A'), fx * 0.4, 0.1 + fh / 2, fz * 0.4, v); st.rotation.set(fz * 1.8, 0, -fx * 1.8); st.castShadow = false;
    const f = mesh(sph(0.04, 10, 8), M(cols[i % 5], { roughness: 0.7 }), fx * 1.25, 0.1 + fh, fz * 1.25, v); f.scale.set(1, 0.7, 1);
  }
  return v;
}
function plate(p, x, y, z, rim = '#FF8F5A', food) {
  const g = G(x, y, z, p);
  mesh(cyl(0.13, 0.1, 0.02, 28), M('#FFFFFF', { roughness: 0.35 }), 0, 0.01, 0, g);
  mesh(new THREE.TorusGeometry(0.115, 0.008, 6, 28), M(rim, { roughness: 0.4 }), 0, 0.022, 0, g).rotation.x = Math.PI / 2;
  if (food === 'fish') { const f = mesh(sph(0.06, 14, 10), M('#7FC6F7', { roughness: 0.4 }), 0, 0.04, 0, g); f.scale.set(1.3, 0.45, 0.6); mesh(new THREE.ConeGeometry(0.035, 0.05, 3), M('#7FC6F7'), 0.09, 0.04, 0, g).rotation.z = Math.PI / 2; }
  if (food === 'egg') { const e = mesh(cyl(0.07, 0.07, 0.01, 20), M('#FFFFFF'), 0, 0.03, 0, g); mesh(sph(0.03, 12, 8), M('#FFC93C'), 0, 0.035, 0, g).scale.y = 0.5; e.castShadow = false; }
  return g;
}
function cup(p, x, y, z, col = '#FF6FA8') {
  const g = G(x, y, z, p);
  mesh(cyl(0.045, 0.035, 0.08, 18, true), M(col, { roughness: 0.4, side: THREE.DoubleSide }), 0, 0.04, 0, g);
  mesh(cyl(0.035, 0.035, 0.005, 14), M('#8A5634'), 0, 0.07, 0, g);
  mesh(new THREE.TorusGeometry(0.022, 0.007, 6, 12), M(col), 0.05, 0.045, 0, g);
  return g;
}
function chair(p, x, z, ry, col = '#FFC93C') {
  const c = G(x, 0, z, p); c.rotation.y = ry; const w = M('#D08E5C', { roughness: 0.55 });
  mesh(rbox(0.42, 0.05, 0.42, 0.02), M(col, { roughness: 0.7 }), 0, 0.46, 0, c);
  [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]].forEach(([a, b]) => mesh(cyl(0.022, 0.018, 0.46, 8), w, a, 0.23, b, c));
  mesh(rbox(0.42, 0.42, 0.05, 0.03), w, 0, 0.7, -0.19, c);
  mesh(rbox(0.3, 0.1, 0.055, 0.02), M(col), 0, 0.82, -0.19, c);
  return c;
}
function rug(p, x, z, rx, rz, col1, col2) {
  const t = TX.canvasTex(256, 256, (g, w, h) => { for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? col2 : col1; g.beginPath(); g.arc(128, 128, 128 - i * 20, 0, 7); g.fill(); } });
  const r = mesh(new THREE.CircleGeometry(1, 48), M('#fff', { map: t, roughness: 1 }), x, 0.006, z, p); r.rotation.x = -Math.PI / 2; r.scale.set(rx, rz, 1); r.castShadow = false; return r;
}
function windowOn(p, x, y, sky, cloud, curtain = '#FF8FB1', w = 1.1, h = 0.8) {
  const win = G(x, y, BACK + 0.01, p);
  mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: sky }), 0, 0, 0.005, win).castShadow = false;
  const cl = mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: cloud, transparent: true, depthWrite: false }), 0, 0, 0.008, win); cl.castShadow = false;
  const wf = M('#FFFFFF', { roughness: 0.5 });
  [h / 2, -h / 2].forEach(yy => mesh(rbox(w + 0.12, 0.07, 0.08, 0.02), wf, 0, yy, 0.04, win));
  [-w / 2, w / 2].forEach(xx => mesh(rbox(0.07, h + 0.05, 0.08, 0.02), wf, xx, 0, 0.04, win));
  mesh(rbox(0.035, h, 0.05, 0.01), wf, 0, 0, 0.03, win);
  mesh(rbox(w + 0.3, 0.05, 0.18, 0.02), wf, 0, -h / 2 - 0.05, 0.08, win);
  if (curtain) {
    const cg = new THREE.PlaneGeometry(0.34, h + 0.3, 16, 1); const pa = cg.attributes.position;
    for (let i = 0; i < pa.count; i++) pa.setZ(i, Math.sin(pa.getX(i) * 40) * 0.02); cg.computeVertexNormals();
    [-1, 1].forEach(s => mesh(cg, M(curtain, { side: THREE.DoubleSide, roughness: 0.9 }), s * (w / 2 + 0.08), -0.05, 0.12, win));
    mesh(cyl(0.018, 0.018, w + 0.8, 8), M('#C98A5A'), 0, h / 2 + 0.12, 0.13, win).rotation.z = Math.PI / 2;
  }
  return { win, clouds: cl };
}
function frameOn(p, x, y, kind, col, w = 0.4, h = 0.5) {
  const f = G(x, y, BACK + 0.01, p);
  mesh(rbox(w, h, 0.04, 0.015), M(col, { roughness: 0.5 }), 0, 0, 0.02, f);
  mesh(new THREE.PlaneGeometry(w - 0.08, h - 0.08), M('#fff', { map: TX.pictureTex(kind), roughness: 0.6 }), 0, 0, 0.042, f).castShadow = false;
  return f;
}
function bookRow(p, x, y, z, n, rot = 0) {
  const cols = ['#3BA8F5', '#FF6FA8', '#34C77B', '#9B7BF7', '#FFC93C', '#F2545B', '#19B5A5'];
  let xx = x;
  for (let i = 0; i < n; i++) { const hh = 0.26 + ((i * 7) % 4) * 0.025, w = 0.05 + ((i * 5) % 3) * 0.012; const b = mesh(rbox(w, hh, 0.22, 0.008, 2), M(cols[(i * 3) % 7]), xx + w / 2, y + hh / 2, z, p); if (i === n - 1 && rot) { b.rotation.z = -0.3; b.position.x += 0.05; } xx += w + 0.006; }
}
function plant(p, x, z, s = 1, potCol = '#FFFFFF') {
  const g = G(x, 0, z, p); g.scale.setScalar(s); const leaves = [];
  mesh(new THREE.LatheGeometry([[0, 0], [0.16, 0], [0.2, 0.3], [0.22, 0.32], [0.22, 0.35], [0.19, 0.35]].map(([a, b]) => V2(a, b)), 24), M(potCol, { roughness: 0.5, side: THREE.DoubleSide }), 0, 0, 0, g);
  mesh(cyl(0.19, 0.19, 0.02, 20), M('#6B4430'), 0, 0.33, 0, g);
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * Math.PI * 2 + 0.3, lg = G(0, 0.34, 0, g); lg.rotation.y = a; leaves.push(lg);
    const tilt = 0.5 + (i % 3) * 0.22, len = 0.42 + (i % 2) * 0.12;
    mesh(cyl(0.008, 0.01, len, 5), M('#3E9A5B'), 0, len / 2 * Math.cos(tilt), len / 2 * Math.sin(tilt), lg).rotation.x = tilt;
    const lf = mesh(sph(0.13, 12, 8), M(i % 2 ? '#4CBF7A' : '#3EAA6A', { roughness: 0.6 }), 0, len * Math.cos(tilt) + 0.02, len * Math.sin(tilt) + 0.05, lg);
    lf.scale.set(0.75, 0.16, 1.15); lf.rotation.x = tilt - 0.4;
  }
  return { g, leaves };
}

// ---------------------------------------------------------------- the rooms
function shell(root, ox, floorMat, wallMat, opts = {}) {
  const r = G(ox, 0, 0, root), h = opts.h || WALLH;
  // the floor runs from the back wall to well behind the camera, so the screen never shows an edge
  if (floorMat.map) floorMat.map.repeat.y *= (FF - BACK) / (FRONT - BACK);
  const fl = mesh(new THREE.PlaneGeometry(RW, FF - BACK), floorMat, RW / 2, 0, (FF + BACK) / 2, r); fl.rotation.x = -Math.PI / 2; fl.castShadow = false; tag(fl, 'floor');
  if (wallMat) {
    if (wallMat.map && h !== WALLH) wallMat.map.repeat.y *= h / WALLH;
    const w = mesh(new THREE.PlaneGeometry(RW, h), wallMat, RW / 2, h / 2, BACK, r); w.castShadow = false;
    mesh(rbox(RW, 0.1, 0.05, 0.02), M('#FFF6EC'), RW / 2, 0.05, BACK + 0.025, r);
    mesh(rbox(RW, 0.08, 0.12, 0.03), M('#FFF6EC'), RW / 2, h - 0.02, BACK + 0.04, r).castShadow = false;
  }
  if (opts.ceil !== false) {
    // a ceiling with beams and a warm lamp, seen from inside
    const cm = M(opts.ceil || '#FFF7EE', { roughness: 0.95, side: THREE.DoubleSide });
    const c = mesh(new THREE.PlaneGeometry(RW, FF - BACK), cm, RW / 2, h, (FF + BACK) / 2, r); c.rotation.x = Math.PI / 2; c.castShadow = false; c.receiveShadow = false;
    for (let z = BACK + 1.1; z < FF; z += 1.6) { const b = mesh(rbox(RW, 0.12, 0.16, 0.02), M(opts.beam || '#F6E2CC', { roughness: 0.85 }), RW / 2, h - 0.06, z, r); b.castShadow = false; b.receiveShadow = false; }
    if (opts.lamp !== false) {
      const lp = G(RW / 2, h, -0.2, r);
      mesh(cyl(0.006, 0.006, 0.35, 4), M('#3A2A20'), 0, -0.18, 0, lp).castShadow = false;
      mesh(sph(0.22, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), M(opts.lamp || '#FFFFFF', { side: THREE.DoubleSide, roughness: 0.5 }), 0, -0.4, 0, lp).castShadow = false;
      mesh(sph(0.08, 12, 8), M('#FFF3C4', { emissive: '#FFD27A', emissiveIntensity: 1.4 }), 0, -0.44, 0, lp).castShadow = false;
    }
  }
  r.userData.h = h;
  return r;
}
// the wall between two rooms, with an open doorway that the path walks through.
// end walls (solid) run all the way past the camera so the house never shows its outside.
function partition(root, x, col = '#FFF1E2', o = {}) {
  const g = G(x, 0, 0, root), h = o.h || WALLH, mat = M(col, { roughness: 0.85 }), trim = M('#FFF6EC', { roughness: 0.6 }), T = 0.16;
  const seg = (z0, z1, y0, y1) => { const m = mesh(new THREE.BoxGeometry(T, y1 - y0, z1 - z0), mat, 0, (y0 + y1) / 2, (z0 + z1) / 2, g); m.castShadow = false; return m; };
  if (o.solid) { seg(BACK, FF, 0, h); return g; }
  const d0 = DOOR_Z - DOOR_W / 2, d1 = DOOR_Z + DOOR_W / 2;
  seg(BACK, d0, 0, h); seg(d1, FRONT, 0, h); seg(d0, d1, DOOR_H, h);
  [d0, d1].forEach(z => mesh(rbox(T + 0.06, DOOR_H, 0.08, 0.02), trim, 0, DOOR_H / 2, z + (z === d0 ? 0.04 : -0.04), g).castShadow = false);
  mesh(rbox(T + 0.06, 0.1, DOOR_W, 0.03), trim, 0, DOOR_H + 0.05, DOOR_Z, g).castShadow = false;
  // a rounded wall end facing the viewer, and a skirting board
  mesh(rbox(T + 0.06, h, 0.12, 0.05), trim, 0, h / 2, FRONT, g).castShadow = false;
  mesh(rbox(T + 0.04, 0.1, FRONT - BACK, 0.02), trim, 0, 0.05, (FRONT + BACK) / 2, g).castShadow = false;
  // where the two-storey lobby meets a normal room, close the gap above the lower ceiling
  if (o.soffit) { const m = mesh(new THREE.BoxGeometry(T, LOBBY_H - WALLH, FF - FRONT), mat, 0, (LOBBY_H + WALLH) / 2, (FF + FRONT) / 2, g); m.castShadow = false; }
  return g;
}

function kitchen(root, ox, alt, X) {
  const wall = alt ? wallTex('#FFF3C4', '#FFE27A', true) : wallTex('#D9F2EC', '#BFE8DE', false); wall.wrapS = THREE.RepeatWrapping; wall.repeat.set(2, 1);
  const ft = alt ? tileTex('#FFF6EC', '#FFD6A8') : tileTex('#FFF6EC', '#FFD9C7'); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(2.6, 2);
  const r = shell(root, ox, M('#fff', { map: ft, roughness: 0.55 }), M('#fff', { map: wall }));
  const cab = M('#FFFFFF', { roughness: 0.5 }), door = M(alt ? '#FFB57A' : '#7FD1C1', { roughness: 0.55 }), top = M('#D08E5C', { roughness: 0.5 });
  // counter run with sink
  const ctr = G(1.15, 0, BACK + 0.32, r);
  mesh(rbox(2.0, 0.84, 0.62, 0.03), cab, 0, 0.42, 0, ctr);
  for (let i = 0; i < 4; i++) { mesh(rbox(0.44, 0.62, 0.03, 0.03), door, -0.72 + i * 0.48, 0.42, 0.315, ctr); mesh(rbox(0.12, 0.025, 0.03, 0.01), M('#FFFFFF'), -0.72 + i * 0.48, 0.66, 0.335, ctr); }
  mesh(rbox(2.08, 0.06, 0.68, 0.02), top, 0, 0.87, 0.02, ctr);
  const bs = backsplash(); mesh(new THREE.PlaneGeometry(2.0, 0.55), M('#fff', { map: bs }), 0, 1.17, -0.3, ctr).castShadow = false;
  mesh(rbox(0.6, 0.04, 0.38, 0.02), M('#C9D3DC', { roughness: 0.25, metalness: 0.4 }), 0.3, 0.885, 0.02, ctr);
  const fau = G(0.3, 0.9, -0.2, ctr); mesh(cyl(0.02, 0.02, 0.24, 10), M('#C0C4CC', { metalness: 0.7, roughness: 0.25 }), 0, 0.12, 0, fau);
  mesh(new THREE.TorusGeometry(0.08, 0.018, 8, 16, Math.PI), M('#C0C4CC', { metalness: 0.7, roughness: 0.25 }), 0, 0.24, 0.08, fau).rotation.y = Math.PI / 2;
  // dish rack with plates
  [0, 1, 2].forEach(i => { const pl = mesh(cyl(0.12, 0.12, 0.015, 24), M('#FFFFFF', { roughness: 0.3 }), -0.55 + i * 0.05, 1.02, 0.02, ctr); pl.rotation.z = Math.PI / 2 - 0.15; });
  mesh(rbox(0.3, 0.03, 0.3, 0.01), M('#7FD1C1'), -0.5, 0.9, 0.02, ctr);
  cup(ctr, -0.85, 0.9, 0.05, '#FFC93C'); cup(ctr, 0.8, 0.9, 0.1, '#3BA8F5');
  // upper cabinets
  for (let i = 0; i < 3; i++) { mesh(rbox(0.62, 0.55, 0.34, 0.03), cab, -0.66 + i * 0.66, 1.85, -0.14, ctr); mesh(rbox(0.54, 0.46, 0.03, 0.03), door, -0.66 + i * 0.66, 1.85, 0.04, ctr); }
  // stove with a pot, and the fridge
  const st = G(2.62, 0, BACK + 0.32, r);
  mesh(rbox(0.7, 0.84, 0.62, 0.03), cab, 0, 0.42, 0, st);
  mesh(rbox(0.56, 0.36, 0.03, 0.04), M('#3A2A20', { roughness: 0.3 }), 0, 0.45, 0.315, st);
  mesh(rbox(0.72, 0.05, 0.64, 0.02), M('#FFFFFF', { roughness: 0.3 }), 0, 0.87, 0, st);
  [[-0.16, -0.12], [0.16, -0.12], [-0.16, 0.14], [0.16, 0.14]].forEach(([a, b]) => mesh(cyl(0.1, 0.1, 0.012, 20), M('#3A2A20'), a, 0.9, b, st));
  const pot = G(-0.16, 0.9, 0.14, st);
  mesh(cyl(0.13, 0.12, 0.16, 24), M(alt ? '#F2545B' : '#F07A1F', { roughness: 0.35 }), 0, 0.08, 0, pot);
  mesh(cyl(0.135, 0.135, 0.02, 24), M(alt ? '#F2545B' : '#F07A1F', { roughness: 0.35 }), 0, 0.17, 0, pot);
  mesh(sph(0.025), M('#3A2A20'), 0, 0.19, 0, pot);
  const kettle = G(0.17, 0.9, -0.12, st);
  mesh(sph(0.1, 16, 12), M('#3BA8F5', { roughness: 0.3 }), 0, 0.09, 0, kettle).scale.y = 0.9;
  mesh(new THREE.TorusGeometry(0.07, 0.012, 6, 14, Math.PI), M('#3A2A20'), 0, 0.17, 0, kettle);
  mesh(cyl(0.014, 0.02, 0.12, 8), M('#3BA8F5'), 0.11, 0.1, 0, kettle).rotation.z = -1;
  const fr = G(3.55, 0, BACK + 0.38, r);
  mesh(rbox(0.78, 1.9, 0.7, 0.08), M(alt ? '#FFE27A' : '#BFE8F5', { roughness: 0.35 }), 0, 0.95, 0, fr);
  mesh(rbox(0.74, 0.02, 0.02, 0.01), M('#9FC8D8'), 0, 1.2, 0.355, fr);
  [1.5, 0.75].forEach(y => mesh(rbox(0.04, 0.32, 0.05, 0.02), M('#FFFFFF'), -0.3, y, 0.37, fr));
  [['#FF6FA8', 0.12, 1.55], ['#FFC93C', -0.08, 1.45], ['#34C77B', 0.15, 0.95]].forEach(([c, x, y]) => mesh(sph(0.04, 10, 8), M(c), x, y, 0.36, fr).scale.z = 0.4);
  // the round table in the middle: dishes, cups, bread and a flower vase
  const tb = G(2.05, 0, -1.08, r);
  mesh(cyl(0.5, 0.5, 0.05, 40), top, 0, 0.72, 0, tb);
  mesh(cyl(0.47, 0.47, 0.012, 40), M(alt ? '#FFF3C4' : '#FFFFFF', { roughness: 0.8 }), 0, 0.75, 0, tb).castShadow = false;
  mesh(cyl(0.05, 0.07, 0.7, 12), top, 0, 0.36, 0, tb); mesh(cyl(0.26, 0.28, 0.04, 24), top, 0, 0.02, 0, tb);
  plate(tb, -0.24, 0.755, 0.12, '#FF8F5A', alt ? 'egg' : 'fish'); plate(tb, 0.25, 0.755, 0.1, '#3BA8F5', 'egg'); plate(tb, 0.02, 0.755, 0.3, '#34C77B');
  cup(tb, -0.3, 0.755, -0.18, '#FF6FA8'); cup(tb, 0.32, 0.755, -0.16, '#FFC93C');
  if (alt) {
    // a birthday cake for the second visit
    const ck = G(0, 0.755, -0.06, tb);
    mesh(cyl(0.13, 0.13, 0.1, 24), M('#FFE6D1'), 0, 0.05, 0, ck); mesh(cyl(0.135, 0.135, 0.03, 24), M('#FF8FB1'), 0, 0.11, 0, ck);
    [0, 2.1, 4.2].forEach(a => { mesh(cyl(0.008, 0.008, 0.06, 6), M('#3BA8F5'), Math.cos(a) * 0.06, 0.15, Math.sin(a) * 0.06, ck); mesh(sph(0.012, 6, 4), M('#FFC93C', { emissive: '#FFB347', emissiveIntensity: 1 }), Math.cos(a) * 0.06, 0.19, Math.sin(a) * 0.06, ck); });
  } else vase(tb, 0, 0.755, -0.08, '#3BA8F5');
  chair(r, 1.4, -1.08, Math.PI / 2, alt ? '#FF8FB1' : '#FFC93C'); chair(r, 2.7, -1.08, -Math.PI / 2, alt ? '#FF8FB1' : '#FFC93C');
  // window above the sink
  const w = windowOn(r, 1.45, 1.75, TX.skyTex(alt ? 'evening' : 'day'), TX.cloudTex(), alt ? '#FFC93C' : '#FF8FB1', 0.9, 0.5);
  // hanging rail with utensils
  const rail = G(4.45, 1.5, BACK + 0.05, r); mesh(cyl(0.012, 0.012, 0.8, 8), M('#C0C4CC', { metalness: 0.6 }), 0, 0, 0, rail).rotation.z = Math.PI / 2;
  [-0.3, -0.1, 0.1, 0.3].forEach((x, i) => { const u = G(x, 0, 0.02, rail); mesh(cyl(0.008, 0.008, 0.22, 6), M('#C98A5A'), 0, -0.13, 0, u); const hd = mesh(i % 2 ? sph(0.04, 10, 8) : rbox(0.07, 0.09, 0.015, 0.01), M(i % 2 ? '#F07A1F' : '#C0C4CC', { metalness: i % 2 ? 0 : 0.5 }), 0, -0.27, 0, u); hd.scale.z = 0.4; });
  // Neko's food bowl and a bag of fish snacks
  const bowl = G(0.35, 0, 1.25, r); mesh(cyl(0.16, 0.12, 0.08, 24), M('#F07A1F', { roughness: 0.4 }), 0, 0.04, 0, bowl); mesh(cyl(0.13, 0.13, 0.01, 20), M('#B0703A'), 0, 0.075, 0, bowl);
  const bag = mesh(rbox(0.22, 0.3, 0.12, 0.04), M('#3BA8F5', { roughness: 0.6 }), 0.68, 0.15, 1.3, r); bag.rotation.y = -0.4;
  X.clouds.push(w.clouds);
  return r;
}

function bedroom(root, ox, X) {
  const wall = wallTex('#EDE4FF', '#D9CCFF', false); wall.wrapS = THREE.RepeatWrapping; wall.repeat.set(2, 1);
  const ft = plankTex('#F1C59A', '#EDBB8B'); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(2, 2);
  const r = shell(root, ox, M('#fff', { map: ft, roughness: 0.6 }), M('#fff', { map: wall }));
  const wood = M('#C98A5A', { roughness: 0.55 });
  // bed
  const bed = G(2.1, 0, BACK + 0.82, r);
  mesh(rbox(1.5, 0.3, 1.6, 0.06), wood, 0, 0.2, 0, bed);
  mesh(rbox(1.42, 0.2, 1.5, 0.08), M('#FFFFFF', { roughness: 0.9 }), 0, 0.44, 0, bed);
  mesh(rbox(1.46, 0.08, 1.0, 0.05), M('#FF8FB1', { roughness: 0.95 }), 0, 0.56, 0.27, bed);
  mesh(rbox(1.48, 0.06, 0.18, 0.04), M('#FFC1D3', { roughness: 0.95 }), 0, 0.59, -0.2, bed);
  [-0.36, 0.36].forEach(x => { const pl = mesh(rbox(0.56, 0.14, 0.32, 0.07), M('#FFF6EC', { roughness: 1 }), x, 0.62, -0.56, bed); pl.rotation.x = -0.25; });
  mesh(rbox(1.6, 1.0, 0.1, 0.06), wood, 0, 0.55, -0.8, bed);
  mesh(rbox(1.3, 0.55, 0.04, 0.05), M('#9B7BF7', { roughness: 0.8 }), 0, 0.68, -0.74, bed);
  // a plush fish on the bed
  const plush = G(0.25, 0.64, 0.35, bed); mesh(sph(0.11, 14, 10), M('#3BA8F5', { roughness: 1 }), 0, 0, 0, plush).scale.set(1.4, 0.6, 0.7); mesh(new THREE.ConeGeometry(0.07, 0.1, 3), M('#3BA8F5'), 0.17, 0, 0, plush).rotation.z = Math.PI / 2;
  // nightstand + lamp
  const ns = G(0.85, 0, BACK + 0.35, r);
  mesh(rbox(0.5, 0.55, 0.42, 0.04), M('#FFE3CC', { roughness: 0.6 }), 0, 0.275, 0, ns);
  mesh(rbox(0.42, 0.18, 0.02, 0.03), M('#FFC93C'), 0, 0.33, 0.21, ns);
  const lamp = G(0, 0.55, 0, ns); mesh(cyl(0.06, 0.09, 0.05, 16), M('#3A2A20'), 0, 0.025, 0, lamp); mesh(cyl(0.012, 0.012, 0.3, 8), M('#3A2A20'), 0, 0.17, 0, lamp);
  mesh(cyl(0.1, 0.17, 0.2, 24, true), M('#FFE9B8', { side: THREE.DoubleSide, emissive: '#FFC56B', emissiveIntensity: 0.6 }), 0, 0.36, 0, lamp);
  mesh(rbox(0.12, 0.04, 0.16, 0.01), M('#34C77B'), 0.12, 0.57, 0.08, ns).rotation.y = 0.3;
  // wardrobe
  const wd = G(4.35, 0, BACK + 0.35, r);
  mesh(rbox(1.0, 2.1, 0.62, 0.05), M('#FFFFFF', { roughness: 0.5 }), 0, 1.05, 0, wd);
  [-0.245, 0.245].forEach(x => { mesh(rbox(0.46, 1.9, 0.03, 0.04), M('#B7E3F8'), x, 1.05, 0.31, wd); mesh(cyl(0.018, 0.018, 0.25, 8), M('#F07A1F'), x * 0.2, 1.1, 0.34, wd); });
  bookRow(wd, -0.3, 2.1, 0, 5, true);
  // window, frames, garland
  const w = windowOn(r, 3.35, 1.7, TX.skyTex('day'), TX.cloudTex(), '#9B7BF7', 0.75, 0.75); X.clouds.push(w.clouds);
  frameOn(r, 1.65, 1.75, 0, '#FFC93C', 0.36, 0.44); frameOn(r, 2.55, 1.85, 3, '#FF6FA8', 0.32, 0.4);
  const gcols = ['#FF6FA8', '#FFC93C', '#3BA8F5', '#34C77B', '#9B7BF7'];
  for (let i = 0; i < 9; i++) { const fl = mesh(new THREE.ConeGeometry(0.06, 0.14, 3), M(gcols[i % 5]), 1.1 + i * 0.22, 2.35 - Math.sin(i / 8 * Math.PI) * 0.12, BACK + 0.03, r); fl.rotation.x = Math.PI; fl.scale.z = 0.25; fl.castShadow = false; }
  rug(r, 2.6, 0.25, 1.4, 0.95, '#FFD6E5', '#FFC1D3');
  // cat bed (donut) in the front corner
  const cb = G(0.35, 0, 1.2, r); mesh(new THREE.TorusGeometry(0.22, 0.09, 12, 28), M('#9B7BF7', { roughness: 1 }), 0, 0.09, 0, cb).rotation.x = Math.PI / 2; mesh(cyl(0.2, 0.2, 0.05, 24), M('#E6DCFF', { roughness: 1 }), 0, 0.04, 0, cb);
  return r;
}

function garden(root, ox, X) {
  const gt = grassTex(); gt.wrapS = gt.wrapT = THREE.RepeatWrapping; gt.repeat.set(2.5, 2);
  const r = shell(root, ox, M('#fff', { map: gt, roughness: 0.95 }), null, { ceil: false });
  // sky backdrop with clouds, tall enough to fill the top of the screen
  const sky = mesh(new THREE.PlaneGeometry(RW + 0.02, LOBBY_H + 2), new THREE.MeshBasicMaterial({ map: TX.skyTex('day') }), RW / 2, (LOBBY_H + 2) / 2, BACK - 0.02, r); sky.castShadow = false;
  const cl = mesh(new THREE.PlaneGeometry(RW, 3.6), new THREE.MeshBasicMaterial({ map: TX.cloudTex(), transparent: true, depthWrite: false }), RW / 2, 2.6, BACK - 0.01, r); cl.castShadow = false; X.clouds.push(cl);
  // the house wall frames the garden like a porch: a wooden pergola with hanging flowers runs overhead
  const pw = M('#C98A5A', { roughness: 0.7 });
  for (let z = BACK + 1.4; z < FF; z += 1.5) { const b = mesh(rbox(RW, 0.1, 0.14, 0.02), pw, RW / 2, 3.0, z, r); b.castShadow = false; }
  [0.15, RW - 0.15].forEach(x => { for (let z = BACK + 1.4; z < FRONT + 0.1; z += 3.0) mesh(rbox(0.12, 3.0, 0.12, 0.03), pw, x, 1.5, z, r).castShadow = false; });
  for (let i = 0; i < 7; i++) { const v = G(0.5 + i * 0.7, 3.0, BACK + 1.4 + (i % 2) * 1.5, r); X.sway.push(v); for (let k = 0; k < 7; k++) { const lf = mesh(sph(k % 3 === 2 ? 0.06 : 0.1, 10, 8), M(k % 3 === 2 ? ['#FF6FA8', '#FFC93C', '#FFFFFF'][(i + k) % 3] : (k % 2 ? '#4CBF7A' : '#3EAA6A'), { roughness: 0.85 }), Math.sin(k * 2.1 + i) * 0.09, -0.06 - k * 0.075, Math.cos(k * 1.7) * 0.05, v); lf.scale.set(1, 0.8, 0.7); lf.castShadow = false; } }
  // hedge and white picket fence
  for (let i = 0; i < 7; i++) { const h = mesh(sph(0.42, 16, 12), M(i % 2 ? '#4CBF7A' : '#3EAA6A', { roughness: 0.9 }), 0.35 + i * 0.75, 0.35, BACK + 0.2, r); h.scale.set(1.1, 0.95, 0.6); }
  const fw = M('#FFFFFF', { roughness: 0.6 });
  for (let i = 0; i < 18; i++) { const x = 0.15 + i * 0.29; mesh(rbox(0.1, 0.62, 0.04, 0.02), fw, x, 0.31, BACK + 0.55, r); mesh(new THREE.ConeGeometry(0.07, 0.08, 4), fw, x, 0.66, BACK + 0.55, r).rotation.y = Math.PI / 4; }
  [0.22, 0.48].forEach(y => mesh(rbox(RW - 0.2, 0.05, 0.03, 0.01), fw, RW / 2, y, BACK + 0.52, r));
  // tree
  const tree = G(0.75, 0, BACK + 1.05, r); X.sway.push(tree);
  mesh(cyl(0.11, 0.16, 1.3, 12), M('#A0663C', { roughness: 0.9 }), 0, 0.65, 0, tree);
  [[0, 1.55, 0, 0.55], [-0.35, 1.3, 0.1, 0.38], [0.36, 1.35, -0.05, 0.4], [0.05, 1.95, 0, 0.38]].forEach(([x, y, z, s]) => mesh(sph(s, 18, 14), M('#4CBF7A', { roughness: 0.8 }), x, y, z, tree));
  [[0.3, 1.5, 0.4], [-0.3, 1.6, 0.35], [0.1, 1.9, 0.35], [-0.15, 1.25, 0.45]].forEach(([x, y, z]) => mesh(sph(0.06, 10, 8), M('#F2545B', { roughness: 0.5 }), x, y, z, tree));
  // raised flower beds
  [[2.1, '#FF6FA8'], [3.35, '#FFC93C']].forEach(([x, c], k) => {
    const bed = G(x, 0, BACK + 1.0, r);
    mesh(rbox(1.0, 0.22, 0.5, 0.03), M('#C98A5A', { roughness: 0.8 }), 0, 0.11, 0, bed);
    mesh(rbox(0.92, 0.04, 0.42, 0.02), M('#6B4430'), 0, 0.22, 0, bed);
    for (let i = 0; i < 10; i++) {
      const fx = -0.38 + (i % 5) * 0.19, fz = i < 5 ? -0.1 : 0.1, fh = 0.18 + (i % 3) * 0.06;
      mesh(cyl(0.008, 0.008, fh, 5), M('#3E9A5B'), fx, 0.22 + fh / 2, fz, bed).castShadow = false;
      const fl = G(fx, 0.22 + fh, fz, bed); X.sway.push(fl);
      const col = [c, '#FFFFFF', k ? '#FF8F5A' : '#9B7BF7'][i % 3];
      for (let j = 0; j < 5; j++) { const b = j / 5 * Math.PI * 2; const pe = mesh(sph(0.03, 8, 6), M(col, { roughness: 0.7 }), Math.cos(b) * 0.035, 0, Math.sin(b) * 0.035, fl); pe.scale.set(1, 0.45, 1); pe.castShadow = false; }
      mesh(sph(0.02, 8, 6), M('#FFE27A'), 0, 0.01, 0, fl).castShadow = false;
    }
  });
  // bird bath with a little bird
  const bb = G(4.55, 0, BACK + 1.1, r);
  mesh(cyl(0.08, 0.13, 0.55, 16), M('#E8E1D8', { roughness: 0.8 }), 0, 0.28, 0, bb);
  mesh(cyl(0.3, 0.18, 0.1, 24), M('#E8E1D8', { roughness: 0.8 }), 0, 0.6, 0, bb);
  mesh(cyl(0.26, 0.26, 0.01, 24), M('#7CC8FF', { roughness: 0.1, metalness: 0.2 }), 0, 0.645, 0, bb).castShadow = false;
  const bird = G(0.2, 0.68, 0.05, bb); X.bob.push(bird);
  mesh(sph(0.06, 12, 10), M('#3BA8F5'), 0, 0.05, 0, bird).scale.set(1.2, 1, 1); mesh(sph(0.04, 10, 8), M('#3BA8F5'), 0.06, 0.1, 0, bird);
  mesh(new THREE.ConeGeometry(0.015, 0.04, 6), M('#FFC93C'), 0.11, 0.1, 0, bird).rotation.z = -Math.PI / 2;
  // watering can and a mushroom ring in the front
  const can = G(1.0, 0, 1.25, r); can.rotation.y = 0.5;
  mesh(cyl(0.12, 0.14, 0.24, 20), M('#34C77B', { roughness: 0.4 }), 0, 0.12, 0, can);
  mesh(cyl(0.015, 0.03, 0.26, 8), M('#34C77B'), 0.16, 0.2, 0, can).rotation.z = -0.9;
  mesh(new THREE.TorusGeometry(0.09, 0.015, 6, 16, Math.PI), M('#34C77B'), 0, 0.25, 0, can);
  [[0.35, 1.3, 0.08], [0.5, 1.45, 0.06], [3.9, 1.35, 0.07]].forEach(([x, z, s]) => { const m = G(x, 0, z, r); mesh(cyl(s * 0.35, s * 0.4, s * 1.2, 10), M('#FFF6EC'), 0, s * 0.6, 0, m); const cap = mesh(sph(s, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), M('#F2545B'), 0, s * 1.15, 0, m); cap.scale.y = 0.75; });
  return r;
}

function lobby(root, ox, X) {
  const wall = wallTex('#FFE3CC', '#FFCDAA', true); wall.wrapS = THREE.RepeatWrapping; wall.repeat.set(2, 1);
  const ft = plankTex('#C98A5A', '#BF7F50'); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(2, 2);
  const r = shell(root, ox, M('#fff', { map: ft, roughness: 0.6 }), M('#fff', { map: wall }), { h: LOBBY_H, lamp: false });
  // front door
  const dr = G(0.95, 0, BACK + 0.02, r);
  mesh(rbox(0.95, 2.0, 0.08, 0.04), M('#FFFFFF', { roughness: 0.5 }), 0, 1.0, 0, dr);
  mesh(rbox(0.8, 1.88, 0.06, 0.06), M('#F07A1F', { roughness: 0.45 }), 0, 0.98, 0.04, dr);
  mesh(sph(0.11, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), M('#BFE8F5', { roughness: 0.1 }), 0, 1.5, 0.07, dr).rotation.x = Math.PI / 2;
  mesh(sph(0.035, 10, 8), M('#FFC93C', { metalness: 0.5, roughness: 0.3 }), 0.3, 0.95, 0.1, dr);
  mesh(rbox(0.8, 0.02, 0.45, 0.01), M('#B9783F', { roughness: 1 }), 0, 0.012, 0.3, dr);
  // staircase rising to the right, with a banister
  const stairs = G(2.25, 0, BACK + 0.45, r), wood = M('#D08E5C', { roughness: 0.55 }), white = M('#FFFFFF', { roughness: 0.5 });
  for (let i = 0; i < 9; i++) {
    mesh(rbox(0.28, 0.24 * (i + 1), 0.85, 0.02), white, i * 0.27, 0.12 * (i + 1), 0, stairs);
    mesh(rbox(0.3, 0.04, 0.88, 0.015), wood, i * 0.27, 0.24 * (i + 1) + 0.02, 0, stairs);
    mesh(rbox(0.22, 0.015, 0.5, 0.01), M('#F2545B', { roughness: 1 }), i * 0.27, 0.24 * (i + 1) + 0.045, 0, stairs).castShadow = false;
    mesh(cyl(0.015, 0.015, 0.7, 8), white, i * 0.27, 0.24 * (i + 1) + 0.37, 0.42, stairs);
  }
  const rail = mesh(rbox(2.55, 0.05, 0.06, 0.02), wood, 1.08, 1.68, 0.42, stairs); rail.rotation.z = Math.atan2(0.24, 0.27);
  mesh(cyl(0.05, 0.05, 1.0, 12), wood, -0.12, 0.5, 0.42, stairs); mesh(sph(0.07), wood, -0.12, 1.03, 0.42, stairs);
  // the stairs lead up to a landing and the door to the next floor
  const LY = 0.24 * 9 + 0.04, land = G(4.62, 0, BACK + 0.55, r);
  mesh(rbox(1.0, 0.16, 1.1, 0.03), wood, 0, LY - 0.08, 0, land);
  mesh(rbox(1.0, LY - 0.16, 0.08, 0.02), white, 0, (LY - 0.16) / 2, 0.51, land);
  mesh(rbox(0.06, LY, 0.06, 0.02), wood, -0.47, LY / 2, 0.51, land);
  for (let i = 0; i < 5; i++) mesh(cyl(0.015, 0.015, 0.7, 8), white, -0.4 + i * 0.2, LY + 0.35, 0.5, land);
  mesh(rbox(1.0, 0.05, 0.06, 0.02), wood, 0, LY + 0.72, 0.5, land);
  const ud = G(4.62, LY, BACK + 0.03, r);
  mesh(rbox(0.9, 1.95, 0.08, 0.04), M('#FFFFFF', { roughness: 0.5 }), 0, 0.98, 0, ud);
  mesh(rbox(0.76, 1.82, 0.06, 0.06), M('#9B7BF7', { roughness: 0.45 }), 0, 0.95, 0.04, ud);
  mesh(sph(0.035, 10, 8), M('#FFC93C', { metalness: 0.5, roughness: 0.3 }), 0.27, 0.95, 0.1, ud);
  const upT = TX.canvasTex(256, 96, (g, w, h) => { g.fillStyle = '#FFF6EC'; g.beginPath(); g.roundRect(4, 4, w - 8, h - 8, 18); g.fill(); g.fillStyle = '#5A3418'; g.font = '800 44px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Upstairs ↑', w / 2, h / 2 + 2); });
  mesh(new THREE.PlaneGeometry(0.6, 0.22), M('#fff', { map: upT, transparent: true }), 0, 1.55, 0.08, ud).castShadow = false;
  // a tall window on the upper wall, and a chandelier from the high ceiling
  X.clouds.push(windowOn(r, 2.1, 3.3, TX.skyTex('day'), TX.cloudTex(), '#F2545B', 1.1, 1.1).clouds);
  const ch = G(1.6, LOBBY_H, -0.4, r);
  mesh(cyl(0.008, 0.008, 1.2, 4), M('#3A2A20'), 0, -0.6, 0, ch).castShadow = false;
  mesh(new THREE.TorusGeometry(0.32, 0.025, 8, 32), M('#FFC93C', { metalness: 0.5, roughness: 0.3 }), 0, -1.25, 0, ch).rotation.x = Math.PI / 2;
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; mesh(sph(0.06, 10, 8), M('#FFF3C4', { emissive: '#FFD27A', emissiveIntensity: 1.3 }), Math.cos(a) * 0.32, -1.18, Math.sin(a) * 0.32, ch).castShadow = false; }
  // a little cupboard under the stairs
  const cb2 = G(3.6, 0, BACK + 0.02, r); mesh(rbox(0.5, 0.8, 0.05, 0.03), M('#FFB57A', { roughness: 0.5 }), 0, 0.42, 0.9, cb2); mesh(sph(0.03, 8, 6), M('#FFC93C'), 0.16, 0.42, 0.94, cb2);
  // coat rack with a scarf, umbrella stand
  const cr = G(1.75, 0, BACK + 0.35, r);
  mesh(cyl(0.025, 0.025, 1.7, 10), wood, 0, 0.85, 0, cr); mesh(cyl(0.18, 0.2, 0.04, 16), wood, 0, 0.02, 0, cr);
  [0, 2.1, 4.2].forEach(a => { const h = mesh(cyl(0.012, 0.012, 0.18, 6), wood, Math.cos(a) * 0.07, 1.6, Math.sin(a) * 0.07, cr); h.rotation.set(Math.sin(a) * 0.9, 0, -Math.cos(a) * 0.9); });
  const scarf = mesh(rbox(0.1, 0.6, 0.04, 0.03), M('#FF6FA8', { roughness: 1 }), 0.1, 1.3, 0.05, cr); scarf.rotation.z = 0.08;
  mesh(sph(0.16, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), M('#FFC93C'), -0.05, 1.68, 0.02, cr);
  const us = G(0.3, 0, BACK + 0.5, r); mesh(cyl(0.12, 0.12, 0.42, 16, true), M('#3BA8F5', { side: THREE.DoubleSide }), 0, 0.21, 0, us);
  [['#F2545B', 0.03], ['#34C77B', -0.04]].forEach(([c, x]) => { const u = mesh(new THREE.ConeGeometry(0.06, 0.6, 8), M(c), x, 0.55, 0, us); u.rotation.z = x * 3; });
  // pendant light, frames, plant under the stairs, a long runner rug
  const pl = G(3.2, LOBBY_H, 0.6, r); mesh(cyl(0.006, 0.006, 0.5, 4), M('#3A2A20'), 0, -0.25, 0, pl);
  mesh(sph(0.2, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), M('#FFC93C', { side: THREE.DoubleSide, roughness: 0.6 }), 0, -0.55, 0, pl).rotation.x = Math.PI;
  mesh(sph(0.07), M('#FFF3C4', { emissive: '#FFD27A', emissiveIntensity: 1.2 }), 0, -0.6, 0, pl);
  frameOn(r, 1.75, 2.15, 1, '#9B7BF7', 0.32, 0.34);
  const pt = plant(r, 4.75, BACK + 0.4, 0.9, '#F07A1F'); X.leaves.push(...pt.leaves);
  const run = mesh(new THREE.PlaneGeometry(4.6, 0.8), M('#fff', { map: TX.canvasTex(512, 128, (g, w, h) => { g.fillStyle = '#F2545B'; g.fillRect(0, 0, w, h); g.fillStyle = '#FFC93C'; g.fillRect(0, 10, w, 8); g.fillRect(0, h - 18, w, 8); g.fillStyle = 'rgba(255,255,255,.35)'; for (let x = 20; x < w; x += 48) { g.beginPath(); g.moveTo(x, h / 2 - 14); g.lineTo(x + 14, h / 2); g.lineTo(x, h / 2 + 14); g.lineTo(x - 14, h / 2); g.fill(); } }), roughness: 1 }), RW / 2, 0.005, 0.15, r);
  run.rotation.x = -Math.PI / 2; run.castShadow = false;
  return r;
}

function laundry(root, ox, X) {
  const wall = wallTex('#E3F4FF', '#C8E8FA', true); wall.wrapS = THREE.RepeatWrapping; wall.repeat.set(2, 1);
  const ft = tileTex('#FFFFFF', '#D6EEFA', 10); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(2.6, 2);
  const r = shell(root, ox, M('#fff', { map: ft, roughness: 0.5 }), M('#fff', { map: wall }));
  const machine = (x, col, label) => {
    const m = G(x, 0, BACK + 0.36, r);
    mesh(rbox(0.78, 0.9, 0.66, 0.06), M('#FFFFFF', { roughness: 0.35 }), 0, 0.45, 0, m);
    mesh(rbox(0.74, 0.14, 0.03, 0.03), M(col), 0, 0.78, 0.33, m);
    [-0.22, -0.12].forEach(xx => mesh(cyl(0.025, 0.025, 0.02, 12), M('#FFFFFF'), xx, 0.78, 0.35, m).rotation.x = Math.PI / 2);
    mesh(rbox(0.16, 0.05, 0.02, 0.01), M('#3A2A20', { emissive: '#34C77B', emissiveIntensity: 0.5 }), 0.18, 0.78, 0.35, m);
    mesh(new THREE.TorusGeometry(0.22, 0.04, 10, 32), M('#C0C4CC', { metalness: 0.5, roughness: 0.3 }), 0, 0.38, 0.34, m);
    const glass = mesh(new THREE.CircleGeometry(0.2, 32), M(label, { roughness: 0.15, metalness: 0.1 }), 0, 0.38, 0.335, m); glass.castShadow = false;
    return { m, glass };
  };
  const wm = machine(0.6, '#3BA8F5', '#7FC6F7'); const dm = machine(1.45, '#FF8FB1', '#FFD6E5');
  X.spin.push(wm.glass);
  // socks tumbling inside the washer
  const sock = mesh(rbox(0.12, 0.05, 0.02, 0.02), M('#F2545B'), 0.06, 0, 0.002, wm.glass); sock.castShadow = false;
  // shelf with detergents
  const sh = G(1.0, 1.55, BACK + 0.16, r); mesh(rbox(1.7, 0.05, 0.3, 0.02), M('#C98A5A'), 0, 0, 0, sh);
  [['#34C77B', -0.65, 0.3], ['#9B7BF7', -0.4, 0.24], ['#FFC93C', -0.15, 0.32], ['#3BA8F5', 0.15, 0.22], ['#FF6FA8', 0.45, 0.28]].forEach(([c, x, h]) => { mesh(rbox(0.16, h, 0.12, 0.04), M(c, { roughness: 0.4 }), x, h / 2 + 0.025, 0, sh); mesh(cyl(0.025, 0.025, 0.05, 10), M('#FFFFFF'), x, h + 0.05, 0, sh); });
  // basket with clothes
  const bk = G(2.35, 0, BACK + 0.55, r); mesh(cyl(0.3, 0.24, 0.42, 28, true), M('#fff', { map: TX.weaveTex(), side: THREE.DoubleSide, roughness: 0.9 }), 0, 0.21, 0, bk);
  mesh(cyl(0.24, 0.24, 0.02, 24), M('#C48A50'), 0, 0.01, 0, bk);
  [['#FFC93C', -0.08, 0.4], ['#3BA8F5', 0.1, 0.42], ['#FF6FA8', 0.0, 0.46]].forEach(([c, x, y], i) => { const s = mesh(sph(0.15, 14, 10), M(c, { roughness: 1 }), x, y, i * 0.05 - 0.05, bk); s.scale.set(1.3, 0.5, 1); });
  // clothesline with shirts and socks that sway
  const posts = [2.85, 4.85]; posts.forEach(x => mesh(cyl(0.025, 0.025, 2.0, 8), M('#C98A5A'), x, 1.0, BACK + 0.45, r));
  mesh(cyl(0.006, 0.006, 2.0, 4), M('#FFFFFF'), 3.85, 1.85, BACK + 0.45, r).rotation.z = Math.PI / 2;
  const cloth = [['shirt', '#3BA8F5', 3.15], ['sock', '#F2545B', 3.55], ['shirt', '#FFC93C', 3.9], ['sock', '#34C77B', 4.25], ['towel', '#FF8FB1', 4.55]];
  cloth.forEach(([k, c, x]) => {
    const h = G(x, 1.85, BACK + 0.45, r); X.sway.push(h);
    if (k === 'shirt') { mesh(rbox(0.28, 0.32, 0.02, 0.02), M(c, { roughness: 1 }), 0, -0.2, 0, h); [-1, 1].forEach(s => { const sl = mesh(rbox(0.12, 0.12, 0.02, 0.02), M(c, { roughness: 1 }), s * 0.17, -0.09, 0, h); sl.rotation.z = s * 0.6; }); }
    else if (k === 'sock') { mesh(rbox(0.07, 0.22, 0.02, 0.02), M(c, { roughness: 1 }), 0, -0.12, 0, h); mesh(rbox(0.12, 0.07, 0.02, 0.02), M(c, { roughness: 1 }), 0.03, -0.22, 0, h); }
    else mesh(rbox(0.26, 0.42, 0.015, 0.01), M(c, { roughness: 1 }), 0, -0.22, 0, h);
    mesh(rbox(0.02, 0.06, 0.03, 0.005), M('#FFE27A'), 0, -0.01, 0.01, h);
  });
  // ironing board, towels, bubbles
  const ib = G(3.75, 0, BACK + 0.98, r);
  const board = mesh(rbox(1.0, 0.04, 0.32, 0.12), M('#B7E3F8', { roughness: 0.9 }), 0, 0.82, 0, ib);
  [-1, 1].forEach(s => { const l = mesh(cyl(0.012, 0.012, 0.95, 6), M('#C0C4CC', { metalness: 0.5 }), 0, 0.42, 0, ib); l.rotation.z = s * 0.45; });
  const iron = G(0.25, 0.84, 0, ib); mesh(rbox(0.22, 0.07, 0.1, 0.03), M('#FFFFFF'), 0, 0.035, 0, iron); mesh(rbox(0.14, 0.03, 0.03, 0.01), M('#3BA8F5'), 0, 0.1, 0, iron);
  [[0.4, 1.3, '#FFC93C'], [0.4, 1.3, '#FF8FB1'], [0.4, 1.3, '#7FD1C1']].forEach(([x, z, c], i) => mesh(rbox(0.36, 0.08, 0.26, 0.04), M(c, { roughness: 1 }), x, 0.04 + i * 0.08, z, r));
  for (let i = 0; i < 6; i++) { const b = mesh(sph(0.04 + (i % 3) * 0.02, 12, 10), new THREE.MeshStandardMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.45, roughness: 0.1 }), 0.5 + i * 0.18, 1.0 + (i % 3) * 0.2, BACK + 0.8, r); b.castShadow = false; X.bubbles.push(b); }
  return r;
}

function common(root, ox, X) {
  const wall = wallTex('#FFE3CC', '#FFB98C', false); wall.wrapS = THREE.RepeatWrapping; wall.repeat.set(2, 1);
  const ft = plankTex('#F1C59A', '#E8B587'); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(2, 2);
  const r = shell(root, ox, M('#fff', { map: ft, roughness: 0.6 }), M('#fff', { map: wall }));
  // fireplace
  const fp = G(0.75, 0, BACK + 0.22, r);
  mesh(rbox(1.0, 1.1, 0.4, 0.03), M('#F2E3D3', { roughness: 0.8 }), 0, 0.55, 0, fp);
  mesh(rbox(0.6, 0.55, 0.05, 0.08), M('#3A2A20'), 0, 0.35, 0.18, fp);
  mesh(rbox(1.15, 0.07, 0.48, 0.02), M('#C98A5A'), 0, 1.12, 0.02, fp);
  const fire = G(0, 0.12, 0.15, fp); X.fire.push(fire);
  [['#FFC93C', 0, 0.16], ['#F07A1F', -0.1, 0.12], ['#F2545B', 0.1, 0.11]].forEach(([c, x, s]) => mesh(new THREE.ConeGeometry(s * 0.55, s * 1.6, 10), M(c, { emissive: c, emissiveIntensity: 1.4 }), x, s * 0.8, 0, fire).castShadow = false);
  [-0.12, 0.12].forEach(x => { const l = mesh(cyl(0.035, 0.035, 0.34, 8), M('#8A5634'), x, 0.04, 0.18, fp); l.rotation.set(0, 0.5, Math.PI / 2); });
  [['#FF6FA8', -0.35], ['#FFC93C', 0.32]].forEach(([c, x]) => mesh(cyl(0.035, 0.035, 0.18, 10), M('#FFF6EC', { emissive: '#FFF6EC', emissiveIntensity: 0.1 }), x, 1.25, 0.05, fp));
  frameOn(r, 0.75, 1.7, 2, '#FFFFFF', 0.5, 0.4);
  // sofa with cushions
  const sofa = G(2.15, 0, BACK + 0.45, r), sc = M('#3FB4A2', { roughness: 0.92 }), sc2 = M('#36A090', { roughness: 0.92 });
  mesh(rbox(1.7, 0.26, 0.78, 0.08), sc2, 0, 0.23, 0, sofa);
  [-0.41, 0.41].forEach(x => mesh(rbox(0.8, 0.16, 0.68, 0.07), sc, x, 0.42, 0.04, sofa));
  mesh(rbox(1.7, 0.6, 0.22, 0.1), sc, 0, 0.6, -0.3, sofa).rotation.x = -0.08;
  [-0.85, 0.85].forEach(x => mesh(rbox(0.2, 0.44, 0.8, 0.09), sc2, x, 0.42, 0, sofa));
  const p1 = mesh(rbox(0.3, 0.28, 0.12, 0.1), M('#FFC93C', { roughness: 0.95 }), -0.55, 0.62, -0.14, sofa); p1.rotation.set(-0.25, 0.25, 0.12);
  const p2 = mesh(rbox(0.3, 0.28, 0.12, 0.1), M('#FF8FB1', { roughness: 0.95 }), 0.55, 0.61, -0.14, sofa); p2.rotation.set(-0.25, -0.3, -0.1);
  // coffee table with a game board and tea
  const ct = G(2.15, 0, -0.95, r);
  mesh(rbox(1.0, 0.06, 0.5, 0.03), M('#D08E5C', { roughness: 0.5 }), 0, 0.42, 0, ct);
  [[-0.42, -0.18], [0.42, -0.18], [-0.42, 0.18], [0.42, 0.18]].forEach(([a, b]) => mesh(cyl(0.025, 0.02, 0.4, 8), M('#FFFFFF'), a, 0.2, b, ct));
  const board = mesh(rbox(0.34, 0.02, 0.34, 0.01), M('#fff', { map: tileTex('#FFFFFF', '#F07A1F', 6) }), -0.15, 0.46, 0, ct); board.rotation.y = 0.2;
  cup(ct, 0.25, 0.45, 0.05, '#3BA8F5'); cup(ct, 0.38, 0.45, -0.1, '#FF6FA8');
  // TV on a low cabinet, bookshelf, floor lamp
  const tv = G(3.65, 0, BACK + 0.3, r);
  mesh(rbox(0.9, 0.45, 0.4, 0.04), M('#FFFFFF', { roughness: 0.5 }), 0, 0.225, 0, tv);
  [-0.22, 0.22].forEach(x => mesh(rbox(0.4, 0.35, 0.02, 0.03), M('#FFC93C'), x, 0.225, 0.2, tv));
  mesh(rbox(0.9, 0.55, 0.06, 0.04), M('#3A2A20', { roughness: 0.3 }), 0, 0.85, -0.05, tv);
  const scr = mesh(new THREE.PlaneGeometry(0.82, 0.47), new THREE.MeshBasicMaterial({ map: TX.canvasTex(256, 160, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#7CC8FF'); gr.addColorStop(1, '#CDEBFF'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#3A2A20'; g.beginPath(); g.ellipse(128, 104, 46, 40, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(94, 80); g.lineTo(96, 40); g.lineTo(118, 66); g.fill(); g.beginPath(); g.moveTo(162, 80); g.lineTo(160, 40); g.lineTo(138, 66); g.fill(); g.fillStyle = '#FFC93C'; g.beginPath(); g.ellipse(112, 98, 6, 8, 0, 0, 7); g.ellipse(144, 98, 6, 8, 0, 0, 7); g.fill(); g.fillStyle = '#9ED8B5'; g.fillRect(0, h - 20, w, 20); }) }), 0, 0.85, -0.015, tv);
  scr.castShadow = false;
  const bs = G(4.75, 0, BACK + 0.25, r);
  mesh(rbox(0.7, 1.8, 0.36, 0.03), M('#F2A766', { roughness: 0.6 }), 0, 0.9, 0, bs);
  [0.35, 0.8, 1.25].forEach(y => bookRow(bs, -0.3, y, 0.05, 6, y > 1));
  mesh(sph(0.08, 14, 10), M('#3BA8F5'), 0.2, 1.88, 0, bs);
  rug(r, 2.3, 0.15, 1.6, 1.0, '#FFE27A', '#FFD27A');
  // cat tower in the front corner
  const tw = G(0.4, 0, 1.2, r);
  mesh(rbox(0.5, 0.06, 0.5, 0.03), M('#B9783F'), 0, 0.03, 0, tw);
  mesh(cyl(0.06, 0.06, 0.6, 12), M('#fff', { map: TX.weaveTex() }), 0, 0.33, 0, tw);
  mesh(cyl(0.22, 0.22, 0.06, 24), M('#9B7BF7', { roughness: 1 }), 0, 0.64, 0, tw);
  const ball = mesh(sph(0.06, 12, 10), M('#fff', { map: TX.yarnTex('#FF6FA8') }), 0.15, 0.5, 0.1, tw); X.bob.push(ball);
  return r;
}

// a wooden arrow signboard: post + arrow plank with the next room and its unit
function signboard(p, x, z, lines, col = '#E7A15F', ph = 1.95) {
  const s = G(x, 0, z, p);
  mesh(cyl(0.04, 0.05, ph, 10), M('#A0663C', { roughness: 0.8 }), 0, ph / 2, 0, s);
  mesh(sph(0.055, 10, 8), M('#A0663C'), 0, ph + 0.02, 0, s);
  const shape = new THREE.Shape(); const w = 1.0, h = 0.44, tip = 0.2;
  shape.moveTo(-w / 2, -h / 2); shape.lineTo(w / 2, -h / 2); shape.lineTo(w / 2 + tip, 0); shape.lineTo(w / 2, h / 2); shape.lineTo(-w / 2, h / 2); shape.lineTo(-w / 2, -h / 2);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2 });
  const py = ph - 0.32, px = -0.74;
  mesh(geo, M(col, { roughness: 0.7 }), px, py, 0.03, s);
  const face = mesh(new THREE.PlaneGeometry(w + 0.04, h), M('#fff', { map: textTex(lines, { w: 512, h: 224, fg: '#5A3418', sub: '#7A4A26' }), transparent: true, roughness: 0.8 }), px, py, 0.1, s);
  face.castShadow = false;
  tag(s, 'sign'); return s;
}
function roof(p, w) {
  const t = TX.canvasTex(256, 128, (g, W, H) => { g.fillStyle = '#E8875A'; g.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 21) for (let x = (y / 21 % 2) * 16; x < W; x += 32) { g.fillStyle = '#D9703F'; g.beginPath(); g.arc(x + 16, y + 21, 16, Math.PI, 0); g.fill(); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x + 6, y + 8, 6, 3); } });
  t.wrapS = THREE.RepeatWrapping; t.repeat.set(w / 1.2, 1);
  const r = mesh(new THREE.PlaneGeometry(w, 1.5), M('#fff', { map: t, roughness: 0.8, side: THREE.DoubleSide }), w / 2, WALLH + 0.42, BACK - 0.55, p);
  r.rotation.x = -0.95; r.castShadow = false;
  mesh(rbox(w, 0.1, 0.14, 0.04), M('#C9653A'), w / 2, WALLH + 0.04, BACK + 0.06, p);
  return r;
}

// decorations on a room's left or right wall: framed pictures, a flower shelf, a lamp, a wall clock.
// side +1 is the wall on the room's left (it faces +x), side -1 the wall on its right. Garden walls get ivy and a window box.
const PICS = {}; const picTex = (k) => PICS[k] || (PICS[k] = TX.pictureTex(k));
const FRAME_COLS = ['#FFC93C', '#FF6FA8', '#3BA8F5', '#34C77B', '#9B7BF7', '#F07A1F'];
function sideDecor(root, x, side, kind, seed) {
  const g = G(x + side * 0.085, 0, 0, root); g.rotation.y = side * Math.PI / 2;
  const lx = (z) => side > 0 ? -z : z;          // world z -> local x on this wall
  const col = (k) => FRAME_COLS[(seed + k) % FRAME_COLS.length];
  const frame = (z, y, w, h, k) => {
    const f = G(lx(z), y, 0, g);
    mesh(rbox(w, h, 0.04, 0.015), M(col(k), { roughness: 0.5 }), 0, 0, 0.02, f).castShadow = false;
    mesh(new THREE.PlaneGeometry(w - 0.08, h - 0.08), M('#fff', { map: picTex((seed + k) % 4), roughness: 0.6 }), 0, 0, 0.042, f).castShadow = false;
    return f;
  };
  const shelf = (z, y, cols) => {
    const sh = G(lx(z), y, 0, g);
    mesh(rbox(0.62, 0.04, 0.2, 0.01), M('#C98A5A', { roughness: 0.6 }), 0, 0, 0.1, sh);
    [-0.22, 0.22].forEach(a => mesh(rbox(0.03, 0.1, 0.12, 0.01), M('#A0663C'), a, -0.06, 0.06, sh).castShadow = false);
    flowerPot(sh, -0.14, 0.1, 0.02, 0.8, ['#F07A4F', '#3BA8F5', '#FFFFFF', '#9B7BF7'][seed % 4], cols);
    const bk = G(0.16, 0.02, 0.1, sh); [['#FF6FA8', 0.16], ['#3BA8F5', 0.13], ['#FFC93C', 0.18]].forEach(([c, h], i) => mesh(rbox(0.035, h, 0.12, 0.006), M(c), i * 0.04, h / 2, 0, bk));
    return sh;
  };
  const lamp = (z, y) => {
    const l = G(lx(z), y, 0, g);
    mesh(rbox(0.08, 0.14, 0.03, 0.01), M('#C9A26B', { metalness: 0.4, roughness: 0.4 }), 0, 0, 0.015, l);
    mesh(cyl(0.012, 0.012, 0.14, 6), M('#C9A26B', { metalness: 0.4 }), 0, 0.03, 0.09, l).rotation.x = Math.PI / 2;
    mesh(cyl(0.06, 0.1, 0.14, 18, true), M('#FFE9B8', { side: THREE.DoubleSide, emissive: '#FFC56B', emissiveIntensity: 0.6 }), 0, 0.1, 0.16, l).castShadow = false;
  };
  const clock = (z, y) => {
    const c = G(lx(z), y, 0, g);
    mesh(cyl(0.17, 0.17, 0.04, 28), M(col(2), { roughness: 0.4 }), 0, 0, 0.02, c).rotation.x = Math.PI / 2;
    mesh(new THREE.CircleGeometry(0.14, 28), M('#FFFDF7'), 0, 0, 0.043, c).castShadow = false;
    [[0.07, 0.4], [0.1, 2.1]].forEach(([len, a]) => { const h = mesh(rbox(0.012, len, 0.005, 0.002), M('#3A2A20'), Math.sin(a) * len / 2, Math.cos(a) * len / 2, 0.047, c); h.rotation.z = -a; h.castShadow = false; });
    // two cat ears on top
    [-1, 1].forEach(sd => mesh(new THREE.ConeGeometry(0.05, 0.08, 3), M(col(2)), sd * 0.1, 0.17, 0.02, c).rotation.z = -sd * 0.35);
  };
  const ivy = (z, y, n) => { for (let i = 0; i < n; i++) { const a = i * 2.39 + seed; const lf = mesh(sph(0.09 + (i % 3) * 0.02, 10, 8), M(i % 4 === 3 ? '#FF6FA8' : i % 2 ? '#4CBF7A' : '#3EAA6A', { roughness: 0.85 }), lx(z) + Math.cos(a) * 0.32 * Math.sqrt(i / n), y + Math.sin(a) * 0.5 * Math.sqrt(i / n), 0.05, g); lf.scale.set(1, 1, 0.45); lf.castShadow = false; } };

  // a hanging planter on a bracket, with trailing leaves and flowers: it stands out from the wall, so it reads from the camera
  const hanger = (z, y) => {
    const hg = G(lx(z), y, 0, g);
    mesh(rbox(0.04, 0.04, 0.4, 0.01), M('#3A2A20'), 0, 0, 0.2, hg).castShadow = false;
    mesh(cyl(0.004, 0.004, 0.3, 4), M('#3A2A20'), 0, -0.15, 0.36, hg).castShadow = false;
    mesh(new THREE.LatheGeometry([[0, 0], [0.12, 0.02], [0.15, 0.14], [0.14, 0.16]].map(([u, v]) => V2(u, v)), 20), M(col(3), { roughness: 0.6, side: THREE.DoubleSide }), 0, -0.45, 0.36, hg);
    for (let i = 0; i < 14; i++) { const a = i * 2.4, r = 0.1 + (i % 3) * 0.03; const lf = mesh(sph(i % 5 === 4 ? 0.04 : 0.065, 8, 6), M(i % 5 === 4 ? ['#FF6FA8', '#FFC93C', '#FFFFFF'][i % 3] : i % 2 ? '#4CBF7A' : '#3EAA6A', { roughness: 0.8 }), Math.cos(a) * r, -0.3 - (i % 7) * 0.07 * (i % 2 ? 1.6 : 0.6), 0.36 + Math.sin(a) * r, hg); lf.scale.y = 0.7; lf.castShadow = false; }
  };
  if (kind === 'garden') {
    ivy(-1.85, 1.3, 22); ivy(1.3, 1.6, 16);
    // a window with a flower box
    const w = G(lx(1.25), 1.15, 0, g);
    mesh(rbox(0.62, 0.48, 0.05, 0.02), M('#FFFFFF'), 0, 0.3, 0.025, w); mesh(new THREE.PlaneGeometry(0.52, 0.38), M('#BFE8F5', { roughness: 0.15 }), 0, 0.3, 0.052, w).castShadow = false;
    mesh(rbox(0.66, 0.14, 0.18, 0.03), M('#C98A5A', { roughness: 0.7 }), 0, 0, 0.09, w);
    for (let i = 0; i < 7; i++) { const fl = mesh(sph(0.045, 8, 6), M(['#FF6FA8', '#FFC93C', '#FFFFFF', '#9B7BF7'][i % 4]), -0.26 + i * 0.087, 0.1, 0.09, w); fl.castShadow = false; }
    lamp(-0.85, 1.75); hanger(0.6, 2.2);
    return g;
  }
  if (kind === 'lobby') {
    frame(-1.3, 3.3, 0.7, 0.55, 0); frame(-0.2, 3.35, 0.42, 0.5, 1);
    if (side > 0) { frame(-1.35, 1.55, 0.5, 0.42, 3); lamp(-0.75, 1.75); }
    shelf(1.3, 1.1, ['#FF6FA8', '#FFC93C', '#FFFFFF']); frame(1.3, 1.65, 0.42, 0.34, 4); hanger(1.0, 2.5);
    return g;
  }
  // indoor rooms: a gallery of pictures towards the back, a lamp by the door, a flower shelf and a clock up front
  frame(-1.3, 1.55, 0.56, 0.44, 0); frame(-1.55, 2.08, 0.3, 0.34, 1); frame(-1.0, 2.1, 0.3, 0.3, 2);
  if (side > 0) lamp(-0.78, 1.72);
  if (seed % 2) { shelf(1.28, 1.05, ['#FF6FA8', '#FFC93C', '#9B7BF7']); clock(1.28, 1.75); }
  else { clock(1.28, 1.8); shelf(1.28, 1.1, ['#FF8F5A', '#FFFFFF', '#FF6FA8']); }
  hanger(side > 0 ? 1.0 : -1.85, 2.3);
  if (side < 0) plant(g, lx(1.45), 0.32, 0.9, col(4));
  return g;
}

// ---------------------------------------------------------------- mount
export function mountHousePath(host, opts = {}) {
  const emit = (t, d) => { try { opts.onEvent && opts.onEvent(t, d); } catch (e) { console.warn(e); } };
  const audio = new CatAudio(); audio.on = opts.sound !== false;
  const units = opts.units || [];
  const N = units.length;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const cv = renderer.domElement; cv.style.cssText = 'display:block;width:100%;height:100%;touch-action:none;outline:none'; host.appendChild(cv);
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#CDEBFF');
  const camera = new THREE.PerspectiveCamera(60, 1, 0.05, 80); camera.rotation.order = 'YXZ';
  const hemi = new THREE.HemisphereLight('#FFF2E2', '#D9A27A', 1.2); scene.add(hemi);
  const sun = new THREE.DirectionalLight('#FFF1DC', 2.0); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -4.5, right: 4.5, top: 4, bottom: -4, near: 1, far: 20 });
  sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.02; scene.add(sun); scene.add(sun.target);

  // ---- build the house ----
  const X = { clouds: [], sway: [], bob: [], leaves: [], spin: [], fire: [], bubbles: [] };
  const root = G(0, 0, 0, scene);
  const builders = { kitchen: (o) => kitchen(root, o, false, X), kitchen2: (o) => kitchen(root, o, true, X), bedroom: (o) => bedroom(root, o, X), garden: (o) => garden(root, o, X), lobby: (o) => lobby(root, o, X), laundry: (o) => laundry(root, o, X), common: (o) => common(root, o, X) };
  const rooms = [];
  for (let i = 0; i < N; i++) {
    const kind = HOUSE[(units[i].room ?? i) % HOUSE.length];
    const rm = builders[kind.id](i * RW); rooms.push(rm);
    if (i > 0) {
      const a = roomKind(units, i - 1), b = kind.id, tall = a === 'lobby' || b === 'lobby' || a === 'garden' || b === 'garden';
      partition(root, i * RW, a === 'garden' || b === 'garden' ? '#FFE9D2' : '#FFF1E2', { h: tall ? LOBBY_H : WALLH, soffit: (a === 'lobby' || b === 'lobby') && a !== 'garden' && b !== 'garden' });
      sideDecor(root, i * RW, -1, a, i * 2); sideDecor(root, i * RW, 1, b, i * 2 + 1);
    }
  }
  // end walls: solid, from the back wall to behind the camera
  partition(root, 0, '#FFF1E2', { solid: true, h: LOBBY_H }); partition(root, N * RW, '#FFF1E2', { solid: true, h: LOBBY_H });
  if (N) { sideDecor(root, 0, 1, roomKind(units, 0), 1); sideDecor(root, N * RW, -1, roomKind(units, N - 1), N * 2); }

  // ---- stations, chests, books, signs ----
  const pick = [], stations = [], chests = [], books = [];
  const cur = opts.current || { u: 0, j: 0 };
  const tex = {};
  const getMat = (state, n, col) => { const k = state + n + col; return tex[k] || (tex[k] = matTex(state, n, col)); };
  for (let u = 0; u < N; u++) {
    const U = units[u], ox = u * RW;
    MATS.forEach(([mx, mz], j) => {
      const state = U.locked ? 'locked' : U.done[j] ? 'done' : (u === cur.u && j === cur.j) ? 'next' : 'open';
      const col = (U.skills && U.skills[j] && U.skills[j].color) || '#F07A1F';
      const g = G(ox + mx, 0, mz, root);
      mesh(cyl(0.34, 0.36, 0.06, 40), M(state === 'done' ? '#2BAE69' : state === 'locked' ? '#B8A898' : shadeHex(col, 0.85), { roughness: 0.6 }), 0, 0.03, 0, g);
      const top = mesh(new THREE.CircleGeometry(0.33, 40), M('#fff', { map: getMat(state === 'next' ? 'open' : state, j + 1, col), roughness: 0.55 }), 0, 0.062, 0, g); top.rotation.x = -Math.PI / 2; top.castShadow = false;
      const st = { u, j, g, state, pos: V3(ox + mx, 0, mz) };
      if (state === 'next') {
        const ring = mesh(new THREE.TorusGeometry(0.42, 0.025, 8, 48), new THREE.MeshBasicMaterial({ color: '#FFC93C', transparent: true, opacity: 0.9 }), 0, 0.07, 0, g); ring.rotation.x = Math.PI / 2; ring.castShadow = false; st.ring = ring;
        const arrow = G(0, 1.25, 0, g); st.arrow = arrow;
        mesh(new THREE.ConeGeometry(0.11, 0.2, 4), M('#F07A1F', { emissive: '#F07A1F', emissiveIntensity: 0.35 }), 0, 0, 0, arrow).rotation.x = Math.PI;
        mesh(rbox(0.07, 0.14, 0.07, 0.02), M('#F07A1F', { emissive: '#F07A1F', emissiveIntensity: 0.35 }), 0, 0.15, 0, arrow);
      }
      tag(g, 'station', { u, j }); pick.push(g); stations.push(st);
    });
    // chest after lesson 3
    const c = G(ox + CHEST[0], 0, CHEST[1], root); c.rotation.y = -0.25;
    const opened = !!U.chest, ready = !U.locked && U.done.slice(0, 3).every(Boolean) && !opened;
    mesh(rbox(0.42, 0.26, 0.3, 0.04), M(U.locked ? '#BFA58A' : '#C98A5A', { roughness: 0.6 }), 0, 0.13, 0, c);
    mesh(rbox(0.44, 0.04, 0.32, 0.01), M('#FFC93C', { metalness: 0.3, roughness: 0.4 }), 0, 0.2, 0, c);
    const lid = G(0, 0.26, -0.15, c);
    mesh(rbox(0.43, 0.12, 0.31, 0.05), M(U.locked ? '#BFA58A' : '#D99A62', { roughness: 0.6 }), 0, 0.06, 0.15, lid);
    mesh(rbox(0.06, 0.08, 0.03, 0.01), M('#FFC93C', { metalness: 0.3 }), 0, 0.0, 0.31, lid);
    if (opened) { lid.rotation.x = -1.1; mesh(sph(0.1, 12, 8), M('#FFC93C', { emissive: '#FFB347', emissiveIntensity: 0.5 }), 0, 0.22, 0, c).scale.y = 0.5; }
    chests.push({ u, g: c, lid, ready, opened }); tag(c, 'chest', { u }); pick.push(c);
    // the story book at the end of the room: a lectern with an open book, a star floats over it once the unit is done
    const b = G(ox + BOOK[0], 0, BOOK[1], root); const allDone = !U.locked && U.done.every(Boolean);
    const lw = M('#A0663C', { roughness: 0.6 });
    mesh(cyl(0.2, 0.24, 0.05, 20), lw, 0, 0.025, 0, b);
    mesh(cyl(0.06, 0.08, 0.6, 12), lw, 0, 0.32, 0, b);
    const bk = G(0, 0.64, 0.02, b); bk.rotation.x = 0.55;
    mesh(rbox(0.56, 0.04, 0.4, 0.015), lw, 0, -0.03, 0, bk);
    mesh(rbox(0.52, 0.03, 0.36, 0.012), M(U.locked ? '#B8A898' : (U.color || '#9B7BF7'), { roughness: 0.6 }), 0, 0.0, 0, bk);
    [-1, 1].forEach(sd => { const pg = mesh(rbox(0.24, 0.025, 0.32, 0.01), M('#FFFDF7', { roughness: 0.8 }), sd * 0.125, 0.03, 0, bk); pg.rotation.z = -sd * 0.1; });
    mesh(rbox(0.02, 0.005, 0.2, 0.002), M('#F2545B'), 0.02, 0.05, 0.14, bk);
    let glow = null;
    const stS = new THREE.Shape(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? 0.05 : 0.12, a = k / 10 * Math.PI * 2 + Math.PI / 2; k ? stS.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : stS.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    glow = mesh(new THREE.ExtrudeGeometry(stS, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 1 }), M(allDone ? '#FFC93C' : '#E3D6C8', { emissive: allDone ? '#FFB347' : '#000000', emissiveIntensity: allDone ? 0.6 : 0, roughness: 0.4 }), 0, 1.05, 0, b);
    glow.castShadow = false;
    books.push({ u, g: b, glow, bk }); tag(b, 'book', { u }); pick.push(b);
    // the signboard to the next room
    const nxt = u + 1 < N ? units[u + 1] : null;
    const nextRoom = nxt ? HOUSE[(nxt.room ?? u + 1) % 7].name : (opts.nextLabel || 'Upstairs');
    const sg = signboard(root, ox + SIGN[0], SIGN[1], [nextRoom, nxt ? `Unit ${nxt.num} · ${nxt.name}` : (opts.nextSub || 'Next chapter')], nxt && nxt.locked ? '#CDB59C' : '#E7A15F');
    sg.userData.data = { u: u + 1 }; pick.push(sg);
  }
  // a welcome sign at the start
  // (the HUD names the first room, so no welcome sign is needed)

  // ---- the stepping-stone path through every mat and doorway ----
  const ctrl = [V3(-0.05, 0, DOOR_Z)];
  for (let u = 0; u < N; u++) { MATS.forEach(([mx, mz]) => ctrl.push(V3(u * RW + mx, 0, mz))); ctrl.push(V3((u + 1) * RW, 0, DOOR_Z)); }
  const curve = new THREE.CatmullRomCurve3(ctrl, false, 'catmullrom', 0.35);
  const L = curve.getLength(), SAMPLES = Math.max(200, Math.round(L * 40));
  const pts = curve.getSpacedPoints(SAMPLES);
  const idxOf = (p) => { let bi = 0, bd = 1e9; for (let i = 0; i < pts.length; i++) { const d = pts[i].distanceToSquared(p); if (d < bd) { bd = d; bi = i; } } return bi; };
  stations.forEach(s => { s.idx = idxOf(s.pos); });
  const curSt = stations.find(s => s.u === cur.u && s.j === cur.j) || stations[0];
  const curIdx = curSt ? curSt.idx : 0;
  const stoneGeo = new THREE.CylinderGeometry(0.075, 0.085, 0.025, 14);
  const stoneDone = M('#FFB57A', { roughness: 0.7 }), stoneOpen = M('#FFF6EC', { roughness: 0.7 }), stoneLock = M('#E3D6C8', { roughness: 0.8 });
  const step = Math.round(SAMPLES / L * 0.24);
  for (let i = 0; i < pts.length; i += step) {
    const p = pts[i]; if (stations.some(s => Math.hypot(s.pos.x - p.x, s.pos.z - p.z) < 0.45)) continue;
    const u = clamp(Math.floor(p.x / RW), 0, N - 1); const locked = units[u] && units[u].locked;
    const s = mesh(stoneGeo, i < curIdx ? stoneDone : locked ? stoneLock : stoneOpen, p.x, 0.012, p.z, root); s.castShadow = false;
    s.scale.set(1 + ((i * 7) % 5) * 0.06, 1, 0.8 + ((i * 3) % 4) * 0.06); s.rotation.y = i;
  }

  // ---- Neko ----
  const cat = buildCat(opts.coat); scene.add(cat.group); cat.group.scale.setScalar(1.15);
  const C = { idx: curIdx, target: curIdx, onArrive: null, heading: 0 };
  const placeCat = () => { const p = pts[C.idx]; cat.group.position.set(p.x - 0.42, 0, p.z + 0.05); };
  placeCat(); cat.P.sit = 1;

  // ---- particles ----
  const ptex = {}, parts = [];
  function puff(kind, pos, n = 1, o = {}) {
    ptex[kind] = ptex[kind] || TX.spriteTex(kind);
    for (let i = 0; i < n; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ptex[kind], transparent: true, depthWrite: false }));
      s.position.copy(pos).add(V3((Math.random() - 0.5) * (o.spread || 0.3), Math.random() * 0.05, (Math.random() - 0.5) * 0.2)); s.scale.set(0.001, 0.001, 1); scene.add(s);
      parts.push({ s, v: V3((Math.random() - 0.5) * 0.3, (o.up || 0.6) * (0.8 + Math.random() * 0.4), 0), life: 0, max: (o.life || 1.4), sz: (o.size || 0.16) * (0.8 + Math.random() * 0.4), delay: i * (o.stagger || 0.08) });
    }
  }
  function stepParts(dt) {
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; if (p.delay > 0) { p.delay -= dt; continue; }
      p.life += dt; const u = p.life / p.max; if (u >= 1) { scene.remove(p.s); p.s.material.dispose(); parts.splice(i, 1); continue; }
      p.s.position.addScaledVector(p.v, dt); const sc = p.sz * (u < 0.2 ? ease.back(u / 0.2) : 1); p.s.scale.set(sc, sc, 1); p.s.material.opacity = u > 0.65 ? 1 - (u - 0.65) / 0.35 : 1;
    }
  }

  // ---- camera: standing inside the house, looking at the back wall, sliding along x ----
  // It sits behind the open fourth wall, under the ceiling, and is fitted so the paw mats sit in the free band
  // between the top HUD and the lesson card, with the back wall's furniture above them.
  const CAMZ = FRONT + 4.4;
  const cam = { x: 0, v: 0, follow: true, y: 1.6, pitch: 0.3, dz: 0, g: null, minX: 1.4, maxX: 1.4 };
  function placeCamera(x) { camera.position.set(x, cam.y, CAMZ + cam.dz); camera.rotation.set(-cam.pitch, 0, 0); camera.updateMatrixWorld(); }
  let W = 1, H = 1;
  const ndcY = (p) => { const q = p.clone().project(camera); return q.y; };
  function fit() {
    const r = host.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
    renderer.setSize(W, H, false); camera.aspect = W / H;
    const pad = opts.pad || { top: 0.14, bottom: 0.3 };
    // about 3.6 m of the mat line across a phone, more on wide screens, without a fish-eye look
    const dMat = CAMZ - DOOR_Z, half = clamp(1.8 * Math.max(1, (W / H) / 0.47) ** 0.6, 1.8, 6);
    camera.fov = clamp(2 * Math.atan(half / dMat / camera.aspect) * 180 / Math.PI, 38, 68); camera.updateProjectionMatrix();
    // the mats' front edge sits just above the card, the top of the counters just under the HUD
    const A = V3(0, 0, 1.0), B = V3(0, 1.9, BACK), ya = -1 + pad.bottom * 2 + 0.06, yb = 1 - pad.top * 2 - 0.02;
    let best = 1e9, by = 1.6, bp = 0.3;
    for (let y = 0.9; y <= 2.3; y += 0.02) for (let pdeg = 0; pdeg <= 40; pdeg += 0.25) {
      cam.y = y; cam.pitch = pdeg * Math.PI / 180; placeCamera(0);
      const e = (ndcY(A) - ya) ** 2 + (ndcY(B) - yb) ** 2 * 0.6 + (y - 1.6) ** 2 * 0.002;
      if (e < best) { best = e; by = y; bp = cam.pitch; }
    }
    cam.y = by; cam.pitch = bp; placeCamera(0);
    // keep the camera from looking past the end walls at the mat line
    const vis = Math.tan(camera.fov * Math.PI / 360) * camera.aspect * dMat;
    cam.minX = Math.min(RW / 2, Math.max(0.9, vis - 0.6)); cam.maxX = Math.max(cam.minX, N * RW - cam.minX);
  }
  const ro = new ResizeObserver(() => { fit(); }); ro.observe(host); fit();
  const minX = () => cam.minX, maxX = () => cam.maxX;
  cam.x = clamp(pts[curIdx].x, minX(), maxX());
  const worldPerPx = () => 2 * Math.tan(camera.fov * Math.PI / 360) * (CAMZ - DOOR_Z) * camera.aspect / W;
  // a smooth, timed glide from room to room: ease in and out, and step back a little in the middle so the rooms flow into each other
  const easeIO = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function glideTo(x) { const to = clamp(x, minX(), maxX()), d = Math.abs(to - cam.x); if (d < 0.02) return; cam.follow = false; cam.v = 0; cam.g = { from: cam.x, to, t: 0, dur: clamp(0.9 + d * 0.18, 1.0, 2.6), back: Math.min(1.1, d * 0.16) }; }

  // ---- input: drag to scroll, tap to pick ----
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let down = null, lastRoom = -1;
  const onDown = (e) => { audio.c; cv.setPointerCapture && cv.setPointerCapture(e.pointerId); down = { x: e.clientX, y: e.clientY, cx: cam.x, t: performance.now(), lx: e.clientX, lt: performance.now() }; cam.v = 0; cam.follow = false; cam.g = null; };
  const onMove = (e) => {
    if (!down) return; const now = performance.now();
    cam.x = clamp(down.cx - (e.clientX - down.x) * worldPerPx(), minX() - 0.5, maxX() + 0.5);
    const dtm = Math.max(1, now - down.lt); cam.v = -(e.clientX - down.lx) * worldPerPx() / (dtm / 1000); down.lx = e.clientX; down.lt = now;
  };
  const onUp = (e) => {
    if (!down) return; const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y) > 10; down = null;
    if (moved) return; cam.v = 0;
    const r = cv.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects([cat.group, ...pick], true);
    for (const h of hits) { let o = h.object; while (o && !o.userData.pick) o = o.parent; if (o) { tap(o, h.point); return; } }
  };
  const onWheel = (e) => { e.preventDefault(); cam.follow = false; cam.g = null; cam.x = clamp(cam.x + (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * worldPerPx(), minX(), maxX()); };
  cv.addEventListener('pointerdown', onDown); cv.addEventListener('pointermove', onMove); cv.addEventListener('pointerup', onUp);
  cv.addEventListener('pointercancel', () => { down = null; }); cv.addEventListener('wheel', onWheel, { passive: false });

  const wig = [];
  const wiggle = (o, a = 0.5) => wig.push({ o, t: 0, a, s0: o.scale.clone() });
  function walkTo(idx, then) {
    C.target = clamp(idx, 0, pts.length - 1); C.onArrive = then || null; cam.follow = true; cam.g = null; cat.P.sit = 0;
    if (Math.abs(C.target - C.idx) < 2) { C.idx = C.target; const f = C.onArrive; C.onArrive = null; f && f(); }
  }
  function tap(o, point) {
    const k = o.userData.pick, d = o.userData.data || {};
    if (k === 'cat') { audio.meow(Math.random() < 0.2 ? 'long' : 'normal'); cat.P.happy = 1; setTimeout(() => cat.P.happy = 0, 900); puff('heart', cat.group.position.clone().setY(0.8), 2); emit('cat'); return; }
    if (k === 'station') {
      const st = stations.find(s => s.u === d.u && s.j === d.j); wiggle(o, 0.3);
      if (!st || st.state === 'locked') { audio.tone(220, 0.12, 'triangle', 0.08); emit('locked', d); return; }
      audio.pop(); walkTo(st.idx, () => { cat.P.happy = 1; setTimeout(() => cat.P.happy = 0, 700); emit('station', { u: d.u, j: d.j, state: st.state }); });
      return;
    }
    if (k === 'chest') {
      const c = chests.find(x => x.u === d.u); wiggle(o, 0.4);
      if (c && c.ready && !c.opened) { c.opened = true; c.ready = false; c.anim = 0; audio.sparkle(); puff('fish', c.g.position.clone().setY(0.5), 6, { spread: 0.5, stagger: 0.06, up: 0.9 }); puff('star', c.g.position.clone().setY(0.6), 3, { spread: 0.6 }); emit('chest', { u: d.u, open: true }); }
      else { audio.tone(300, 0.1, 'triangle', 0.08); emit('chest', { u: d.u, open: false, opened: c && c.opened }); }
      return;
    }
    if (k === 'book') { wiggle(o, 0.4); audio.chime(); emit('book', { u: d.u, done: !units[d.u].locked && units[d.u].done.every(Boolean) }); return; }
    if (k === 'sign') { wiggle(o, 0.5); audio.click(); const u = clamp(d.u ?? 0, 0, N - 1); glideTo(u * RW + RW / 2); emit('sign', { u: d.u }); return; }
  }

  // ---- loop ----
  let alive = true, raf = 0, last = performance.now(), intro = 0;
  function frame() {
    if (!alive) return;
    if (!host.isConnected) { destroy(); return; }
    raf = requestAnimationFrame(frame); if (document.hidden) return;
    const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000), t = now / 1000; last = now;
    intro = Math.min(1, intro + dt / 1.2);
    // Neko walks along the path
    if (C.idx !== C.target) {
      const dir = Math.sign(C.target - C.idx), dist = Math.abs(C.target - C.idx);
      const speed = Math.max(SAMPLES / L * 1.6, dist / 1.6); // samples per second, never more than ~1.6 s
      const stepN = Math.max(1, Math.round(speed * dt));
      const prev = pts[C.idx]; C.idx = dir > 0 ? Math.min(C.target, C.idx + stepN) : Math.max(C.target, C.idx - stepN);
      const p = pts[C.idx]; const ang = Math.atan2(p.x - prev.x, p.z - prev.z);
      C.heading += (((ang - C.heading + Math.PI * 3) % (Math.PI * 2)) - Math.PI) * Math.min(1, dt * 10);
      cat.P.walk = Math.min(1, cat.P.walk + dt * 6); cat.P.walkPh += dt * 14; cat.P.sit = Math.max(0, cat.P.sit - dt * 5);
      cat.group.position.set(p.x, 0, p.z + 0.02); cat.group.rotation.y = C.heading;
      if (C.idx === C.target) { const f = C.onArrive; C.onArrive = null; setTimeout(() => f && f(), 220); }
    } else {
      cat.P.walk = Math.max(0, cat.P.walk - dt * 6);
      if (cat.P.walk < 0.05) { cat.P.sit += (1 - cat.P.sit) * (1 - Math.exp(-dt * 6)); C.heading += (0.35 - C.heading) * Math.min(1, dt * 4); cat.group.rotation.y = C.heading; }
    }
    // camera
    cam.dz = 0;
    if (cam.g) { const g = cam.g; g.t = Math.min(1, g.t + dt / g.dur); cam.x = g.from + (g.to - g.from) * easeIO(g.t); cam.dz = Math.sin(Math.PI * g.t) * g.back; if (g.t >= 1) cam.g = null; }
    else if (cam.follow) cam.x += (clamp(cat.group.position.x, minX(), maxX()) - cam.x) * (1 - Math.exp(-dt * 2.2));
    else if (!down && Math.abs(cam.v) > 0.01) { cam.x = clamp(cam.x + cam.v * dt, minX(), maxX()); cam.v *= Math.exp(-dt * 3); }
    if (!down && !cam.g) cam.x += (clamp(cam.x, minX(), maxX()) - cam.x) * (1 - Math.exp(-dt * 8));
    // a gentle walk-in when the house opens, and a soft sway so the room feels alive
    const iz = (1 - ease.out(intro)) * 1.4;
    cam.dz += iz; placeCamera(cam.x + (1 - ease.out(intro)) * -0.8);
    sun.position.set(cam.x + 2.5, 6, 4); sun.target.position.set(cam.x, 0, -0.5);
    const room = clamp(Math.floor(cam.x / RW), 0, N - 1); if (room !== lastRoom) { lastRoom = room; emit('room', { u: room }); }
    // living details
    X.clouds.forEach(c => { c.material.map.offset.x = (t * 0.01) % 1; });
    X.sway.forEach((o, i) => { o.rotation.z = Math.sin(t * 1.3 + i) * 0.05; });
    X.leaves.forEach((o, i) => { o.rotation.z = Math.sin(t * 1.1 + i) * 0.03; });
    X.bob.forEach((o, i) => { o.position.y += Math.sin(t * 3 + i) * 0.0015; });
    X.spin.forEach(o => { o.rotation.z = t * 2.4; });
    X.fire.forEach(o => { o.scale.y = 1 + Math.sin(t * 9) * 0.08 + Math.sin(t * 13) * 0.05; });
    X.bubbles.forEach((b, i) => { b.position.y = 1.0 + ((t * 0.18 + i * 0.37) % 1.3); b.material.opacity = 0.45 * (1 - ((t * 0.18 + i * 0.37) % 1.3) / 1.3); });
    stations.forEach(s => {
      if (s.ring) { const k = (t * 0.9) % 1; s.ring.scale.setScalar(1 + k * 0.35); s.ring.material.opacity = 0.9 * (1 - k); }
      if (s.arrow) { s.arrow.position.y = 1.2 + Math.abs(Math.sin(t * 3)) * 0.14; s.arrow.rotation.y = t * 1.5; }
    });
    chests.forEach(c => {
      if (c.ready) { c.g.rotation.z = Math.sin(t * 10) * 0.03 * (Math.sin(t * 1.7) > 0.6 ? 1 : 0); if (Math.random() < dt * 1.2) puff('star', c.g.position.clone().setY(0.45), 1, { size: 0.1, up: 0.4, spread: 0.4 }); }
      if (c.anim != null) { c.anim = Math.min(1, c.anim + dt * 2.5); c.lid.rotation.x = -1.1 * ease.back(c.anim); if (c.anim >= 1) c.anim = null; }
    });
    books.forEach((b, i) => { if (b.glow) { b.glow.rotation.y = t * 1.6 + i; b.glow.position.y = 1.05 + Math.sin(t * 2 + i) * 0.04; } });
    for (let i = wig.length - 1; i >= 0; i--) { const w = wig[i]; w.t += dt; const u = w.t / 0.5; if (u >= 1) { w.o.scale.copy(w.s0); wig.splice(i, 1); continue; } const k = Math.sin(u * Math.PI * 3) * (1 - u) * 0.12 * w.a; w.o.scale.set(w.s0.x * (1 + k), w.s0.y * (1 - k), w.s0.z * (1 + k)); }
    stepParts(dt);
    cat.update(dt, camera.position);
    renderer.render(scene, camera);
  }
  frame();

  function destroy() {
    if (!alive) return; alive = false; cancelAnimationFrame(raf); ro.disconnect(); audio.dispose(); try { audio.ctx && audio.ctx.close(); } catch (e) {}
    scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { m.map && m.map.dispose(); m.dispose(); }); });
    renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) {} cv.remove();
  }
  return {
    destroy,
    goToStation: (u, j, then) => { const s = stations.find(x => x.u === u && x.j === j); if (s) walkTo(s.idx, then); },
    showRoom: (u) => { glideTo(clamp(u, 0, N - 1) * RW + RW / 2); },
    focusCat: () => { cam.follow = true; cam.g = null; },
    react: (kind) => { const top = cat.group.position.clone().setY(0.8); if (kind === 'star') { puff('star', top, 5, { spread: 0.5 }); audio.sparkle(); } else if (kind === 'fish') puff('fish', top, 4, { spread: 0.5 }); else { cat.P.happy = 1; puff('heart', top, 3); setTimeout(() => cat.P.happy = 0, 1000); } },
    meow: (k) => audio.meow(k),
    setSound: (on) => { audio.on = !!on; },
    get roomIndex() { return lastRoom; }
  };
}
function shadeHex(hex, k) { const c = new THREE.Color(hex); c.multiplyScalar(k); return '#' + c.getHexString(); }
