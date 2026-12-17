// The diorama room: floor slab, two walls, window, sofa, table with jug and flowers, bookshelf with books,
// radio, wool basket, cat box, clock, photo frames, rug, plant and lamp. Everything is built from primitives.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import * as TX from './textures.js';

export const M = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.78, metalness: 0 }, o));
export function mesh(geo, mat, x = 0, y = 0, z = 0, parent) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  if (parent) parent.add(m); return m;
}
export const rbox = (w, h, d, r = 0.04, s = 3) => new RoundedBoxGeometry(w, h, d, s, Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3));
export const sph = (r = 1, a = 28, b = 18) => new THREE.SphereGeometry(r, a, b);
export const cyl = (rt, rb, h, s = 32, open = false) => new THREE.CylinderGeometry(rt, rb, h, s, 1, open);
const G = (x = 0, y = 0, z = 0, parent) => { const g = new THREE.Group(); g.position.set(x, y, z); if (parent) parent.add(g); return g; };
const tag = (obj, pick) => { obj.userData.pick = pick; return obj; };

export const ROOM = { half: 2, wallH: 3 };

export function buildRoom(scene) {
  const R = { pick: [], wiggle: {}, spots: {} };
  const root = G(0, 0, 0, scene); R.root = root;

  // ---- floor and walls: they run far past the frame, so the room fills the whole screen ----
  const ft = TX.floorTex(); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(3, 3);
  const floor = mesh(new THREE.PlaneGeometry(12, 12), M('#ffffff', { map: ft, roughness: 0.62 }), 4, 0.002, 4, root);
  floor.rotation.x = -Math.PI / 2; floor.castShadow = false; tag(floor, 'floor'); R.pick.push(floor); R.floor = floor;
  const bt = TX.wallpaperTex('#FFE3CC', '#FFCDAA', '#FFB98C', '#F49A68'); bt.wrapS = THREE.RepeatWrapping; bt.repeat.set(3, 1);
  const bp = mesh(new THREE.PlaneGeometry(12, 3), M('#fff', { map: bt }), 4, 1.5, -1.999, root); bp.castShadow = false; tag(bp, 'wall'); R.pick.push(bp);
  const lt = TX.stripeTex('#BFE8DE', '#AEDFD3'); lt.wrapS = THREE.RepeatWrapping; lt.repeat.set(3, 1);
  const lp = mesh(new THREE.PlaneGeometry(12, 3), M('#fff', { map: lt }), -1.999, 1.5, 4, root); lp.rotation.y = Math.PI / 2; lp.castShadow = false; tag(lp, 'wall'); R.pick.push(lp);
  // upper walls above the picture rail, and the rail itself
  const ub = mesh(new THREE.PlaneGeometry(12, 4), M('#FFE3CC'), 4, 5, -1.999, root); ub.castShadow = false;
  const ul = mesh(new THREE.PlaneGeometry(12, 4), M('#BFE8DE'), -1.999, 5, 4, root); ul.rotation.y = Math.PI / 2; ul.castShadow = false;
  mesh(rbox(12, 0.08, 0.06, 0.02), M('#FFF6EC'), 4, 3.0, -1.97, root);
  mesh(rbox(0.06, 0.08, 12, 0.02), M('#FFF6EC'), -1.97, 3.0, 4, root);
  // baseboards
  mesh(rbox(12, 0.1, 0.05, 0.02), M('#FFF6EC'), 4, 0.05, -1.975, root);
  mesh(rbox(0.05, 0.1, 12, 0.02), M('#FFF6EC'), -1.975, 0.05, 4, root);

  // ---- window with sky, clouds and curtains ----
  const win = G(-0.45, 1.95, -1.99, root); R.window = win;
  const sky = mesh(new THREE.PlaneGeometry(1.3, 0.95), new THREE.MeshBasicMaterial({ map: TX.skyTex('day') }), 0, 0, 0.005, win); sky.castShadow = false; R.sky = sky;
  const clouds = mesh(new THREE.PlaneGeometry(1.3, 0.95), new THREE.MeshBasicMaterial({ map: TX.cloudTex(), transparent: true, depthWrite: false }), 0, 0, 0.008, win); clouds.castShadow = false; R.clouds = clouds;
  const wf = M('#FFFFFF', { roughness: 0.5 });
  [[0, 0.5, 1.42, 0.08], [0, -0.5, 1.42, 0.08]].forEach(([x, y, w, h]) => mesh(rbox(w, h, 0.08, 0.02), wf, x, y, 0.04, win));
  [[-0.69, 0], [0.69, 0]].forEach(([x]) => mesh(rbox(0.08, 1.06, 0.08, 0.02), wf, x, 0, 0.04, win));
  mesh(rbox(0.04, 0.95, 0.05, 0.01), wf, 0, 0, 0.03, win); mesh(rbox(1.3, 0.04, 0.05, 0.01), wf, 0, 0.05, 0.03, win);
  mesh(rbox(1.56, 0.06, 0.2, 0.02), wf, 0, -0.56, 0.09, win); // sill
  // small cactus on the sill
  mesh(cyl(0.05, 0.04, 0.08), M('#E07B4F'), 0.48, -0.49, 0.1, win);
  const cac = mesh(sph(0.045), M('#5CC48A'), 0.48, -0.41, 0.1, win); cac.scale.set(0.8, 1.4, 0.8);
  mesh(cyl(0.012, 0.012, 1.8, 8), M('#C98B5B', { roughness: 0.4 }), 0, 0.64, 0.14, win).rotation.z = Math.PI / 2;
  const curtainGeo = new THREE.PlaneGeometry(0.42, 1.32, 24, 1);
  { const p = curtainGeo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, Math.sin(x * 46) * 0.025 * (0.55 + (0.66 - y) * 0.4)); } curtainGeo.computeVertexNormals(); }
  const cm = M('#FF8FB1', { side: THREE.DoubleSide, roughness: 0.9 });
  R.curtains = [-1, 1].map(s => { const c = mesh(curtainGeo, cm, s * 0.78, -0.02, 0.15, win); c.scale.x = s; return c; });
  [-1, 1].forEach(s => mesh(new THREE.TorusGeometry(0.06, 0.014, 8, 20), M('#FFC93C'), s * 0.78, -0.12, 0.18, win));
  tag(win, 'window'); R.pick.push(win);

  // ---- sofa (against the back wall) ----
  const sofa = G(-0.45, 0, -1.55, root); R.sofa = sofa;
  const sc = M('#3FB4A2', { roughness: 0.92 }), sc2 = M('#36A090', { roughness: 0.92 });
  mesh(rbox(1.8, 0.26, 0.8, 0.08), sc2, 0, 0.23, 0, sofa);
  mesh(rbox(0.84, 0.16, 0.7, 0.07), sc, -0.43, 0.42, 0.04, sofa);
  mesh(rbox(0.84, 0.16, 0.7, 0.07), sc, 0.43, 0.42, 0.04, sofa);
  const back = mesh(rbox(1.8, 0.62, 0.22, 0.1), sc, 0, 0.6, -0.3, sofa); back.rotation.x = -0.08;
  [-0.9, 0.9].forEach(x => mesh(rbox(0.2, 0.44, 0.82, 0.09), sc2, x, 0.42, 0, sofa));
  [[-0.8, 0.3], [0.8, 0.3], [-0.8, -0.3], [0.8, -0.3]].forEach(([x, z]) => mesh(cyl(0.035, 0.025, 0.1, 12), M('#8A5634'), x, 0.05, z, sofa));
  const p1 = mesh(rbox(0.32, 0.3, 0.12, 0.1), M('#FFC93C', { roughness: 0.95 }), -0.62, 0.62, -0.14, sofa); p1.rotation.set(-0.25, 0.25, 0.12);
  const p2 = mesh(rbox(0.3, 0.28, 0.12, 0.1), M('#FF8FB1', { roughness: 0.95 }), 0.64, 0.61, -0.14, sofa); p2.rotation.set(-0.25, -0.3, -0.1);
  const throwB = mesh(rbox(0.5, 0.03, 0.6, 0.015), M('#FFF3E4', { roughness: 1 }), 0.62, 0.52, 0.05, sofa); throwB.rotation.y = 0.15;
  tag(sofa, 'sofa'); R.pick.push(sofa);
  R.spots.sofa = { p: new THREE.Vector3(-0.62, 0.5, -1.45), floor: new THREE.Vector3(-0.5, 0, -0.72) };

  // ---- coffee table with jug and flower pot ----
  const table = G(1.06, 0, -0.55, root); R.table = table;
  const wood = M('#D08E5C', { roughness: 0.55 });
  mesh(cyl(0.47, 0.47, 0.06, 48), wood, 0, 0.66, 0, table);
  mesh(cyl(0.44, 0.44, 0.02, 48), M('#FFF6EC', { roughness: 0.6 }), 0, 0.695, 0, table).castShadow = false;
  [0, 2.094, 4.189].forEach(a => { const l = mesh(cyl(0.03, 0.022, 0.66, 12), M('#FFFFFF', { roughness: 0.5 }), Math.cos(a) * 0.3, 0.33, Math.sin(a) * 0.3, table); l.rotation.set(Math.sin(a) * 0.12, 0, -Math.cos(a) * 0.12); });
  // jug (lathe)
  const jp = [[0, 0], [0.09, 0], [0.11, 0.03], [0.12, 0.1], [0.1, 0.19], [0.065, 0.25], [0.07, 0.29], [0.085, 0.31]].map(([x, y]) => new THREE.Vector2(x, y));
  const jug = G(0.16, 0.7, -0.2, table);
  mesh(new THREE.LatheGeometry(jp, 32), M('#3BA8F5', { roughness: 0.35, side: THREE.DoubleSide }), 0, 0, 0, jug);
  mesh(cyl(0.118, 0.118, 0.03, 32), M('#FFFFFF', { roughness: 0.4 }), 0, 0.12, 0, jug);
  const h = mesh(new THREE.TorusGeometry(0.06, 0.016, 10, 24, Math.PI * 1.2), M('#3BA8F5', { roughness: 0.35 }), -0.11, 0.17, 0, jug); h.rotation.z = Math.PI * 0.4;
  R.jug = jug;
  // flower pot
  const pot = G(0.22, 0.7, 0.16, table); R.pot = pot;
  const potP = [[0, 0], [0.07, 0], [0.09, 0.12], [0.1, 0.13], [0.1, 0.15], [0.085, 0.15]].map(([x, y]) => new THREE.Vector2(x, y));
  mesh(new THREE.LatheGeometry(potP, 28), M('#F07A4F', { roughness: 0.8, side: THREE.DoubleSide }), 0, 0, 0, pot);
  mesh(cyl(0.085, 0.085, 0.01, 20), M('#6B4430'), 0, 0.14, 0, pot);
  const flowerCols = ['#FF6FA8', '#FFC93C', '#9B7BF7', '#FF8F5A'];
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2, r = i ? 0.06 : 0, fx = Math.cos(a) * r, fz = Math.sin(a) * r, fh = 0.26 + (i % 2) * 0.07;
    const st = mesh(cyl(0.006, 0.006, fh, 6), M('#4FB55A'), fx * 0.5, 0.14 + fh / 2, fz * 0.5, pot); st.rotation.set(fz * 2.5, 0, -fx * 2.5);
    const fl = G(fx * 1.3, 0.14 + fh, fz * 1.3, pot);
    for (let k = 0; k < 5; k++) { const b = k / 5 * Math.PI * 2; const pe = mesh(sph(0.026, 12, 8), M(flowerCols[i % 4], { roughness: 0.7 }), Math.cos(b) * 0.03, 0, Math.sin(b) * 0.03, fl); pe.scale.set(1, 0.45, 1); }
    mesh(sph(0.018, 10, 8), M('#FFF3C4'), 0, 0.008, 0, fl);
    if (i % 2) { const lf = mesh(sph(0.04, 12, 8), M('#5CC48A'), fx * 0.8, 0.2, fz * 0.8, pot); lf.scale.set(1, 0.25, 0.5); lf.rotation.z = 0.6; }
  }
  tag(table, 'table'); R.pick.push(table);
  R.spots.table = { p: new THREE.Vector3(0.84, 0.7, -0.42), floor: new THREE.Vector3(0.62, 0, 0.05) };

  // ---- bookshelf with a stack of books on top ----
  const shelf = G(1.47, 0, -1.76, root); R.shelf = shelf;
  const sw = M('#F2A766', { roughness: 0.6 }), sIn = M('#E08F4E', { roughness: 0.7 });
  mesh(rbox(0.8, 0.04, 0.42, 0.015), sw, 0, 1.02, 0, shelf);
  mesh(rbox(0.8, 0.04, 0.42, 0.015), sw, 0, 0.04, 0, shelf);
  mesh(rbox(0.8, 0.03, 0.4, 0.01), sw, 0, 0.53, 0, shelf);
  [-0.38, 0.38].forEach(x => mesh(rbox(0.04, 1.04, 0.42, 0.015), sw, x, 0.52, 0, shelf));
  mesh(new THREE.PlaneGeometry(0.76, 1), sIn, 0, 0.52, -0.2, shelf);
  const bookCols = [['#3BA8F5', '#FFF'], ['#FF6FA8', '#FFC93C'], ['#34C77B', '#FFF'], ['#9B7BF7', '#FFC93C'], ['#FFC93C', '#F07A1F'], ['#F2545B', '#FFF'], ['#19B5A5', '#FFF']];
  const bookGeo = (w, hh, d) => rbox(w, hh, d, 0.008, 2);
  const putRow = (y, n, startX) => {
    let x = startX;
    for (let i = 0; i < n; i++) {
      const [c, b] = bookCols[(i * 3 + Math.round(y * 10)) % bookCols.length], hh = 0.32 + ((i * 7) % 5) * 0.025, w = 0.05 + ((i * 5) % 3) * 0.012;
      const mats = [M(c), M(c), M('#FFF8EC'), M(c), M('#fff', { map: TX.bookSpineTex(c, b) }), M(c)];
      const bk = mesh(bookGeo(w, hh, 0.28), mats, x + w / 2, y + hh / 2, 0.04, shelf);
      if (i === n - 1) { bk.rotation.z = -0.32; bk.position.x += 0.06; bk.position.y -= 0.02; }
      x += w + 0.006;
    }
  };
  putRow(0.06, 8, -0.35); putRow(0.545, 6, -0.35);
  mesh(sph(0.07, 16, 12), M('#FFC93C'), 0.24, 0.62, 0.02, shelf); // a little globe-ish ball
  const stack = G(0, 1.04, 0.02, shelf); R.books = stack;
  [[0.5, '#9B7BF7', 0.05], [0.46, '#34C77B', -0.12], [0.44, '#FF6FA8', 0.08]].forEach(([w, c, r], i) => {
    const b = mesh(rbox(w, 0.06, 0.32, 0.012, 2), [M(c), M(c), M(c), M('#FFF8EC'), M(c), M('#FFF8EC')], 0, 0.03 + i * 0.062, 0, stack); b.rotation.y = r;
  });
  tag(shelf, 'books'); R.pick.push(shelf);
  R.spots.books = { p: new THREE.Vector3(1.47, 1.226, -1.72), floor: null };

  // ---- radio on a little cabinet (back-left corner) ----
  const cab = G(-1.7, 0, -1.68, root);
  mesh(rbox(0.46, 0.5, 0.4, 0.05), M('#FFC93C', { roughness: 0.6 }), 0, 0.25, 0, cab);
  mesh(rbox(0.36, 0.16, 0.02, 0.02), M('#F5B524'), 0, 0.3, 0.2, cab);
  mesh(sph(0.018), M('#8A5634'), 0, 0.3, 0.215, cab);
  const radio = G(0, 0.5, 0.02, cab); R.radio = radio;
  const rb = G(0, 0, 0, radio); R.radioBody = rb;
  mesh(rbox(0.4, 0.26, 0.18, 0.06), M('#F2545B', { roughness: 0.45 }), 0, 0.13, 0, rb);
  mesh(cyl(0.075, 0.075, 0.02, 28), M('#FFF3E4'), -0.08, 0.13, 0.09, rb).rotation.x = Math.PI / 2;
  for (let i = -2; i <= 2; i++) mesh(rbox(0.11, 0.008, 0.01, 0.003, 1), M('#E0C9B0'), -0.08, 0.13 + i * 0.022, 0.102, rb);
  mesh(rbox(0.12, 0.05, 0.02, 0.01), M('#FFF6D6', { emissive: '#FFB347', emissiveIntensity: 0 }), 0.1, 0.17, 0.09, rb); R.radioDial = rb.children[rb.children.length - 1];
  [0.07, 0.13].forEach(x => mesh(cyl(0.022, 0.022, 0.03, 16), M('#3A2A20'), x, 0.08, 0.095, rb).rotation.x = Math.PI / 2);
  const ant = G(0.14, 0.26, -0.04, rb); R.antenna = ant;
  mesh(cyl(0.006, 0.006, 0.36, 8), M('#C0C4CC', { metalness: 0.6, roughness: 0.3 }), 0, 0.18, 0, ant);
  mesh(sph(0.015), M('#F2545B'), 0, 0.36, 0, ant); ant.rotation.z = -0.35;
  mesh(rbox(0.3, 0.03, 0.04, 0.012), M('#3A2A20'), 0, 0.29, 0, rb);
  tag(radio, 'radio'); R.pick.push(radio);
  R.radioTop = new THREE.Vector3(-1.7, 0.85, -1.66);

  // ---- wool basket (left wall, middle) ----
  const bucket = G(-1.58, 0, -0.42, root); R.bucket = bucket;
  const wt = TX.weaveTex();
  mesh(cyl(0.27, 0.22, 0.34, 32, true), M('#fff', { map: wt, side: THREE.DoubleSide, roughness: 0.9 }), 0, 0.17, 0, bucket);
  mesh(cyl(0.22, 0.22, 0.02, 32), M('#C48A50'), 0, 0.01, 0, bucket);
  mesh(new THREE.TorusGeometry(0.27, 0.025, 10, 40), M('#B9783F', { roughness: 0.8 }), 0, 0.34, 0, bucket).rotation.x = Math.PI / 2;
  R.yarnCols = ['#FF6FA8', '#3BA8F5', '#FFC93C', '#9B7BF7', '#34C77B'];
  [[-0.08, 0.36, 0.06, 0], [0.09, 0.37, -0.05, 1], [0.02, 0.4, 0.1, 2], [-0.05, 0.33, -0.12, 3]].forEach(([x, y, z, c]) => { const b = mesh(sph(0.105), M('#fff', { map: TX.yarnTex(R.yarnCols[c]), roughness: 1 }), x, y, z, bucket); b.rotation.set(c, c * 2, 0); });
  [0.4, -0.5].forEach(r => { const n = mesh(cyl(0.007, 0.007, 0.5, 8), M('#E7D3BA', { roughness: 0.4 }), 0.02, 0.48, 0, bucket); n.rotation.set(0.3, 0, r); mesh(sph(0.017), M('#F07A1F'), 0, 0.25, 0, n); });
  tag(bucket, 'wool'); R.pick.push(bucket);

  // ---- cat box (front left) ----
  const box = G(-1.12, 0, 0.98, root); box.rotation.y = 0.18; R.box = box;
  const cbt = TX.cardboardTex(), cbm = M('#fff', { map: cbt, roughness: 0.95 }), cbIn = M('#C38E55', { roughness: 1 });
  const BW = 0.74, BD = 0.6, BH = 0.3, T = 0.025;
  mesh(rbox(BW, T, BD, 0.008), cbIn, 0, T / 2, 0, box);
  mesh(rbox(BW, BH, T, 0.008), [cbIn, cbIn, cbIn, cbIn, cbm, cbIn], 0, BH / 2, BD / 2, box);
  mesh(rbox(BW, BH, T, 0.008), cbIn, 0, BH / 2, -BD / 2, box);
  mesh(rbox(T, BH, BD, 0.008), cbIn, BW / 2, BH / 2, 0, box);
  mesh(rbox(T, BH, BD, 0.008), cbIn, -BW / 2, BH / 2, 0, box);
  const flapM = M('#D39B5E', { roughness: 0.95 });
  const flap = (x, z, len, d, axis, ang) => {
    const f = G(x, BH, z, box);
    if (axis === 'x') { mesh(rbox(len, T * 0.8, d, 0.006), flapM, 0, 0, Math.sign(z) * d / 2, f); f.rotation.x = ang * Math.sign(z); }
    else { mesh(rbox(d, T * 0.8, len, 0.006), flapM, Math.sign(x) * d / 2, 0, 0, f); f.rotation.z = -ang * Math.sign(x); }
    return f;
  };
  flap(0, BD / 2, BW, 0.22, 'x', 0.5); flap(0, -BD / 2, BW, 0.22, 'x', -0.35); flap(BW / 2, 0, BD, 0.2, 'z', 0.25); flap(-BW / 2, 0, BD, 0.2, 'z', 0.6);
  // a little blanket inside
  mesh(rbox(0.6, 0.04, 0.46, 0.02), M('#FFD6E5', { roughness: 1 }), 0, 0.04, 0, box);
  tag(box, 'box'); R.pick.push(box);
  R.spots.box = { p: new THREE.Vector3(-1.12, 0.06, 0.98), floor: new THREE.Vector3(-0.42, 0, 0.92) };

  // ---- rug ----
  const rug = mesh(new THREE.CircleGeometry(1.05, 64), M('#fff', { map: TX.rugTex(), roughness: 1 }), 0.12, 0.006, 0.3, root);
  rug.rotation.x = -Math.PI / 2; rug.scale.set(1.1, 0.85, 1); rug.castShadow = false; tag(rug, 'floor'); R.pick.push(rug);

  // ---- clock (left wall) ----
  const clock = G(-1.96, 2.3, -0.75, root); clock.rotation.y = Math.PI / 2; R.clock = clock;
  mesh(cyl(0.27, 0.27, 0.06, 48), M('#F07A1F', { roughness: 0.4 }), 0, 0, 0.03, clock).rotation.x = Math.PI / 2;
  const face = mesh(new THREE.CircleGeometry(0.23, 48), M('#fff', { map: TX.clockFaceTex(), roughness: 0.5 }), 0, 0, 0.062, clock); face.castShadow = false;
  const hand = (len, w, col, z) => { const g = G(0, 0, z, clock); mesh(rbox(w, len, 0.006, 0.003, 1), M(col), 0, len / 2 - 0.02, 0, g); return g; };
  R.hands = { h: hand(0.12, 0.022, '#3A2A20', 0.07), m: hand(0.18, 0.016, '#3A2A20', 0.076), s: hand(0.2, 0.006, '#F2545B', 0.082) };
  mesh(sph(0.018), M('#F2545B'), 0, 0, 0.085, clock);
  [-1, 1].forEach(s => { const e = mesh(sph(0.07, 16, 10), M('#F07A1F', { roughness: 0.4 }), s * 0.17, 0.2, 0.03, clock); e.scale.set(1, 1.3, 0.5); e.rotation.z = -s * 0.5; });
  tag(clock, 'clock'); R.pick.push(clock);

  // ---- photo frames ----
  const frame = (parent, x, y, z, ry, w, hh, kind, col) => {
    const f = G(x, y, z, parent); f.rotation.y = ry;
    mesh(rbox(w, hh, 0.04, 0.015), M(col, { roughness: 0.5 }), 0, 0, 0.02, f);
    const pic = mesh(new THREE.PlaneGeometry(w - 0.08, hh - 0.08), M('#fff', { map: TX.pictureTex(kind), roughness: 0.6 }), 0, 0, 0.042, f); pic.castShadow = false;
    tag(f, 'frame'); R.pick.push(f); return f;
  };
  R.frames = [
    frame(root, -1.97, 1.72, 0.45, Math.PI / 2, 0.5, 0.62, 0, '#FFFFFF'),
    frame(root, -1.97, 2.32, 0.98, Math.PI / 2, 0.36, 0.44, 2, '#FFC93C'),
    frame(root, -1.97, 1.62, 1.28, Math.PI / 2, 0.3, 0.36, 1, '#9B7BF7'),
    frame(root, 1.46, 1.95, -1.98, 0, 0.44, 0.54, 3, '#FF6FA8')
  ];
  // a garland of little flags along the left wall top
  const gcols = ['#FF6FA8', '#FFC93C', '#3BA8F5', '#34C77B', '#9B7BF7'];
  for (let i = 0; i < 11; i++) {
    const z = -1.8 + i * 0.36, y = 2.82 - Math.sin((i / 10) * Math.PI) * 0.18;
    const fl = mesh(new THREE.ConeGeometry(0.07, 0.16, 3), M(gcols[i % 5], { roughness: 0.8 }), -1.97, y - 0.08, z, root); fl.rotation.set(Math.PI, 0, 0); fl.scale.z = 0.25; fl.rotation.y = Math.PI / 2; fl.castShadow = false;
  }

  // ---- plant (front right) and floor lamp ----
  const plant = G(1.68, 0, 1.62, root); plant.scale.setScalar(0.85); R.plant = plant;
  const ppP = [[0, 0], [0.16, 0], [0.2, 0.3], [0.22, 0.32], [0.22, 0.35], [0.19, 0.35]].map(([x, y]) => new THREE.Vector2(x, y));
  mesh(new THREE.LatheGeometry(ppP, 32), M('#FFFFFF', { roughness: 0.5, side: THREE.DoubleSide }), 0, 0, 0, plant);
  mesh(cyl(0.19, 0.19, 0.02, 24), M('#6B4430'), 0, 0.33, 0, plant);
  R.leaves = [];
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * Math.PI * 2 + 0.3, lg = G(0, 0.34, 0, plant); lg.rotation.y = a; R.leaves.push(lg);
    const tilt = 0.5 + (i % 3) * 0.22, len = 0.42 + (i % 2) * 0.12;
    const st = mesh(cyl(0.008, 0.01, len, 6), M('#3E9A5B'), 0, len / 2 * Math.cos(tilt), len / 2 * Math.sin(tilt), lg); st.rotation.x = tilt;
    const lf = mesh(sph(0.13, 16, 10), M(i % 2 ? '#4CBF7A' : '#3EAA6A', { roughness: 0.6 }), 0, len * Math.cos(tilt) + 0.02, len * Math.sin(tilt) + 0.05, lg);
    lf.scale.set(0.75, 0.16, 1.15); lf.rotation.x = tilt - 0.4;
  }
  tag(plant, 'plant'); R.pick.push(plant);
  const lamp = G(-1.72, 0, 1.72, root); R.lamp = lamp;
  mesh(cyl(0.16, 0.18, 0.04, 24), M('#3A2A20', { roughness: 0.4 }), 0, 0.02, 0, lamp);
  mesh(cyl(0.015, 0.015, 1.5, 10), M('#3A2A20', { roughness: 0.4 }), 0, 0.77, 0, lamp);
  const shadeM = M('#FFE9B8', { side: THREE.DoubleSide, roughness: 0.8, emissive: '#FFC56B', emissiveIntensity: 0 }); R.shadeM = shadeM;
  mesh(cyl(0.13, 0.25, 0.3, 32, true), shadeM, 0, 1.55, 0, lamp);
  tag(lamp, 'lamp'); R.pick.push(lamp);

  return R;
}
