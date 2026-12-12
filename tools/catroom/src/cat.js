// Neko in 3D (Alpha 1.2): the app mascot's round head and colours on a real cat body that walks on all fours.
// Rig: hips > torso, neck > face, four legs that always reach the floor, a soft curling tail.
// Poses blend together: stand / walk (diagonal gait), sit (front legs straight, haunches down), loaf (sleep),
// crouch / stretch / air for jumps and pounces, eat (head down).
// Expressions blend too: happy ^^ eyes, surprised, sad, love (blush), curious (head tilt), listening, sleepy, yawns, paw waves.
import * as THREE from 'three';
import { M, mesh, sph } from './room.js';

const lum = (hex) => { const c = new THREE.Color(hex); return 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b; };
const G = (x = 0, y = 0, z = 0, p) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const mix = (a, b, u) => a + (b - a) * u;

// head: a slightly wide ball like the 2D mascot
const HR = 0.15, HS = new THREE.Vector3(1.1, 0.94, 0.96), HC = new THREE.Vector3(0, 0.075, 0.035);
const onHead = (a, e, out = 0) => new THREE.Vector3(
  Math.sin(a) * Math.cos(e) * (HR + out) * HS.x,
  Math.sin(e) * (HR + out) * HS.y,
  Math.cos(a) * Math.cos(e) * (HR + out) * HS.z).add(HC);

export function buildCat(coat) {
  const C = Object.assign({ c: '#F19854', t: '#E07A3B', k: '#4A2A20', b: '#F8A39D' }, coat || {});
  const dark = lum(C.c) < 0.3;
  const fur = M(C.c, { roughness: 0.62 });
  const tailM = M(C.t, { roughness: 0.62 });
  const inkM = M(C.k, { roughness: 0.35, emissive: dark ? C.k : '#000000', emissiveIntensity: dark ? 0.35 : 0 });
  const pinkM = M('#FF8FA6', { roughness: 0.5 });
  const patchCols = Array.isArray(C.p) ? C.p : [];
  const white = new THREE.MeshBasicMaterial({ color: '#ffffff' });

  const cat = new THREE.Group(); cat.userData.pick = 'cat';
  const rig = G(0, 0, 0, cat);
  const hips = G(0, 0.17, -0.11, rig);

  // torso: a soft capsule along the body, a rounder chest
  const torso = G(0, 0, 0, hips);
  const tg = new THREE.CapsuleGeometry(0.108, 0.2, 8, 24); tg.rotateX(Math.PI / 2);
  const tm = mesh(tg, fur, 0, 0.025, 0.11, torso); tm.scale.set(1, 0.92, 1);
  mesh(sph(0.112, 24, 18), fur, 0, 0.05, 0.22, torso).scale.set(0.98, 1, 0.95);
  if (patchCols.length) {
    [[0.07, 0.08, 0.0, 0.085, patchCols[0]], [-0.08, 0.07, 0.18, 0.07, patchCols[patchCols.length > 1 ? 1 : 0]], [0.0, 0.12, 0.1, 0.06, patchCols[0]]].forEach(([x, y, z, r, col]) => {
      const p = mesh(sph(r, 18, 12), M(col, { roughness: 0.62 }), x, y, z, torso); p.scale.set(0.7, 0.55, 1); p.castShadow = false;
    });
  }
  // haunches (big back thighs) make the sitting pose read as a cat
  const thighs = [-1, 1].map(s => { const m = mesh(sph(0.075, 18, 14), fur, s * 0.07, 0.0, 0.0, torso); m.scale.set(0.75, 1, 1.15); return m; });

  // legs: pivot at the shoulder / hip, a straight leg that is stretched each frame to reach the floor, a round paw
  const legGeo = new THREE.CylinderGeometry(0.036, 0.032, 1, 14); legGeo.translate(0, -0.5, 0);
  const pawGeo = sph(0.045, 16, 12);
  const mkLeg = (x, y, z, front) => {
    const g = G(x, y, z, torso);
    const leg = mesh(legGeo, fur, 0, 0, 0, g);
    const top = mesh(sph(0.04, 12, 10), fur, 0, 0, 0, g); top.castShadow = false;
    const paw = mesh(pawGeo, fur, 0, -0.1, 0.012, g); paw.scale.set(1, 0.62, 1.25);
    return { g, leg, paw, front, len: 0.13 };
  };
  const legs = { fl: mkLeg(-0.068, -0.03, 0.25, 1), fr: mkLeg(0.068, -0.03, 0.25, 1), rl: mkLeg(-0.072, -0.02, 0.0, 0), rr: mkLeg(0.072, -0.02, 0.0, 0) };

  // tail: a chain of soft segments that sways and curls with mood
  const tailSegs = []; let tp = G(0, 0.04, -0.2, torso);
  for (let i = 0; i < 6; i++) {
    const r = 0.03 - i * 0.0024, len = 0.05;
    const seg = G(0, 0, 0, tp); if (i) seg.position.y = 0.05;
    const cg = new THREE.CapsuleGeometry(r, len, 4, 10); cg.translate(0, len / 2, 0);
    mesh(cg, i > 4 ? tailM : (patchCols.length && i > 2 ? M(patchCols[0], { roughness: 0.62 }) : fur), 0, 0, 0, seg);
    tailSegs.push(seg); tp = seg;
  }

  // neck and face
  const neck = G(0, 0.1, 0.29, torso);
  const facePivot = G(0, 0.04, 0.02, neck), face = G(0, 0, 0, facePivot);
  const head = mesh(sph(HR, 36, 26), fur, HC.x, HC.y, HC.z, face); head.scale.copy(HS);
  // soft cheeks so the face is wider at the bottom, like the mascot
  [-1, 1].forEach(s => { const ch = mesh(sph(0.07, 18, 12), fur, 0, 0, 0, face); ch.position.copy(onHead(s * 0.55, -0.38, -0.07)); ch.scale.set(1.05, 0.75, 0.8); ch.castShadow = false; });
  if (patchCols.length) { const hp = mesh(sph(0.07, 18, 12), M(patchCols[patchCols.length > 1 ? 1 : 0], { roughness: 0.62 }), 0, 0, 0, face); hp.position.copy(onHead(-0.55, 0.45, -0.045)); hp.scale.set(1, 0.8, 0.6); hp.castShadow = false; }

  const earGeo = new THREE.ConeGeometry(0.068, 0.12, 24, 1); earGeo.translate(0, 0.06, 0);
  const innerGeo = new THREE.ConeGeometry(0.04, 0.075, 18, 1); innerGeo.translate(0, 0.04, 0.018);
  const ears = [-1, 1].map((s, i) => {
    const e = G(0, 0, 0, face); e.position.copy(onHead(s * 0.52, 0.62, -0.03));
    const col = patchCols.length ? M(i === 0 ? patchCols[patchCols.length > 1 ? 1 : 0] : patchCols[0], { roughness: 0.62 }) : fur;
    const m = mesh(earGeo, i === 1 && patchCols.length < 2 ? fur : col, 0, 0, 0, e); m.scale.set(1, 1, 0.7);
    const inn = mesh(innerGeo, M(C.b, { roughness: 0.7 }), 0, 0.004, 0, e); inn.scale.set(1, 1, 0.45); inn.castShadow = false;
    e.userData.s = s; e.userData.base = e.position.clone(); return e;
  });

  const place = (o, a, e, out = 0) => { o.position.copy(onHead(a, e, out)); const n = o.position.clone().sub(HC).multiply(new THREE.Vector3(1 / HS.x, 1 / HS.y, 1 / HS.z)); face.updateWorldMatrix(true, false); o.lookAt(face.localToWorld(o.position.clone().add(n))); };
  const eyes = [-1, 1].map(s => {
    const o = G(0, 0, 0, face); place(o, s * 0.33, 0.07, 0.004);
    const e = mesh(sph(0.035, 18, 14), inkM, 0, 0, 0, o); e.scale.set(0.72, 1.3, 0.32); e.castShadow = false;
    const hl = mesh(sph(0.009, 8, 6), white, s * 0.004 + 0.007, 0.011, 0.012, o); hl.castShadow = false;
    const hl2 = mesh(sph(0.0045, 8, 6), white, -0.007, -0.01, 0.012, o); hl2.castShadow = false;
    const arc = mesh(new THREE.TorusGeometry(0.02, 0.005, 6, 18, Math.PI), inkM, 0, -0.004, 0.004, o); arc.visible = false; arc.castShadow = false;
    const brow = mesh(new THREE.TorusGeometry(0.022, 0.0038, 6, 16, Math.PI * 0.75), inkM, 0, 0.044, 0.002, o); brow.castShadow = false;
    o.userData = { e, hl, hl2, arc, brow, s }; return o;
  });
  const blushM = new THREE.MeshBasicMaterial({ color: '#FF8FA6', transparent: true, opacity: 0, depthWrite: false });
  const blush = [-1, 1].map(s => { const o = G(0, 0, 0, face); place(o, s * 0.6, -0.1, 0.002); const b = mesh(sph(0.03, 14, 10), blushM, 0, 0, 0, o); b.scale.set(1.2, 0.65, 0.2); b.castShadow = false; return o; });
  const noseO = G(0, 0, 0, face); place(noseO, 0, -0.08, 0.0);
  const nose = mesh(sph(0.014, 12, 10), pinkM, 0, 0, 0, noseO); nose.scale.set(1.3, 0.8, 0.7); nose.castShadow = false;
  // the little "w" mouth, and an open mouth for meows, talking and yawns
  const lipO = G(0, 0, 0, face); place(lipO, 0, -0.16, -0.002);
  const lips = [-1, 1].map(s => { const l = mesh(new THREE.TorusGeometry(0.016, 0.0035, 6, 14, Math.PI), inkM, s * 0.016, 0.006, 0, lipO); l.rotation.z = Math.PI; l.castShadow = false; return l; });
  const mouth = G(0, 0, 0, face); place(mouth, 0, -0.2, -0.004);
  const mo = mesh(sph(0.026, 16, 12), M('#5A2230', { roughness: 0.6 }), 0, 0, 0, mouth); mo.scale.set(1, 0.1, 0.35); mo.castShadow = false;
  const tongue = mesh(sph(0.015, 12, 10), M('#FF7F9F', { roughness: 0.5 }), 0, -0.006, 0.004, mouth); tongue.scale.set(1, 0.4, 0.5); tongue.castShadow = false;
  mouth.visible = false;
  const wm = new THREE.LineBasicMaterial({ color: dark ? '#8C8794' : C.k, transparent: true, opacity: dark ? 0.75 : 0.45 });
  [-1, 1].forEach(s => [0.012, -0.004, -0.02].forEach((dy, i) => {
    const a = onHead(s * 0.42, -0.14 + dy, 0.002), b = a.clone().add(new THREE.Vector3(s * 0.12, dy * 1.6 - 0.004 + (i - 1) * 0.01, 0.025));
    face.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([a, b]), wm));
  }));

  cat.traverse(o => { if (o.isMesh) o.userData.cat = true; });

  const P = {
    sit: 1, walk: 0, walkPh: 0, crouch: 0, stretch: 0, air: 0,
    yaw: 0, pitch: 0, roll: 0, tYaw: 0, tPitch: 0, tRoll: 0,
    blink: 0, nextBlink: 2, happy: 0, mouth: 0, talk: false, listen: 0, eat: 0,
    earFlick: 0, tailAmp: 0.4, tailSpeed: 1.6, musicBob: 0, sleep: 0, t: 0,
    // expressions, 0..1, set by the room and eased here
    surprise: 0, sad: 0, love: 0, curious: 0, wave: 0, yawn: 0,
    e: { surprise: 0, sad: 0, love: 0, curious: 0, wave: 0, yawn: 0, listen: 0, happy: 0, sleep: 0 },
    nextTilt: 4, tilt: 0
  };
  const V = new THREE.Vector3(), W = new THREE.Vector3(), center = new THREE.Vector3(0, 0.4, 0.15);

  function legLen(L, extra) {
    L.g.getWorldPosition(W); rig.worldToLocal(W);
    return clamp(W.y - 0.028 + extra, 0.03, 0.4);
  }
  function setLeg(L, swing, len) {
    L.g.rotation.x = swing; L.len = len;
    L.leg.scale.y = len; L.paw.position.y = -len;
  }

  function update(dt, lookWorld) {
    P.t += dt; const t = P.t, w = P.walk, E = P.e;
    const ek = 1 - Math.exp(-dt * 8);
    for (const k of ['surprise', 'sad', 'love', 'curious', 'wave', 'yawn']) E[k] += (P[k] - E[k]) * ek;
    E.listen += (P.listen - E.listen) * ek; E.happy += (P.happy - E.happy) * (1 - Math.exp(-dt * 14)); E.sleep = P.sleep;
    const sit = clamp(P.sit, 0, 1) * (1 - E.sleep), lie = E.sleep, breathe = Math.sin(t * (lie > 0.5 ? 1.4 : 2.2)) * 0.006;

    // body pose
    const hipY = mix(mix(0.17, 0.105, sit), 0.085, lie) - P.crouch * 0.055 + Math.abs(Math.sin(P.walkPh)) * 0.012 * w + breathe;
    hips.position.y = hipY;
    hips.position.z = -0.11 + sit * 0.02;
    hips.rotation.x = -0.82 * sit + P.eat * 0.22 + P.stretch * -0.08 + P.crouch * 0.12 * (1 - sit);
    torso.scale.set(1 + breathe * 2, 1 + breathe * 2, 1 + P.stretch * 0.16 - P.crouch * 0.05);
    thighs.forEach(m => { m.position.y = 0.0 + sit * 0.01; m.scale.set(0.75 + sit * 0.2, 1 + sit * 0.15, 1.15); });

    cat.updateMatrixWorld(true);
    // legs
    const hx = hips.rotation.x;
    const gait = (ph) => Math.sin(ph) * 0.5 * w, lift = (ph) => -Math.max(0, Math.cos(ph)) * 0.035 * w;
    const air = P.air;
    for (const [key, L] of Object.entries(legs)) {
      const ph = P.walkPh + (key === 'fl' || key === 'rr' ? 0 : Math.PI);
      let sw = -hx + gait(ph), ex = lift(ph);
      if (L.front) {
        sw += -0.9 * air * (1 - sit) - lie * 1.35;
        if (key === 'fr' && E.wave > 0.02) { sw = mix(sw, -hx - 1.9 + Math.sin(t * 13) * 0.25, E.wave); }
        if (P.eat > 0.1) sw += -0.1;
      } else {
        sw += 0.9 * air - sit * 1.25 - lie * 1.2;
      }
      const reach = legLen(L, ex) / Math.max(0.55, Math.cos(sw + hx));
      let len = air > 0.05 ? mix(reach, 0.13, clamp(air * 2, 0, 1)) : reach;
      if (!L.front) len = mix(len, 0.075, Math.max(sit, lie));
      if (L.front) len = mix(len, 0.09, lie);
      if (key === 'fr') len = mix(len, 0.1, E.wave);
      setLeg(L, sw, len);
    }

    // tail: up and wavy when happy, low when sad, wraps around when sitting
    const amp = P.tailAmp * (1 - lie * 0.7), up = clamp(0.25 + E.happy * 0.35 + E.love * 0.3 - E.sad * 0.8 + w * 0.15, -0.8, 0.7);
    tailSegs.forEach((s, i) => {
      const u = i / tailSegs.length;
      if (i === 0) { s.rotation.x = -0.55 + up * 0.7 - sit * 0.6 - lie * 0.5; s.rotation.z = Math.sin(t * P.tailSpeed * Math.PI) * 0.25 * amp; }
      else {
        s.rotation.x = 0.07 + (i > 3 ? 0.22 : 0) + (E.happy + E.love) * 0.08 * (i > 3 ? 1 : 0) - E.sad * 0.06 + (sit + lie) * 0.12;
        s.rotation.z = Math.sin(t * P.tailSpeed * Math.PI - i * 0.7) * 0.22 * amp * (0.5 + u) + (sit + lie) * 0.32;
      }
    });

    // looking: neck turns toward what interests the cat, face stays level when sitting
    if (lookWorld) {
      V.copy(lookWorld); rig.worldToLocal(V); V.sub(center);
      P.tYaw = clamp(Math.atan2(V.x, Math.max(0.05, V.z)) * (V.z < 0 ? 0.5 : 1), -1.0, 1.0);
      P.tPitch = clamp(-Math.atan2(V.y, Math.hypot(V.x, V.z)), -0.5, 0.5);
    }
    const k = 1 - Math.exp(-dt * 7);
    P.yaw += (P.tYaw - P.yaw) * k; P.pitch += (P.tPitch - P.pitch) * k; P.roll += (P.tRoll - P.roll) * k;
    // idle head tilts (curious little cat)
    P.nextTilt -= dt; if (P.nextTilt < 0) { P.nextTilt = 3 + Math.random() * 6; P.tilt = Math.random() < 0.5 ? (Math.random() - 0.5) * 0.5 : 0; }
    const tilt = P.tilt * (1 - w) + E.curious * 0.32 + E.listen * 0.14 - E.sad * 0.08;
    neck.rotation.x = -hx * 0.92 + P.eat * 0.55 + lie * 0.25 + E.sad * 0.18 - E.surprise * 0.12 - E.yawn * 0.25;
    facePivot.rotation.set(P.pitch * 0.45, P.yaw * 0.7, P.roll * 0.6 + tilt + P.musicBob * 0.12, 'YXZ');
    rig.rotation.y = P.yaw * 0.12;
    rig.rotation.z = Math.sin(P.walkPh) * w * 0.03 + P.musicBob * 0.03;

    // eyes
    P.nextBlink -= dt; if (P.nextBlink < 0) { P.blink = 1; P.nextBlink = 1.8 + Math.random() * 3.5; }
    P.blink = Math.max(0, P.blink - dt * 7);
    const blk = Math.sin(P.blink * Math.PI), closed = Math.max(E.happy, E.love * 0.9, lie, E.yawn);
    const big = 1 + E.surprise * 0.25 + E.listen * 0.18 + E.love * 0.1;
    eyes.forEach(o => {
      const d = o.userData, open = (1 - Math.max(blk, closed)) * (1 - E.sad * 0.25);
      const vis = closed < 0.6; d.e.visible = d.hl.visible = d.hl2.visible = vis;
      d.e.scale.set(0.72 * big, Math.max(0.08, open) * 1.3 * big, 0.32);
      d.arc.visible = !vis; d.arc.rotation.z = lie > E.happy && lie > E.yawn ? Math.PI : 0;
      d.brow.visible = E.sad > 0.15 || E.surprise > 0.15 || E.listen > 0.3;
      d.brow.position.y = 0.044 + E.listen * 0.008 + E.surprise * 0.014 + E.sad * 0.004;
      d.brow.rotation.z = Math.PI * 0.125 - d.s * (E.listen * 0.15 - E.sad * 0.45);
    });
    blushM.opacity = clamp(E.love * 0.85 + E.happy * 0.45, 0, 0.85);

    // ears: perk to listen, flat when sad, flick on sounds
    P.earFlick = Math.max(0, P.earFlick - dt * 5);
    ears.forEach(e => {
      const s = e.userData.s;
      e.rotation.set(-0.12 - E.sad * 0.5 + E.listen * 0.12, 0, -s * (0.3 - E.listen * 0.12 + E.sad * 0.5 + lie * 0.15) + Math.sin(P.earFlick * 9) * 0.25 * P.earFlick * s + (E.curious > 0.3 && s > 0 ? 0.2 * E.curious : 0));
      e.scale.y = 1 + E.listen * 0.12 + E.surprise * 0.08 - lie * 0.12;
    });

    // mouth
    let m = P.mouth; if (P.talk) m = Math.max(m, 0.25 + 0.6 * Math.abs(Math.sin(t * 13) * Math.sin(t * 5.3 + 1)));
    m = Math.max(m, E.surprise * 0.45, E.yawn * 1.2);
    mouth.visible = m > 0.08; mo.scale.set(1 - E.surprise * 0.3, 0.1 + m * 0.8, 0.35); tongue.position.y = -0.006 - m * 0.008;
    lips.forEach(l => { l.visible = m < 0.5; l.scale.setScalar(1 + E.happy * 0.25); });

    // whole-body squash and stretch
    const sq = P.crouch * 0.12 - P.stretch * 0.08;
    rig.scale.set(1 + sq * 0.4, 1 - sq, 1 + sq * 0.2);
  }
  return { group: cat, rig, head: face, neck, P, update, ears, eyes, coat: C };
}
