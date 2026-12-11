// Neko in 3D: a rounded, toy-like cat built from primitives, with a pose rig
// (sit <-> stand, walk cycle, jump squash and stretch, head and eye tracking, blink, mouth, ears, tail).
import * as THREE from 'three';
import { M, mesh, sph, cyl } from './room.js';

const lum = (hex) => { const c = new THREE.Color(hex); return 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b; };
const mix = (a, b, t) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();
const G = (x = 0, y = 0, z = 0, p) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };
const L = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function buildCat(coat) {
  const C = Object.assign({ c: '#F19854', t: '#E07A3B', k: '#4A2A20', b: '#F8A39D' }, coat || {});
  const dark = lum(C.c) < 0.3;
  const fur = M(C.c, { roughness: 0.85 }), tailM = M(C.t, { roughness: 0.85 });
  const light = M(C.wh || mix(C.c, '#FFFFFF', dark ? 0.35 : 0.6), { roughness: 0.9 });
  const pink = M(C.b, { roughness: 0.7 }), ink = M(dark ? '#1A1418' : C.k, { roughness: 0.5 });
  const eyeCol = dark ? '#F7C548' : '#62B84A';

  const cat = new THREE.Group(); cat.userData.pick = 'cat';
  const rig = G(0, 0, 0, cat);
  // body pivots at the hips, so sitting raises the chest
  const hips = G(0, 0.17, -0.1, rig);
  const torso = mesh(sph(1), fur, 0, 0.02, 0.12, hips); torso.scale.set(0.155, 0.15, 0.235);
  const belly = mesh(sph(1), light, 0, -0.025, 0.17, hips); belly.scale.set(0.11, 0.11, 0.17);
  const hL = mesh(sph(0.1), fur, 0.085, 0.0, 0.0, hips), hR = mesh(sph(0.1), fur, -0.085, 0.0, 0.0, hips);
  hL.scale.set(0.8, 0.95, 1.1); hR.scale.copy(hL.scale);
  // patches for two-tone coats
  if (C.p && C.p.length) { const pm = M(C.p[0], { roughness: 0.85 }); const pa = mesh(sph(1), pm, 0.06, 0.08, 0.08, hips); pa.scale.set(0.09, 0.08, 0.11); }

  const leg = (x, z, front) => {
    const g = G(x, front ? -0.02 : -0.02, z, hips);
    const up = mesh(new THREE.CapsuleGeometry(0.038, 0.1, 6, 12), fur, 0, -0.07, 0, g);
    const paw = mesh(sph(0.042, 16, 12), light, 0, -0.145, 0.012, g); paw.scale.set(1, 0.7, 1.25);
    g.userData = { up, paw, front }; return g;
  };
  const fl = leg(0.075, 0.24, true), fr = leg(-0.075, 0.24, true), bl = leg(0.085, 0.02, false), br = leg(-0.085, 0.02, false);

  // tail: a smooth tube rebuilt every frame from a few joints
  const tailMesh = new THREE.Mesh(new THREE.BufferGeometry(), C.t !== C.c ? tailM : fur); tailMesh.castShadow = true; rig.add(tailMesh);
  const tailTip = mesh(sph(0.03, 12, 10), tailMesh.material, 0, 0, 0, rig);
  const tailBase = mesh(sph(0.034, 12, 10), fur, 0, 0, 0, rig);
  const tailPts = Array.from({ length: 9 }, () => new THREE.Vector3());
  // head
  const neck = G(0, 0.34, 0.2, rig);
  const head = G(0, 0, 0, neck);
  const skull = mesh(sph(0.155, 32, 24), fur, 0, 0, 0, head); skull.scale.set(1.13, 0.96, 1);
  [-1, 1].forEach(s => { const ch = mesh(sph(0.09, 20, 14), fur, s * 0.09, -0.045, 0.04, head); ch.scale.set(1, 0.8, 0.9); });
  const muz = [-1, 1].map(s => { const m = mesh(sph(0.045, 16, 12), light, s * 0.03, -0.05, 0.12, head); m.scale.set(1.05, 0.8, 0.8); return m; });
  const chin = mesh(sph(0.03, 12, 10), light, 0, -0.085, 0.1, head);
  // blush
  [-1, 1].forEach(s => { const b = mesh(sph(0.026, 12, 8), M(C.b, { roughness: 0.9, transparent: true, opacity: 0.75 }), s * 0.1, -0.035, 0.113, head); b.scale.set(1, 0.6, 0.3); b.castShadow = false; });
  // ears
  const ears = [-1, 1].map(s => {
    const e = G(s * 0.085, 0.11, -0.01, head);
    const o = mesh(new THREE.ConeGeometry(0.062, 0.13, 20), fur, 0, 0.055, 0, e);
    const i = mesh(new THREE.ConeGeometry(0.038, 0.085, 16), pink, 0, 0.045, 0.02, e); i.castShadow = false;
    e.rotation.z = -s * 0.32; e.rotation.x = -0.05; e.userData.s = s; return e;
  });
  // eyes: outer group handles blink (scale y), inner ball handles looking
  const eyes = [-1, 1].map(s => {
    const o = G(s * 0.062, 0.022, 0.118, head); o.rotation.y = s * 0.2;
    const ball = G(0, 0, 0, o);
    const w = mesh(sph(0.04, 20, 16), M('#FFFFFF', { roughness: 0.3 }), 0, 0, 0, ball); w.scale.set(1, 1.08, 0.7); w.castShadow = false;
    const ir = mesh(sph(0.03, 20, 16), M(eyeCol, { roughness: 0.3 }), 0, 0, 0.017, ball); ir.scale.set(1, 1.1, 0.5); ir.castShadow = false;
    const pu = mesh(sph(0.019, 16, 12), M('#120C0A', { roughness: 0.2 }), 0, 0, 0.026, ball); pu.scale.set(1, 1.15, 0.5); pu.castShadow = false;
    const hl = mesh(sph(0.008, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' }), 0.011, 0.014, 0.034, ball); hl.castShadow = false;
    const hl2 = mesh(sph(0.004, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' }), -0.008, -0.008, 0.034, ball); hl2.castShadow = false;
    // closed "happy" eye arc, shown when eyes close with a smile
    const arc = mesh(new THREE.TorusGeometry(0.024, 0.0055, 6, 16, Math.PI), ink, 0, -0.004, 0.03, o); arc.visible = false; arc.castShadow = false;
    o.userData = { ball, pu, arc }; return o;
  });
  // nose and mouth
  const nose = mesh(sph(0.016, 12, 10), pink, 0, -0.03, 0.152, head); nose.scale.set(1.3, 0.85, 0.8);
  const mouthClosed = G(0, -0.058, 0.152, head);
  [-1, 1].forEach(s => { const a = mesh(new THREE.TorusGeometry(0.012, 0.0032, 6, 12, Math.PI), ink, s * 0.012, 0, 0, mouthClosed); a.rotation.z = Math.PI; a.castShadow = false; });
  const mouth = G(0, -0.07, 0.138, head);
  const mo = mesh(sph(0.03, 16, 12), M('#5A2230', { roughness: 0.6 }), 0, 0, 0, mouth); mo.scale.set(1, 0.1, 0.45); mo.castShadow = false;
  const tongue = mesh(sph(0.018, 12, 10), M('#FF7F9F', { roughness: 0.5 }), 0, -0.006, 0.006, mouth); tongue.scale.set(1, 0.4, 0.6); tongue.castShadow = false;
  // whiskers
  const wm = new THREE.LineBasicMaterial({ color: dark ? '#E8E2F0' : '#FFFFFF', transparent: true, opacity: 0.9 });
  [-1, 1].forEach(s => [0.012, 0, -0.012].forEach((dy, i) => {
    const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(s * 0.06, -0.048 + dy, 0.13), new THREE.Vector3(s * 0.19, -0.04 + dy * 2.4 + (i - 1) * 0.012, 0.1)]);
    head.add(new THREE.Line(g, wm));
  }));

  cat.traverse(o => { if (o.isMesh) o.userData.cat = true; });

  // ---------------- pose state ----------------
  const P = {
    sit: 1, walk: 0, walkPh: 0, crouch: 0, stretch: 0, air: 0,
    yaw: 0, pitch: 0, roll: 0, tYaw: 0, tPitch: 0, tRoll: 0, eyeX: 0, eyeY: 0,
    blink: 0, nextBlink: 2, happy: 0, mouth: 0, talk: false, listen: 0, eat: 0,
    earFlick: 0, tailAmp: 0.4, tailSpeed: 1.6, musicBob: 0, sleep: 0, t: 0
  };
  const Q = new THREE.Quaternion(), V = new THREE.Vector3();

  function update(dt, lookWorld) {
    P.t += dt; const t = P.t;
    const sit = P.sit, stand = 1 - sit;
    // hips height and body pitch
    hips.position.y = L(0.19, 0.14, sit) + P.walk * Math.abs(Math.sin(P.walkPh)) * 0.012 - P.crouch * 0.05;
    hips.position.z = L(-0.1, -0.12, sit);
    hips.rotation.x = -0.62 * sit + P.air * 0.0;
    // legs
    const sw = P.walk;
    [fl, fr, bl, br].forEach((g, i) => {
      const ph = P.walkPh + [0, Math.PI, Math.PI * 0.5, Math.PI * 1.5][i];
      if (g.userData.front) {
        g.rotation.x = 0.62 * sit + Math.sin(ph) * 0.55 * sw - P.crouch * 0.3 - P.air * 0.6;
        g.scale.y = 1 + sit * 0.62;
        g.position.z = L(0.24, 0.22, sit);
      } else {
        g.rotation.x = -1.0 * sit + 0.62 * sit + Math.sin(ph) * 0.55 * sw + P.crouch * 0.4 + P.air * 0.7;
        g.scale.y = 1 - sit * 0.25;
      }
    });
    // tail
    {
      const root = tailPts[0].set(0, L(0.235, 0.065, sit), L(-0.27, -0.22, sit));
      let pitch = L(1.05 + P.walk * 0.25, -0.25, sit), yaw = 0;
      const seg = 0.058;
      for (let i = 1; i < tailPts.length; i++) {
        const k = i / tailPts.length;
        const sway = Math.sin(t * P.tailSpeed * Math.PI - i * 0.55) * P.tailAmp * (0.05 + k * 0.22);
        pitch += L(-0.2, 0.06, sit) * (i < 3 ? 0.4 : 1);
        if (sit > 0.5 && i > 1) pitch = Math.max(pitch, -0.05) * 0.6;
        yaw += L(0, 0.42, sit) + sway;
        const cp = Math.cos(pitch);
        tailPts[i].set(tailPts[i - 1].x + Math.sin(yaw) * cp * seg, Math.max(sit > 0.5 ? 0.03 : -1, tailPts[i - 1].y + Math.sin(pitch) * seg), tailPts[i - 1].z - Math.cos(yaw) * cp * seg);
      }
      tailMesh.geometry.dispose();
      tailMesh.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tailPts), 20, 0.03, 8, false);
      tailTip.position.copy(tailPts[tailPts.length - 1]); tailBase.position.copy(root);
    }
    // neck follows the chest
    neck.position.set(0, L(0.34, 0.475, sit) - P.crouch * 0.05 + P.musicBob * 0.015, L(0.29, 0.17, sit));
    neck.position.y -= P.eat * 0.12; neck.position.z += P.eat * 0.04;
    // head look (target in rig space)
    if (lookWorld) {
      V.copy(lookWorld); rig.worldToLocal(V); V.sub(neck.position);
      const hy = Math.atan2(V.x, Math.max(0.05, V.z)) * (V.z < 0 ? 0.5 : 1), hd = Math.hypot(V.x, V.z);
      P.tYaw = clamp(hy, -1.05, 1.05); P.tPitch = clamp(-Math.atan2(V.y, hd), -0.55, 0.6);
    }
    const k = 1 - Math.exp(-dt * 7);
    P.yaw += (P.tYaw - P.yaw) * k; P.pitch += (P.tPitch - P.pitch) * k; P.roll += (P.tRoll - P.roll) * k;
    head.rotation.set(P.pitch + P.eat * 0.9 + Math.sin(t * 2.2) * 0.015 + P.musicBob * 0.08, P.yaw, P.roll + P.listen * 0.22 + Math.sin(t * 1.3) * 0.02, 'YXZ');
    // eyes: look further than the head
    const ex = clamp((P.tYaw - P.yaw) * 1.4 + P.tYaw * 0.2, -0.55, 0.55), ey = clamp((P.tPitch - P.pitch) * 1.2, -0.4, 0.4);
    P.eyeX += (ex - P.eyeX) * (1 - Math.exp(-dt * 18)); P.eyeY += (ey - P.eyeY) * (1 - Math.exp(-dt * 18));
    // blink
    P.nextBlink -= dt; if (P.nextBlink < 0) { P.blink = 1; P.nextBlink = 1.8 + Math.random() * 3.5; }
    P.blink = Math.max(0, P.blink - dt * 7);
    const blk = Math.sin(P.blink * Math.PI);
    const closed = Math.max(P.happy, P.sleep);
    eyes.forEach(o => {
      o.userData.ball.rotation.set(P.eyeY, P.eyeX, 0);
      const open = 1 - Math.max(blk, closed);
      o.scale.y = Math.max(0.06, open) * (1 + P.listen * 0.12);
      o.userData.arc.visible = closed > 0.6; o.userData.arc.scale.y = 1 / Math.max(0.06, o.scale.y) * 0.9;
      o.userData.pu.scale.set(1 + P.listen * 0.25, 1.15 + P.listen * 0.25, 0.5);
    });
    // ears
    P.earFlick = Math.max(0, P.earFlick - dt * 5);
    ears.forEach(e => { e.rotation.z = -e.userData.s * (0.32 - P.listen * 0.12) + Math.sin(P.earFlick * 9) * 0.25 * P.earFlick * e.userData.s; e.rotation.x = -0.05 - P.listen * 0.15 + P.sleep * 0.3; });
    // mouth
    let mo2 = P.mouth;
    if (P.talk) mo2 = Math.max(mo2, 0.25 + 0.6 * Math.abs(Math.sin(t * 13) * Math.sin(t * 5.3 + 1)));
    const show = mo2 > 0.08; mouth.visible = show; mouthClosed.visible = !show;
    mo.scale.y = 0.1 + mo2 * 0.75; tongue.position.y = -0.006 - mo2 * 0.008;
    // rig squash and stretch
    const sq = P.crouch * 0.18 - P.stretch * 0.14;
    rig.scale.set(1 + sq * 0.6, 1 - sq, 1 + sq * 0.6);
  }
  return { group: cat, rig, head, neck, P, update, ears, eyes, coat: C };
}
