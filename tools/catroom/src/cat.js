// Neko in 3D, built to match the app's mascot: one round bean-shaped body (head and body together),
// two pointy ears, small oval eyes with little brows, thin whiskers and a round tail.
// The rig gives waddling walks, squash and stretch jumps, face tracking, blinks, a mouth for meows and talk.
import * as THREE from 'three';
import { M, mesh, sph } from './room.js';

const lum = (hex) => { const c = new THREE.Color(hex); return 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b; };
const G = (x = 0, y = 0, z = 0, p) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// body profile: wide soft bottom, slightly narrower rounded top (like the 2D mascot)
const H = 0.46;
function bodyRadius(y) {
  const u = y / H;
  if (u < 0.06) return 0.2 * Math.sqrt(u / 0.06);
  const base = 0.235 - 0.05 * u;
  const top = u > 0.72 ? Math.sqrt(Math.max(0, 1 - Math.pow((u - 0.72) / 0.28, 2))) : 1;
  return base * top + (u < 0.25 ? 0.012 * Math.sin(u / 0.25 * Math.PI) : 0);
}
function bodyGeo() {
  const pts = [];
  for (let i = 0; i <= 40; i++) { const y = (i / 40) * H; pts.push(new THREE.Vector2(Math.max(0.0001, bodyRadius(y)), y)); }
  const g = new THREE.LatheGeometry(pts, 48); g.computeVertexNormals(); return g;
}
const surf = (y, a, out = 0) => { const r = bodyRadius(y) + out; return new THREE.Vector3(Math.sin(a) * r, y, Math.cos(a) * r); };

export function buildCat(coat) {
  const C = Object.assign({ c: '#F19854', t: '#E07A3B', k: '#4A2A20', b: '#F8A39D' }, coat || {});
  const dark = lum(C.c) < 0.3;
  const fur = M(C.c, { roughness: 0.62 });
  const tailM = M(C.t, { roughness: 0.62 });
  const inkM = M(C.k, { roughness: 0.4, emissive: dark ? C.k : '#000000', emissiveIntensity: dark ? 0.35 : 0 });
  const patchCols = Array.isArray(C.p) ? C.p : [];

  const cat = new THREE.Group(); cat.userData.pick = 'cat';
  const rig = G(0, 0, 0, cat);
  const body = G(0, 0, 0, rig);
  mesh(bodyGeo(), fur, 0, 0, 0, body);

  const earGeo = new THREE.ConeGeometry(0.075, 0.13, 24, 1); earGeo.translate(0, 0.065, 0);
  const ears = [-1, 1].map((s, i) => {
    const e = G(s * 0.105, H - 0.075, -0.005, body);
    const col = patchCols.length ? M(i === 0 ? patchCols[patchCols.length > 1 ? 1 : 0] : patchCols[0], { roughness: 0.62 }) : fur;
    const m = mesh(earGeo, i === 1 && patchCols.length < 2 ? fur : col, 0, 0, 0, e); m.scale.set(1, 1, 0.72);
    e.rotation.z = -s * 0.42; e.userData.s = s; return e;
  });
  if (patchCols.length) {
    [[0.1, 1.35, 0.11, patchCols[patchCols.length > 1 ? 1 : 0]], [0.04, -1.1, 0.12, patchCols[0]], [0.02, 0.5, 0.08, patchCols[0]]].forEach(([y, a, r, col]) => {
      const p = mesh(sph(r, 20, 14), M(col, { roughness: 0.62 }), 0, 0, 0, body); p.position.copy(surf(y + r, a, -r * 0.7)); p.scale.set(1, 0.85, 1); p.castShadow = false;
    });
  }

  const facePivot = G(0, 0.27, 0, body), face = G(0, -0.27, 0, facePivot);
  const eyeY = 0.29, eyeA = 0.36;
  const eyes = [-1, 1].map(s => {
    const o = G(0, 0, 0, face); o.position.copy(surf(eyeY, s * eyeA, -0.002));
    o.lookAt(o.position.clone().multiplyScalar(2).setY(eyeY));
    const e = mesh(sph(0.024, 16, 12), inkM, 0, 0, 0, o); e.scale.set(0.82, 1.05, 0.45); e.castShadow = false;
    const hl = mesh(sph(0.0055, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' }), 0.006, 0.008, 0.008, o); hl.castShadow = false;
    const arc = mesh(new THREE.TorusGeometry(0.017, 0.0045, 6, 16, Math.PI), inkM, 0, -0.004, 0.004, o); arc.visible = false; arc.castShadow = false;
    const brow = mesh(new THREE.TorusGeometry(0.02, 0.0035, 6, 16, Math.PI * 0.8), inkM, 0, 0.032, 0.002, o); brow.rotation.z = Math.PI * 0.1; brow.castShadow = false;
    o.userData = { e, hl, arc, brow, s }; return o;
  });
  const mouth = G(0, 0, 0, face); mouth.position.copy(surf(0.235, 0, -0.006)); mouth.lookAt(0, 0.235, 1);
  const mo = mesh(sph(0.026, 16, 12), M('#5A2230', { roughness: 0.6 }), 0, 0, 0, mouth); mo.scale.set(1, 0.1, 0.35); mo.castShadow = false;
  const tongue = mesh(sph(0.015, 12, 10), M('#FF7F9F', { roughness: 0.5 }), 0, -0.006, 0.004, mouth); tongue.scale.set(1, 0.4, 0.5); tongue.castShadow = false;
  mouth.visible = false;
  const wm = new THREE.LineBasicMaterial({ color: dark ? '#8C8794' : C.k, transparent: true, opacity: dark ? 0.75 : 0.45 });
  [-1, 1].forEach(s => [0.012, -0.004, -0.02].forEach((dy, i) => {
    const a = surf(0.255 + dy * 0.5, s * 0.62, 0.002), b = a.clone().add(new THREE.Vector3(s * 0.13, dy * 1.6 - 0.004 + (i - 1) * 0.008, 0.02));
    face.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([a, b]), wm));
  }));
  const feet = [-1, 1].map(s => { const f = mesh(sph(0.05, 16, 10), fur, s * 0.085, 0.02, 0.16, rig); f.scale.set(1, 0.55, 1.2); return f; });
  const tailG = G(-0.13, 0.06, -0.16, rig);
  const tail = mesh(sph(0.065, 20, 14), tailM, 0, 0, 0, tailG);

  cat.traverse(o => { if (o.isMesh) o.userData.cat = true; });

  const P = {
    sit: 1, walk: 0, walkPh: 0, crouch: 0, stretch: 0, air: 0,
    yaw: 0, pitch: 0, roll: 0, tYaw: 0, tPitch: 0, tRoll: 0,
    blink: 0, nextBlink: 2, happy: 0, mouth: 0, talk: false, listen: 0, eat: 0,
    earFlick: 0, tailAmp: 0.4, tailSpeed: 1.6, musicBob: 0, sleep: 0, t: 0
  };
  const V = new THREE.Vector3(), center = new THREE.Vector3(0, 0.27, 0);

  function update(dt, lookWorld) {
    P.t += dt; const t = P.t, w = P.walk;
    const breathe = Math.sin(t * 2.2) * 0.012;
    const wad = Math.sin(P.walkPh) * w;
    body.rotation.x = P.eat * 0.42 + w * 0.06;
    body.position.y = Math.abs(Math.sin(P.walkPh)) * 0.03 * w;
    feet.forEach((f, i) => { const ph = P.walkPh + i * Math.PI; f.position.z = 0.16 + Math.sin(ph) * 0.05 * w; f.position.y = 0.02 + Math.max(0, Math.cos(ph)) * 0.03 * w; });
    tailG.position.set(-0.13 + Math.sin(t * P.tailSpeed * Math.PI) * 0.025 * P.tailAmp, 0.06 + w * 0.05 + P.tailAmp * 0.02, -0.16 - w * 0.03);
    tail.scale.setScalar(1 + P.tailAmp * 0.06);
    if (lookWorld) {
      V.copy(lookWorld); rig.worldToLocal(V); V.sub(center);
      P.tYaw = clamp(Math.atan2(V.x, Math.max(0.05, V.z)) * (V.z < 0 ? 0.5 : 1), -1.0, 1.0);
      P.tPitch = clamp(-Math.atan2(V.y, Math.hypot(V.x, V.z)), -0.5, 0.5);
    }
    const k = 1 - Math.exp(-dt * 7);
    P.yaw += (P.tYaw - P.yaw) * k; P.pitch += (P.tPitch - P.pitch) * k; P.roll += (P.tRoll - P.roll) * k;
    facePivot.rotation.set(P.pitch * 0.3, P.yaw * 0.42, 0, 'YXZ');
    rig.rotation.y = P.yaw * 0.25;
    body.rotation.z = wad * 0.12 + P.musicBob * 0.06 + P.roll * 0.6 + P.listen * 0.12;
    P.nextBlink -= dt; if (P.nextBlink < 0) { P.blink = 1; P.nextBlink = 1.8 + Math.random() * 3.5; }
    P.blink = Math.max(0, P.blink - dt * 7);
    const blk = Math.sin(P.blink * Math.PI), closed = Math.max(P.happy, P.sleep);
    eyes.forEach(o => {
      const d = o.userData, open = 1 - Math.max(blk, closed);
      d.e.visible = d.hl.visible = closed < 0.6;
      d.e.scale.y = Math.max(0.08, open) * 1.05 * (1 + P.listen * 0.25); d.e.scale.x = 0.82 * (1 + P.listen * 0.15);
      d.arc.visible = closed >= 0.6; d.arc.rotation.z = P.sleep > P.happy ? Math.PI : 0;
      d.brow.position.y = 0.032 + P.listen * 0.008; d.brow.rotation.z = Math.PI * 0.1 - d.s * P.listen * 0.15;
    });
    P.earFlick = Math.max(0, P.earFlick - dt * 5);
    ears.forEach(e => { e.rotation.z = -e.userData.s * (0.42 - P.listen * 0.15) + Math.sin(P.earFlick * 9) * 0.25 * P.earFlick * e.userData.s; e.scale.y = 1 + P.listen * 0.12 - P.sleep * 0.15; });
    let m = P.mouth; if (P.talk) m = Math.max(m, 0.25 + 0.6 * Math.abs(Math.sin(t * 13) * Math.sin(t * 5.3 + 1)));
    mouth.visible = m > 0.08; mo.scale.y = 0.1 + m * 0.8; tongue.position.y = -0.006 - m * 0.008;
    const sq = P.crouch * 0.24 - P.stretch * 0.2 + breathe;
    rig.scale.set(1 + sq * 0.55, 1 - sq, 1 + sq * 0.55);
  }
  return { group: cat, rig, head: face, neck: face, P, update, ears, eyes, coat: C };
}
