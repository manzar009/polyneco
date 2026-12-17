// Polyneco Alpha 1 · Cat Section: a 3D room with Neko the cat.
// mountCatRoom(host, {coat, onEvent}) builds the scene in `host` and returns a small controller
// the app uses for its buttons (feed, play, talk, practice). Built with esbuild into app/cat/catroom.js.
import * as THREE from 'three';
import { buildRoom, M, mesh, sph, cyl, rbox } from './room.js';
import { buildCat } from './cat.js';
import { CatAudio } from './audio.js';
import * as TX from './textures.js';

const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = { out: t => 1 - Math.pow(1 - t, 3), inOut: t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, back: t => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); } };
const angDiff = (a, b) => { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return d; };

const GRAPH = { floor: ['box', 'sofa'], box: ['floor'], sofa: ['floor', 'table'], table: ['sofa', 'books'], books: ['table'] };
function route(a, b) {
  if (a === b) return [a];
  const prev = { [a]: null }, q = [a];
  while (q.length) { const n = q.shift(); for (const m of GRAPH[n]) if (!(m in prev)) { prev[m] = n; q.push(m); } }
  const p = []; let n = b; while (n) { p.unshift(n); n = prev[n]; } return p;
}
// furniture footprints the cat walks around and the wool bounces off (x0, z0, x1, z1)
const BLOCKS = [[-1.37, -1.98, 0.47, -1.13], [0.56, -1.05, 1.56, -0.05], [1.05, -1.98, 1.9, -1.53], [-1.95, -1.9, -1.45, -1.45], [-1.87, -0.71, -1.29, -0.13], [-1.52, 0.64, -0.72, 1.32], [1.45, 1.38, 1.9, 1.86], [-1.92, 1.5, -1.52, 1.92]];
const inBlock = (x, z, pad = 0) => BLOCKS.find(b => x > b[0] - pad && x < b[2] + pad && z > b[1] - pad && z < b[3] + pad);

export function mountCatRoom(host, opts = {}) {
  const emit = (type, data) => { try { opts.onEvent && opts.onEvent(type, data); } catch (e) { console.warn(e); } };
  const audio = new CatAudio(); audio.on = opts.sound !== false;

  // ---------- renderer, scene, camera ----------
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const cv = renderer.domElement; cv.style.cssText = 'display:block;width:100%;height:100%;touch-action:none;outline:none';
  host.appendChild(cv);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
  const AZ = (opts.az ?? 26) * Math.PI / 180, EL = (opts.el ?? 31) * Math.PI / 180;
  const camDir = V3(Math.sin(AZ) * Math.cos(EL), Math.sin(EL), Math.cos(AZ) * Math.cos(EL));
  const camTarget = opts.target ? V3(...opts.target) : V3(-0.05, 0.95, -0.15);
  let camDist = 9, intro = 0;

  const hemi = new THREE.HemisphereLight('#FFF2E2', '#D9A27A', 1.15); scene.add(hemi);
  const sun = new THREE.DirectionalLight('#FFF1DC', 2.1); sun.position.set(3.2, 6.5, 4.2); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -3.2, right: 3.2, top: 3.2, bottom: -3.2, near: 1, far: 16 });
  sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.02; sun.shadow.radius = 4; scene.add(sun);
  const winLight = new THREE.PointLight('#CFE8FF', 1.2, 4.5, 1.6); winLight.position.set(-0.45, 1.9, -1.6); scene.add(winLight);
  const lampLight = new THREE.PointLight('#FFB45A', 0, 4.5, 1.4); lampLight.position.set(-1.72, 1.45, 1.72); scene.add(lampLight);

  const R = buildRoom(scene);
  const cat = buildCat(opts.coat); scene.add(cat.group); cat.group.scale.setScalar(1.3);

  // ---------- day / evening / night ----------
  let skyMode = null, skyTex = {};
  function setSky(mode) {
    skyMode = mode; skyTex[mode] = skyTex[mode] || TX.skyTex(mode);
    R.sky.material.map = skyTex[mode]; R.sky.material.needsUpdate = true;
    const night = mode === 'night', eve = mode === 'evening';
    hemi.intensity = night ? 0.55 : eve ? 0.95 : 1.15; hemi.color.set(night ? '#B9B8FF' : eve ? '#FFD9B8' : '#FFF2E2');
    sun.intensity = night ? 0.35 : eve ? 1.6 : 2.1; sun.color.set(night ? '#9FA8FF' : eve ? '#FFC58A' : '#FFF1DC');
    winLight.color.set(night ? '#8C95FF' : eve ? '#FFB27A' : '#CFE8FF'); winLight.intensity = night ? 0.6 : 1.2;
    lampLight.intensity = night ? 2.6 : eve ? 1.2 : 0; R.shadeM.emissiveIntensity = night ? 0.9 : eve ? 0.45 : 0;
    R.clouds.material.opacity = night ? 0.18 : eve ? 0.7 : 0.95;
    renderer.toneMappingExposure = night ? 1.2 : 1.08;
  }
  const hr = new Date().getHours();
  setSky(opts.sky || (hr >= 20 || hr < 6 ? 'night' : (hr >= 17 || hr < 7) ? 'evening' : 'day'));

  // ---------- particles (hearts, notes, stars, fish, z) ----------
  const ptex = {}; const parts = [];
  function puff(kind, pos, n = 1, o = {}) {
    ptex[kind] = ptex[kind] || TX.spriteTex(kind);
    for (let i = 0; i < n; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ptex[kind], transparent: true, depthWrite: false }));
      s.position.copy(pos).add(V3((Math.random() - 0.5) * (o.spread || 0.2), Math.random() * 0.05, (Math.random() - 0.5) * (o.spread || 0.2)));
      const sz = (o.size || 0.13) * (0.8 + Math.random() * 0.4); s.scale.set(0.001, 0.001, 1); scene.add(s);
      parts.push({ s, v: V3((Math.random() - 0.5) * 0.25, (o.up || 0.55) * (0.8 + Math.random() * 0.4), (Math.random() - 0.5) * 0.25), life: 0, max: (o.life || 1.4) * (0.85 + Math.random() * 0.3), sz, wob: Math.random() * 6, delay: i * (o.stagger || 0.08) });
    }
  }
  function stepParts(dt) {
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; if (p.delay > 0) { p.delay -= dt; continue; }
      p.life += dt; const u = p.life / p.max;
      if (u >= 1) { scene.remove(p.s); p.s.material.dispose(); parts.splice(i, 1); continue; }
      p.s.position.addScaledVector(p.v, dt); p.s.position.x += Math.sin(p.life * 5 + p.wob) * dt * 0.12;
      const sc = p.sz * (u < 0.2 ? ease.back(u / 0.2) : 1); p.s.scale.set(sc, sc, 1);
      p.s.material.opacity = u > 0.65 ? 1 - (u - 0.65) / 0.35 : 1;
    }
  }

  // ---------- the cat's brain: position, spot and an action queue ----------
  const S = { spot: 'box', pos: R.spots.box.p.clone(), heading: 0.55, queue: [], cur: null, idleT: 0, busy: 0, mood: 'calm', lastPet: 0 };
  cat.group.position.copy(S.pos); cat.group.rotation.y = S.heading;
  const facingCam = () => Math.atan2(camera.position.x - S.pos.x, camera.position.z - S.pos.z);

  function goTo(target, floorPt, after = []) {
    const keep = S.cur && S.cur.type === 'jump' && S.cur.phase !== 'turn' ? [] : null;
    if (!keep) S.cur = null;
    const path = route(S.spot, target), q = [];
    let at = S.spot;
    for (const nx of path.slice(1)) {
      if (nx === 'floor') q.push({ type: 'jump', to: (R.spots[at].floor || V3(0, 0, 0)).clone(), spot: 'floor' });
      else if (at === 'floor') { q.push({ type: 'walk', to: R.spots[nx].floor.clone() }); q.push({ type: 'jump', to: R.spots[nx].p.clone(), spot: nx }); }
      else q.push({ type: 'jump', to: R.spots[nx].p.clone(), spot: nx });
      at = nx;
    }
    if (target === 'floor' && floorPt) q.push({ type: 'walk', to: floorPt.clone() });
    q.push(...after);
    if (!after.length) q.push({ type: 'face' }, { type: 'sit' });
    S.queue = q; S.idleT = 0;
  }
  const floorSafe = (p) => { const x = clamp(p.x, -1.75, 1.75), z = clamp(p.z, -1.0, 1.75); const b = inBlock(x, z, 0.12); if (!b) return V3(x, 0, z); const c = [[b[0] - 0.14, z], [b[2] + 0.14, z], [x, b[1] - 0.14], [x, b[3] + 0.14]].filter(([a, c2]) => Math.abs(a) < 1.8 && c2 > -1.1 && c2 < 1.8).sort((u, v) => Math.hypot(u[0] - x, u[1] - z) - Math.hypot(v[0] - x, v[1] - z))[0] || [0, 0.3]; return V3(c[0], 0, c[1]); };

  function turnTo(dt, ang, speed = 7) { const d = angDiff(S.heading, ang); S.heading += clamp(d, -speed * dt, speed * dt); return Math.abs(d) < 0.12; }
  function runAction(a, dt) {
    const P = cat.P; a.t = (a.t || 0) + dt;
    switch (a.type) {
      case 'wait': return a.t > (a.dur || 1);
      case 'sit': P.sit += (1 - P.sit) * (1 - Math.exp(-dt * 8)); P.walk = Math.max(0, P.walk - dt * 6); return P.sit > 0.97 && (P.sit = 1);
      case 'face': { P.walk = Math.max(0, P.walk - dt * 6); return turnTo(dt, a.ang ?? facingCam(), 5); }
      case 'walk': {
        const d = V3(a.to.x - S.pos.x, 0, a.to.z - S.pos.z), dist = d.length();
        if (P.sit > 0.05) { P.sit = Math.max(0, P.sit - dt * 5); return false; }
        if (dist < 0.03) { P.walk = Math.max(0, P.walk - dt * 8); return P.walk <= 0.01; }
        const ok = turnTo(dt, Math.atan2(d.x, d.z), 8);
        const sp = (a.run ? 1.7 : 0.85) * (ok ? 1 : 0.25) * Math.min(1, dist / 0.12 + 0.3);
        S.pos.addScaledVector(d.normalize(), Math.min(dist, sp * dt));
        P.walk = Math.min(1, P.walk + dt * 6); P.walkPh += dt * (a.run ? 16 : 10);
        return false;
      }
      case 'jump': {
        if (!a.phase) { a.phase = 'turn'; a.from = S.pos.clone(); }
        if (a.phase === 'turn') {
          P.sit = Math.max(0, P.sit - dt * 5); P.walk = Math.max(0, P.walk - dt * 6);
          if (turnTo(dt, Math.atan2(a.to.x - S.pos.x, a.to.z - S.pos.z), 9) && P.sit < 0.05) { a.phase = 'crouch'; a.t = 0; a.from = S.pos.clone(); }
          return false;
        }
        if (a.phase === 'crouch') { P.crouch = ease.out(Math.min(1, a.t / 0.17)); if (a.t >= 0.17) { a.phase = 'air'; a.t = 0; const d = a.from.distanceTo(a.to); a.dur = 0.36 + d * 0.12; a.ctrl = a.from.clone().lerp(a.to, 0.5); a.ctrl.y = Math.max(a.from.y, a.to.y) + 0.32 + d * 0.1; audio.tone(380, 0.12, 'sine', 0.06, 0, 620); } return false; }
        if (a.phase === 'air') {
          const u = Math.min(1, a.t / a.dur), e = u, i = 1 - e;
          S.pos.set(i * i * a.from.x + 2 * i * e * a.ctrl.x + e * e * a.to.x, i * i * a.from.y + 2 * i * e * a.ctrl.y + e * e * a.to.y, i * i * a.from.z + 2 * i * e * a.ctrl.z + e * e * a.to.z);
          P.crouch = Math.max(0, P.crouch - dt * 10); P.stretch = Math.sin(u * Math.PI) * 0.9; P.air = Math.sin(u * Math.PI);
          cat.rig.rotation.x = (u - 0.5) * 0.6 * Math.sign(a.to.y - a.from.y || 1) * -1;
          if (u >= 1) { a.phase = 'land'; a.t = 0; S.spot = a.spot; S.pos.copy(a.to); P.stretch = 0; P.air = 0; cat.rig.rotation.x = 0; audio.thud(); emit('spot', S.spot); }
          return false;
        }
        if (a.phase === 'land') { const u = Math.min(1, a.t / 0.26); P.crouch = Math.sin(u * Math.PI) * 0.8 * (1 - u * 0.5); return u >= 1 && !(P.crouch = 0); }
        return true;
      }
      case 'pounce': {
        if (!a.phase) { a.phase = 'aim'; a.from = S.pos.clone(); }
        if (a.phase === 'aim') { P.sit = Math.max(0, P.sit - dt * 6); turnTo(dt, Math.atan2(a.to.x - S.pos.x, a.to.z - S.pos.z), 10); P.crouch = Math.min(1, P.crouch + dt * 3); cat.P.tailAmp = 1.6; cat.P.tailSpeed = 5; if (a.t > 0.55) { a.phase = 'air'; a.t = 0; a.from = S.pos.clone(); } return false; }
        if (a.phase === 'air') {
          const u = Math.min(1, a.t / 0.32); S.pos.lerpVectors(a.from, a.to, u); S.pos.y = Math.sin(u * Math.PI) * 0.22; P.crouch = 0; P.stretch = Math.sin(u * Math.PI); P.air = Math.sin(u * Math.PI);
          if (u >= 1) { S.pos.y = 0; P.stretch = 0; P.air = 0; a.phase = 'land'; a.t = 0; audio.thud(); a.onLand && a.onLand(); }
          return false;
        }
        if (a.phase === 'land') { const u = Math.min(1, a.t / 0.3); P.crouch = Math.sin(u * Math.PI) * 0.7; if (u >= 1) { P.crouch = 0; cat.P.tailAmp = 0.4; cat.P.tailSpeed = 1.6; return true; } return false; }
        return true;
      }
      case 'eat': {
        P.sit = Math.max(0, P.sit - dt * 4); turnTo(dt, Math.atan2(BOWL.x - S.pos.x, BOWL.z - S.pos.z), 6);
        const k = Math.max(0, Math.sin(a.t * 6)); P.eat = 0.55 + k * 0.45;
        if (Math.floor(a.t * 3) !== a.lastC) { a.lastC = Math.floor(a.t * 3); audio.crunch(); eatKibble(); }
        if (a.t > 3.4) { P.eat = 0; emit('fed'); return true; }
        return false;
      }
      case 'lick': { P.happy = 1; P.mouth = 0.3 + 0.2 * Math.sin(a.t * 14); if (a.t > 1.2) { P.mouth = 0; P.happy = 0; return true; } return false; }
      case 'call': a.fn && a.fn(); return true;
    }
    return true;
  }
  function stepCat(dt) {
    if (!S.cur && S.queue.length) S.cur = S.queue.shift();
    if (S.cur) { if (runAction(S.cur, dt)) S.cur = null; S.idleT = 0; }
    else {
      S.idleT += dt; cat.P.walk = Math.max(0, cat.P.walk - dt * 6);
      if (S.idleT > 22 && !play.on && Math.random() < dt * 0.15) wander();
    }
    cat.group.position.copy(S.pos); cat.group.rotation.y = S.heading;
  }
  function wander() {
    const opts2 = ['sofa', 'box', 'floor', 'table', 'floor'];
    const pick = opts2[Math.floor(Math.random() * opts2.length)];
    if (pick === S.spot && pick !== 'floor') return;
    goTo(pick, pick === 'floor' ? floorSafe(V3(Math.random() * 2.4 - 1.2, 0, Math.random() * 1.6 - 0.2)) : null);
  }

  // ---------- look target ----------
  const look = { pointer: V3(), pointerT: -10, idle: V3(), idleT: 0 };
  let clockT = 0;
  function lookTarget(now) {
    const moving = balls.find(b => b.speed > 0.06 || b.air);
    if (moving) return moving.mesh.position;
    if (play.on && play.feather.visible) return play.feather.position;
    if (now - look.pointerT < 2.6) return look.pointer;
    if (bowl.visible && S.cur && S.cur.type !== 'eat') return BOWL;
    if (S.cur && (S.cur.type === 'walk' || S.cur.type === 'jump')) return S.cur.to.clone().setY((S.cur.to.y || 0) + 0.3);
    if (now > look.idleT) { look.idleT = now + 2.5 + Math.random() * 3; look.idle.copy(Math.random() < 0.6 ? camera.position : V3(Math.random() * 3 - 1.5, Math.random() * 1.5 + 0.3, Math.random() * 3 - 1.5)); }
    return look.idle;
  }

  // ---------- food bowl ----------
  const BOWL = V3(0.25, 0, 1.25);
  const bowl = new THREE.Group(); bowl.position.copy(BOWL); bowl.visible = false; scene.add(bowl);
  { const p = [[0, 0], [0.14, 0], [0.17, 0.02], [0.19, 0.08], [0.2, 0.085], [0.17, 0.085], [0.15, 0.03], [0, 0.03]].map(([x, y]) => new THREE.Vector2(x, y));
    mesh(new THREE.LatheGeometry(p, 40), M('#FF6FA8', { roughness: 0.35 }), 0, 0, 0, bowl);
    const fishTex = TX.spriteTex('fish'); const f = mesh(new THREE.PlaneGeometry(0.09, 0.09), new THREE.MeshBasicMaterial({ map: fishTex, transparent: true }), 0, 0.05, 0.172, bowl); f.rotation.x = -0.25; f.castShadow = false; }
  const kibble = [];
  const kcols = ['#B26B3A', '#C98552', '#9C5A2E'];
  for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 0.03 + (i % 5) * 0.023; const k = mesh(sph(0.022, 8, 6), M(kcols[i % 3]), Math.cos(a) * r, 0.045 + (i % 3) * 0.012, Math.sin(a) * r, bowl); k.scale.y = 0.7; kibble.push(k); }
  let bowlAnim = null;
  function eatKibble() { const k = kibble.find(k => k.visible); if (k) k.visible = false; }
  function feed() {
    if (S.cur && S.cur.type === 'eat') return;
    kibble.forEach(k => k.visible = true); bowl.visible = true; bowlAnim = { t: 0, dir: 1 }; audio.pop(); audio.tone(1100, 0.06, 'square', 0.03, 0.15); audio.tone(1300, 0.06, 'square', 0.03, 0.22);
    puff('fish', BOWL.clone().setY(0.2), 3, { spread: 0.3, size: 0.12 });
    const spot = BOWL.clone().add(V3(-0.36, 0, -0.08));
    play.set(false);
    goTo('floor', spot, [{ type: 'eat' }, { type: 'lick' }, { type: 'call', fn: () => { puff('heart', S.pos.clone().setY(0.6), 4, { stagger: 0.12 }); audio.meow('happy'); setTimeout(() => { bowlAnim = { t: 0, dir: -1 }; }, 900); } }, { type: 'face' }, { type: 'sit' }]);
    setTimeout(() => meow('short'), 250);
  }

  // ---------- wool balls ----------
  const balls = [];
  const trailMat = new THREE.MeshStandardMaterial({ roughness: 1 });
  function dropWool() {
    if (balls.length >= 3) { const old = balls.shift(); old.dying = 0; dying.push(old); }
    const col = R.yarnCols[Math.floor(Math.random() * R.yarnCols.length)];
    const r = 0.085, m = mesh(sph(r, 24, 16), M('#fff', { map: TX.yarnTex(col), roughness: 1 }), -1.58, 0.42, -0.42, scene);
    const b = { mesh: m, r, vel: V3(1.4 + Math.random() * 0.9, 1.5, 0.5 + Math.random() * 1.1), air: true, speed: 0, col, pts: [V3(-1.55, 0.36, -0.42)], trail: null, born: performance.now() };
    balls.push(b); audio.boing(); wiggle(R.bucket, 0.5);
    emit('wool');
    if (S.spot === 'floor' || S.spot === 'box') setTimeout(() => { cat.P.tailAmp = 1.4; cat.P.tailSpeed = 4; }, 200);
  }
  const dying = [];
  function stepBalls(dt) {
    for (const b of balls) {
      const p = b.mesh.position, v = b.vel;
      if (b.air) { v.y -= 9.8 * dt; }
      p.addScaledVector(v, dt);
      if (p.y <= b.r) { p.y = b.r; if (b.air) { if (Math.abs(v.y) > 0.6) { v.y = -v.y * 0.38; audio.tone(140, 0.06, 'sine', 0.08); } else { v.y = 0; b.air = false; } } }
      if (!b.air) { const sp = Math.hypot(v.x, v.z); const ns = Math.max(0, sp - 0.65 * dt); if (sp > 0) { v.x *= ns / sp; v.z *= ns / sp; } }
      // walls and furniture
      if (p.x < -1.95 + b.r) { p.x = -1.95 + b.r; v.x = Math.abs(v.x) * 0.6; }
      if (p.x > 1.95 - b.r) { p.x = 1.95 - b.r; v.x = -Math.abs(v.x) * 0.6; }
      if (p.z < -1.95 + b.r) { p.z = -1.95 + b.r; v.z = Math.abs(v.z) * 0.6; }
      if (p.z > 1.95 - b.r) { p.z = 1.95 - b.r; v.z = -Math.abs(v.z) * 0.6; }
      if (p.y < 0.5) { const bl = inBlock(p.x, p.z, b.r * 0.6); if (bl && !(bl[0] < -1.8 && bl[1] > -0.8 && bl[3] < 0 && performance.now() - b.born < 600)) { const dx = Math.min(p.x - bl[0], bl[2] - p.x), dz = Math.min(p.z - bl[1], bl[3] - p.z); if (dx < dz) { v.x = (p.x - (bl[0] + bl[2]) / 2 > 0 ? 1 : -1) * Math.abs(v.x) * 0.6; p.x += Math.sign(v.x) * 0.02; } else { v.z = (p.z - (bl[1] + bl[3]) / 2 > 0 ? 1 : -1) * Math.abs(v.z) * 0.6; p.z += Math.sign(v.z) * 0.02; } } }
      b.speed = Math.hypot(v.x, v.z);
      // roll
      if (b.speed > 0.001) { const ax = V3(v.z, 0, -v.x).normalize(); b.mesh.rotateOnWorldAxis(ax, b.speed * dt / b.r); }
      // yarn trail on the floor
      const last = b.pts[b.pts.length - 1];
      if (last.distanceTo(p) > 0.06 && b.pts.length < 160) { b.pts.push(V3(p.x, b.air ? p.y : 0.008, p.z)); b.dirty = (b.dirty || 0) + 1; }
      if (b.dirty > 3 || (b.dirty && b.speed < 0.05)) {
        b.dirty = 0; if (b.trail) { b.trail.geometry.dispose(); scene.remove(b.trail); }
        if (b.pts.length > 2) { const curve = new THREE.CatmullRomCurve3(b.pts); const tm = trailMat.clone(); tm.color.set(b.col); b.trail = new THREE.Mesh(new THREE.TubeGeometry(curve, b.pts.length * 3, 0.007, 5, false), tm); b.trail.castShadow = true; scene.add(b.trail); }
      }
      // the cat may go and bat a ball that stopped
      if (!b.air && b.speed < 0.05 && !b.batted && !S.cur && !S.queue.length && (S.spot === 'floor' || S.spot === 'box') && performance.now() - b.born > 2200) {
        b.batted = true;
        if (Math.random() < 0.7) { const to = floorSafe(p.clone().add(V3(-0.32, 0, -0.1))); goTo('floor', to, [{ type: 'pounce', to: V3(p.x - 0.12, 0, p.z - 0.04), onLand: () => { b.vel.set(0.8 + Math.random(), 0.9, (Math.random() - 0.5) * 1.6); b.air = true; b.batted = false; b.born = performance.now(); audio.meow('short'); emit('bat'); } }, { type: 'face' }, { type: 'sit' }]); }
      }
    }
    for (let i = dying.length - 1; i >= 0; i--) { const b = dying[i]; b.dying += dt; const s = Math.max(0.001, 1 - b.dying * 3); b.mesh.scale.setScalar(s); if (b.trail) b.trail.material.opacity = s, b.trail.material.transparent = true; if (s <= 0.001) { scene.remove(b.mesh); if (b.trail) scene.remove(b.trail); dying.splice(i, 1); } }
  }

  // ---------- play: a feather wand that follows the pointer ----------
  const play = { on: false, feather: new THREE.Group(), target: V3(0.2, 0.3, 0.6), lastPounce: 0, set: null };
  { const f = play.feather; scene.add(f); f.visible = false; f.scale.setScalar(1.5);
    const stick = mesh(cyl(0.008, 0.008, 0.6, 8), M('#C98B5B'), 0, 0.3, 0, f); stick.castShadow = false; f.userData.stick = stick;
    const tip = new THREE.Group(); f.add(tip); f.userData.tip = tip;
    ['#FF6FA8', '#FFC93C', '#3BA8F5', '#9B7BF7'].forEach((c, i) => { const fe = mesh(sph(0.05, 12, 8), M(c, { roughness: 0.9 }), Math.cos(i * 1.6) * 0.03, -0.06 - i * 0.025, Math.sin(i * 1.6) * 0.03, tip); fe.scale.set(0.45, 1.6, 0.18); fe.rotation.z = (i - 1.5) * 0.4; });
    mesh(sph(0.025), M('#FFFFFF'), 0, 0, 0, tip);
  }
  const yarnLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V3(), V3()]), new THREE.LineBasicMaterial({ color: '#7A5A44' })); scene.add(yarnLine); yarnLine.visible = false;
  play.set = (on) => {
    play.on = on; play.feather.visible = on; yarnLine.visible = on;
    if (on) { play.target.set(S.pos.x + 0.5, 0.25, S.pos.z + 0.4); if (S.spot !== 'floor') goTo('floor', floorSafe(V3(0.1, 0, 0.5))); audio.sparkle(); }
    emit('play', on);
  };
  function stepPlay(dt, now) {
    if (!play.on) return;
    const f = play.feather;
    f.position.lerp(play.target, 1 - Math.exp(-dt * 10));
    f.userData.tip.position.set(Math.sin(now * 0.004) * 0.02, 0, Math.cos(now * 0.005) * 0.02);
    f.userData.tip.rotation.z = Math.sin(now * 0.006) * 0.4;
    const top = f.position.clone().add(V3(0.0, 0.62, 0.15)); f.userData.stick.position.set(0, 0.3, 0.07); f.userData.stick.rotation.x = 0.25;
    yarnLine.geometry.setFromPoints([f.position.clone().add(V3(0, 0.6, 0.15)), f.position.clone()]);
    if (S.spot !== 'floor') return;
    const d = Math.hypot(f.position.x - S.pos.x, f.position.z - S.pos.z);
    if (!S.cur && !S.queue.length) {
      if (d < 0.5 && now - play.lastPounce > 1200) { play.lastPounce = now; S.queue = [{ type: 'pounce', to: floorSafe(V3(f.position.x - Math.sin(S.heading) * 0.12, 0, f.position.z - Math.cos(S.heading) * 0.12)), onLand: () => { puff('star', f.position.clone().setY(0.3), 3, { spread: 0.25, size: 0.1 }); if (Math.random() < 0.5) meow('happy'); emit('caught'); } }]; }
      else if (d > 0.45) { const to = floorSafe(V3(f.position.x - (f.position.x - S.pos.x) / d * 0.36, 0, f.position.z - (f.position.z - S.pos.z) / d * 0.36)); S.queue = [{ type: 'walk', to, run: d > 1 }]; }
    } else if (S.cur && S.cur.type === 'walk') { const to = floorSafe(V3(f.position.x - (f.position.x - S.pos.x) / Math.max(d, 0.01) * 0.36, 0, f.position.z - (f.position.z - S.pos.z) / Math.max(d, 0.01) * 0.36)); S.cur.to.copy(to); }
  }

  // ---------- radio ----------
  function toggleRadio() {
    if (audio.musicOn) { audio.stopMusic(); R.radioDial.material.emissiveIntensity = 0; emit('radio', false); }
    else { audio.startMusic(); R.radioDial.material.emissiveIntensity = 1.2; emit('radio', true); puff('note', R.radioTop, 2, { spread: 0.2, size: 0.12 }); }
    audio.click();
  }
  let lastBeat = -1;
  function stepRadio(dt) {
    const b = audio.beat(), rb = R.radioBody;
    if (!b) { rb.scale.lerp(V3(1, 1, 1), 1 - Math.exp(-dt * 10)); rb.rotation.z *= 0.9; R.antenna.rotation.z = -0.35; cat.P.musicBob *= 0.9; return; }
    const pulse = Math.pow(1 - b.p, 3);
    rb.scale.set(1 + pulse * 0.07, 1 - pulse * 0.06 + Math.max(0, Math.sin(b.p * Math.PI)) * 0.04, 1 + pulse * 0.07);
    rb.position.y = Math.max(0, Math.sin(b.p * Math.PI)) * 0.025 * (b.i % 2 ? 1 : 0.5);
    rb.rotation.z = Math.sin((b.i + b.p) * Math.PI) * 0.05;
    R.antenna.rotation.z = -0.35 + Math.sin((b.i + b.p) * Math.PI * 2) * 0.18;
    cat.P.musicBob = Math.sin((b.i + b.p) * Math.PI);
    if (b.i !== lastBeat) { lastBeat = b.i; if (b.i % 2 === 0) puff(Math.random() < 0.5 ? 'note' : 'note2', R.radioTop, 1, { spread: 0.15, size: 0.11, up: 0.45, life: 2 }); }
  }

  // ---------- wiggles for props ----------
  const wig = [];
  function wiggle(obj, amp = 1) { if (!obj) return; obj.userData.base = obj.userData.base || { s: obj.scale.clone(), r: obj.rotation.clone() }; wig.push({ obj, t: 0, amp }); }
  function stepWiggle(dt) {
    for (let i = wig.length - 1; i >= 0; i--) {
      const w = wig[i]; w.t += dt; const u = w.t / 0.6, b = w.obj.userData.base;
      if (u >= 1) { w.obj.scale.copy(b.s); w.obj.rotation.copy(b.r); wig.splice(i, 1); continue; }
      const k = Math.sin(u * Math.PI * 3) * (1 - u) * w.amp;
      w.obj.scale.set(b.s.x * (1 + k * 0.06), b.s.y * (1 - k * 0.06), b.s.z * (1 + k * 0.06)); w.obj.rotation.z = b.r.z + k * 0.04;
    }
  }

  // ---------- expressions: hold one for a while, then ease back ----------
  const exprT = {};
  function expr(k, sec = 1.5) {
    if (!(k in cat.P)) { if (k === 'love' || k === 'wave') k = 'happy'; else if (k === 'surprise' || k === 'curious') { cat.P.earFlick = 1; cat.P.tRoll = k === 'curious' ? 0.25 : 0; setTimeout(() => { cat.P.tRoll = 0; }, sec * 1000); return; } else return; }
    cat.P[k] = 1; clearTimeout(exprT[k]);
    if (k === 'love' || k === 'surprise') { cat.P.sad = 0; }
    if (k === 'sad') { cat.P.love = 0; cat.P.happy = 0; }
    exprT[k] = setTimeout(() => { cat.P[k] = 0; }, sec * 1000);
  }
  // ---------- meow, pet, talk ----------
  function meow(kind = 'normal') {
    const d = audio.meow(kind); const P = cat.P;
    let t0 = performance.now(); const anim = () => { const u = (performance.now() - t0) / 1000 / d; if (u >= 1) { P.mouth = 0; P.tPitch = 0; return; } P.mouth = Math.sin(Math.min(1, u * 1.2) * Math.PI) * 0.95; requestAnimationFrame(anim); };
    anim(); P.earFlick = 1; P.tRoll = (Math.random() - 0.5) * 0.3; setTimeout(() => { P.tRoll = 0; }, 700);
    emit('meow', kind);
    return d;
  }
  function pet() {
    const now = performance.now(); if (now - S.lastPet < 900) return; S.lastPet = now;
    cat.P.happy = 1; expr('love', 1.8); audio.purr(1.6); puff('heart', S.pos.clone().setY(S.pos.y + 0.7), 2, { stagger: 0.15 });
    cat.P.tailAmp = 0.9; setTimeout(() => { cat.P.happy = 0; cat.P.tailAmp = 0.4; }, 1500);
    emit('pet');
  }

  // ---------- picking and pointer ----------
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const lookPlane = new THREE.Plane(V3(0, 0, 1), -0.2), floorPlane = new THREE.Plane(V3(0, 1, 0), -0.25);
  const setNDC = (e) => { const r = cv.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera); };
  const pickables = () => [cat.group, ...balls.map(b => b.mesh), ...R.pick];
  function pickAt(e) {
    setNDC(e);
    const hits = ray.intersectObjects(pickables(), true);
    for (const h of hits) {
      let o = h.object; if (o === play.feather) continue;
      const ball = balls.find(b => b.mesh === o); if (ball) return { kind: 'ball', ball, point: h.point };
      while (o && !o.userData.pick) o = o.parent;
      if (o) return { kind: o.userData.pick, obj: o, point: h.point };
    }
    return null;
  }
  let down = null, petting = false;
  const onMove = (e) => {
    setNDC(e);
    const hits = ray.intersectObjects(R.pick, true);
    if (hits[0]) look.pointer.copy(hits[0].point); else ray.ray.intersectPlane(lookPlane, look.pointer);
    look.pointerT = performance.now() / 1000;
    par.tx = ndc.x; par.ty = ndc.y;
    if (play.on) { const p = V3(); if (ray.ray.intersectPlane(floorPlane, p)) play.target.set(clamp(p.x, -1.8, 1.8), 0.25, clamp(p.z, -1.0, 1.85)); }
    if (down && down.kind === 'cat') { const dd = Math.hypot(e.clientX - down.x, e.clientY - down.y); if (dd > 18) { petting = true; pet(); } }
  };
  const onDown = (e) => {
    audio.c; // unlock audio on first touch
    cv.setPointerCapture && cv.setPointerCapture(e.pointerId);
    const h = pickAt(e); down = { x: e.clientX, y: e.clientY, kind: h && h.kind, h }; petting = false;
    onMove(e);
  };
  const onUp = (e) => {
    if (!down) return; const h = down.h, moved = Math.hypot(e.clientX - down.x, e.clientY - down.y) > 14; down = null;
    if (moved || !h) return;
    tap(h);
  };
  function tap(h) {
    const k = h.kind;
    emit('tap', k);
    if (k === 'cat') { if (!petting) { meow(Math.random() < 0.2 ? 'long' : 'normal'); puff('heart', S.pos.clone().setY(S.pos.y + 0.7), 1); } return; }
    if (k === 'ball') { const b = h.ball; b.vel.set((Math.random() - 0.5) * 2.4, 1.2, (Math.random() - 0.5) * 2.4); b.air = true; b.born = performance.now(); b.batted = false; audio.boing(); return; }
    if (play.on && (k === 'floor')) return;
    if (k === 'sofa' || k === 'table' || k === 'books' || k === 'box') {
      wiggle(h.obj, 0.4);
      if (S.spot === k && !S.cur) { meow('short'); return; }
      play.set(false); goTo(k); return;
    }
    if (k === 'floor') { play.set(false); goTo('floor', floorSafe(h.point)); return; }
    if (k === 'radio') { wiggle(R.radio, 0.8); toggleRadio(); return; }
    if (k === 'wool') { dropWool(); return; }
    if (k === 'window') { const order = ['day', 'evening', 'night']; setSky(order[(order.indexOf(skyMode) + 1) % 3]); audio.chime(); emit('sky', skyMode); return; }
    if (k === 'clock') { wiggle(R.clock, 1); audio.chime(); emit('clock', new Date()); return; }
    if (k === 'lamp') { wiggle(R.lamp, 0.6); const on = lampLight.intensity < 0.5; lampLight.intensity = on ? 2.4 : 0; R.shadeM.emissiveIntensity = on ? 0.9 : 0; audio.click(); return; }
    if (k === 'frame' || k === 'plant') { wiggle(h.obj, 1); audio.tone(700, 0.08, 'triangle', 0.06); emit(k); return; }
  }
  cv.addEventListener('pointermove', onMove); cv.addEventListener('pointerdown', onDown); cv.addEventListener('pointerup', onUp);
  cv.addEventListener('pointercancel', () => { down = null; });

  // ---------- camera fit ----------
  const par = { x: 0, y: 0, tx: 0, ty: 0 };
  // the things that must stay in view; the walls and floor run on past the frame
  const fitPts = [V3(1.88, 0, -1.6), V3(1.7, 0.3, 1.5), V3(-1.45, 0, 1.3), V3(-1.95, 2.45, -0.9), V3(-0.45, 2.5, -2), V3(1.7, 2.2, -2)];
  let W = 1, H = 1;
  function placeCamera(dist) {
    camera.position.copy(camTarget).addScaledVector(camDir, dist);
    camera.position.x += par.x * 0.35; camera.position.y += par.y * 0.2;
    camera.lookAt(camTarget); camera.updateMatrixWorld();
  }
  function fit() {
    const r = host.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
    renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix();
    const pad = opts.pad || { top: 0.12, bottom: 0.2 };
    // binary-search the distance so the diorama fits, then centre it in the free space
    let lo = 3, hi = 40;
    for (let i = 0; i < 28; i++) {
      const mid = (lo + hi) / 2; placeCamera(mid);
      let ok = true; for (const p of fitPts) { const q = p.clone().project(camera); if (Math.abs(q.x) > 0.98 || q.y > 1 - pad.top * 2 + 0.0 || q.y < -1 + pad.bottom * 2) { ok = false; break; } }
      if (ok) hi = mid; else lo = mid;
    }
    camDist = hi * (opts.zoom || 1);
    // centre the room in the free space between the header and the buttons
    placeCamera(camDist);
    let y0 = 1, y1 = -1; for (const p of fitPts) { const q = p.clone().project(camera); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); }
    const want = ((1 - pad.top * 2) + (-1 + pad.bottom * 2)) / 2, have = (y0 + y1) / 2;
    const halfH = Math.tan(camera.fov * Math.PI / 360) * camDist;
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
    camTarget.addScaledVector(up, (have - want) * halfH);
    return iter;
  }
  let iter = 0;
  function refit() { for (iter = 0; iter < 3; iter++) fit(); }
  const ro = new ResizeObserver(() => refit()); ro.observe(host); refit();

  // ---------- loop ----------
  let alive = true, raf = 0, lastT = performance.now();
  function frame() {
    if (!alive) return;
    if (!host.isConnected) { destroy(); return; }
    raf = requestAnimationFrame(frame);
    if (document.hidden) return;
    const now = performance.now(), dt = Math.min(0.05, (now - lastT) / 1000), ns = now / 1000; lastT = now;
    intro = Math.min(1, intro + dt / 1.4);
    par.x += (par.tx - par.x) * (1 - Math.exp(-dt * 2)); par.y += (par.ty - par.y) * (1 - Math.exp(-dt * 2));
    placeCamera(camDist * (1 + (1 - ease.out(intro)) * 0.35));
    if (opts.debugView) { const v = opts.debugView(S, cat); camera.position.copy(v.p); camera.lookAt(v.t.x, v.t.y, v.t.z); }
    stepCat(dt); stepBalls(dt); stepPlay(dt, now); stepRadio(dt); stepWiggle(dt); stepParts(dt);
    cat.update(dt, lookTarget(ns));
    // bowl pop in / out
    if (bowlAnim) { bowlAnim.t += dt; const u = Math.min(1, bowlAnim.t / 0.45); const s = bowlAnim.dir > 0 ? ease.back(u) : 1 - ease.out(u); bowl.scale.setScalar(Math.max(0.001, s)); if (u >= 1) { if (bowlAnim.dir < 0) bowl.visible = false; bowlAnim = null; } }
    // clock hands
    clockT += dt; if (clockT > 0.25) { clockT = 0; const d = new Date(), s = d.getSeconds(), m = d.getMinutes() + s / 60, h = (d.getHours() % 12) + m / 60; R.hands.s.rotation.z = -s / 60 * Math.PI * 2; R.hands.m.rotation.z = -m / 60 * Math.PI * 2; R.hands.h.rotation.z = -h / 12 * Math.PI * 2; }
    R.clouds.material.map.offset.x = (ns * 0.012) % 1;
    R.curtains.forEach((c, i) => c.rotation.y = Math.sin(ns * 0.8 + i) * 0.03);
    R.leaves.forEach((l, i) => l.rotation.z = Math.sin(ns * 1.1 + i) * 0.03);
    // sleepy at night when nothing happens for a long time
    const sleepy = skyMode === 'night' && S.idleT > 30 && !audio.musicOn;
    cat.P.sleep += ((sleepy ? 1 : 0) - cat.P.sleep) * (1 - Math.exp(-dt * 1.5));
    if (!sleepy && !S.cur && S.idleT > 6 && Math.random() < dt * 0.04) expr(Math.random() < 0.5 ? 'curious' : 'wave', 1.4);
    if (sleepy && Math.random() < dt * 0.7) puff('zz', S.pos.clone().setY(S.pos.y + 0.7), 1, { size: 0.1, up: 0.3, life: 2.2 });
    renderer.render(scene, camera);
  }
  frame();

  function destroy() {
    if (!alive) return; alive = false; cancelAnimationFrame(raf); ro.disconnect(); audio.dispose();
    try { audio.ctx && audio.ctx.close(); } catch (e) {}
    scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { m.map && m.map.dispose(); m.dispose(); }); });
    renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) {} cv.remove();
  }

  return {
    destroy, meow, feed, dropWool, toggleRadio, pet,
    setPlay: (on) => play.set(on ?? !play.on), get playing() { return play.on; },
    goTo: (spot) => goTo(spot),
    setTalking: (on) => { cat.P.talk = !!on; if (!on) cat.P.mouth = 0; },
    setListening: (on) => { cat.P.listen = on ? 1 : 0; cat.P.earFlick = 1; },
    react: (kind) => {
      const top = S.pos.clone().setY(S.pos.y + 0.75);
      if (kind === 'happy') { cat.P.happy = 1; puff('heart', top, 3, { stagger: 0.1 }); setTimeout(() => cat.P.happy = 0, 1200); }
      else if (kind === 'star') { puff('star', top, 5, { spread: 0.4, stagger: 0.06 }); audio.sparkle(); }
      else if (kind === 'think') { puff('q', top, 1, { size: 0.16, up: 0.25, life: 1.6 }); expr('curious', 1.6); }
      else if (kind === 'love') { expr('love', 2.2); puff('heart', top, 4, { stagger: 0.12 }); audio.purr(1.4); }
      else if (kind === 'surprised') { expr('surprise', 1.1); cat.P.earFlick = 1; }
      else if (kind === 'sad') { expr('sad', 2.4); }
      else if (kind === 'curious') { expr('curious', 2); }
      else if (kind === 'laugh') { cat.P.happy = 1; cat.P.tailAmp = 1; setTimeout(() => { cat.P.happy = 0; cat.P.tailAmp = 0.4; }, 1400); puff('note', top, 2, { stagger: 0.15 }); }
      else if (kind === 'wave') { expr('wave', 1.6); }
    },
    expr: (k, sec) => expr(k, sec),
    setSound: (on) => { audio.on = !!on; if (!on) audio.stopMusic(); },
    get radioOn() { return audio.musicOn; },
    get spot() { return S.spot; },
    get sky() { return skyMode; },
    audio
  };
}
export { mountHousePath, HOUSE as HOUSE_ROOMS } from './housepath.js';
