// @ts-nocheck
import * as THREE from "three";

const face = (dx, dz) => Math.atan2(-dz, dx);
const sm = (k) => k * k * (3 - 2 * k);
// keyframes: [t, x, z, ry, brake, ind]
const kf = (arr) => (t) => {
  if (t <= arr[0][0]) return arr[0].slice(1);
  for (let i = 0; i < arr.length - 1; i++) {
    const a = arr[i], b = arr[i + 1];
    if (t <= b[0]) {
      const k = (t - a[0]) / (b[0] - a[0] || 1); const e = a[7] === "lin" ? k : sm(k);
      let dr = b[3] - a[3]; while (dr > Math.PI) dr -= 2 * Math.PI; while (dr < -Math.PI) dr += 2 * Math.PI;
      return [a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e, a[3] + dr * e, a[4], a[5]];
    }
  }
  return arr[arr.length - 1].slice(1);
};
const lin = (arr) => kf(arr.map((r) => [r[0], r[1], r[2], r[3], r[4] || 0, r[5] || 0, 0, "lin"]));

export class SimScene {
  // opts.manual = true → nessun requestAnimationFrame / ResizeObserver: si disegna con renderAt(t) (usato da Remotion, deterministico)
  constructor(canvas, opts = {}) {
    this.canvas = canvas; this.manual = !!opts.manual;
    const r = (this.r = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: this.manual }));
    r.outputEncoding = THREE.sRGBEncoding; r.toneMapping = THREE.NoToneMapping;
    r.setPixelRatio(this.manual ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(45, 1, 0.1, 400);
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x778899, 0.95));
    const dl = new THREE.DirectionalLight(0xffffff, 0.8); dl.position.set(-10, 25, 15); this.scene.add(dl);
    this.world = new THREE.Group(); this.scene.add(this.world);
    this.sph = { th: -0.95, ph: 0.95, rad: 31 }; this.user = false; this.t0 = performance.now(); this.running = true;
    this.actors = []; this.updaters = []; this.T = 10;
    this.loop = this.loop.bind(this);
    if (!this.manual) {
      this.bind(); this.resize(); this._ro = new ResizeObserver(() => this.resize()); this._ro.observe(canvas.parentElement || canvas);
      this.raf = requestAnimationFrame(this.loop);
    }
  }
  M(c, o = {}) { return new THREE.MeshStandardMaterial({ color: c, roughness: 0.8, ...o }); }
  box(w, h, d, c, x = 0, y = 0, z = 0, p) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), this.M(c)); m.position.set(x, y, z); (p || this.world).add(m); return m; }
  cyl(rt, rb, h, c, x, y, z, seg = 12, p) { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), this.M(c)); m.position.set(x, y, z); (p || this.world).add(m); return m; }
  clear() {
    this.world.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose()); });
    this.world.clear(); this.actors = []; this.updaters = [];
  }
  car(color, o = {}) {
    const g = new THREE.Group(); const L = o.len || 4.2;
    const body = this.box(L, 0.7, 1.8, color, 0, 0.6, 0, g); this.box(L * 0.5, 0.55, 1.6, color, -0.3, 1.2, 0, g);
    const gm = new THREE.MeshPhongMaterial({ color: 0x9ec9e8, transparent: true, opacity: 0.45, depthWrite: false });
    const gl = new THREE.Mesh(new THREE.BoxGeometry(L * 0.5 + 0.02, 0.4, 1.62), gm); gl.position.set(-0.3, 1.22, 0); g.add(gl);
    [[1.3, 0.9], [1.3, -0.9], [-1.3, 0.9], [-1.3, -0.9]].forEach(([x, z]) => { const w = this.cyl(0.35, 0.35, 0.3, 0x151515, x, 0.35, z, 14, g); w.rotation.x = Math.PI / 2; });
    const lamp = (c, x, z) => { const m = new THREE.MeshStandardMaterial({ color: c, emissive: 0x000000 }); const b = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.2, 0.35), m); b.position.set(x, 0.75, z); g.add(b); return m; };
    const a = { g, brake: [lamp(0xaa0000, -L / 2, 0.6), lamp(0xaa0000, -L / 2, -0.6)], indR: [], indL: [], head: [lamp(0xfff2b0, L / 2, 0.6), lamp(0xfff2b0, L / 2, -0.6)], hazard: false };
    const ind = (x, z) => { const m = new THREE.MeshStandardMaterial({ color: 0xff9900, emissive: 0x000000 }); const b = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, 0.2), m); b.position.set(x, 0.9, z); g.add(b); return m; };
    a.indR = [ind(L / 2, 0.82), ind(-L / 2, 0.82)]; a.indL = [ind(L / 2, -0.82), ind(-L / 2, -0.82)];
    if (o.chains) [[1.3, 0.9], [1.3, -0.9], [-1.3, 0.9], [-1.3, -0.9]].forEach(([x, z]) => { const t = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.03, 6, 16), this.M(0xffcc00)); t.position.set(x, 0.35, z); g.add(t); });
    this.world.add(g); return a;
  }
  actor(a, fn, o = {}) { a.fn = fn; a.hero = !!o.hero; this.actors.push(a); return a; }
  road(len, w, x = 0, z = 0, rot = 0, dashes = true, col = 0x3b3f43) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; this.world.add(g);
    this.box(len, 0.06, w, col, 0, 0.03, 0, g);
    this.box(len, 0.02, 0.12, 0xffffff, 0, 0.08, w / 2 - 0.3, g); this.box(len, 0.02, 0.12, 0xffffff, 0, 0.08, -w / 2 + 0.3, g);
    if (dashes) for (let i = -len / 2 + 2; i < len / 2; i += 5) this.box(2.5, 0.02, 0.12, 0xffffff, i, 0.08, 0, g);
    return g;
  }
  ground(c = 0x7fae6b) { const m = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), this.M(c, { roughness: 1 })); m.rotation.x = -Math.PI / 2; m.position.y = -0.02; this.world.add(m); this.gm = m; }
  stopLine(x, z, vertical = true) { this.box(vertical ? 0.5 : 6, 0.02, vertical ? 3.4 : 0.5, 0xffffff, x, 0.09, z); }
  // cartelli 3D
  sign(kind, x, z, ry = 0) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; g.scale.setScalar(1.7); this.world.add(g);
    this.cyl(0.05, 0.05, 2.6, 0x888888, 0, 1.3, 0, 8, g);
    let face;
    const mk = (geo, c, rot = [Math.PI / 2, 0, 0]) => { const m = new THREE.Mesh(geo, this.M(c)); m.rotation.set(...rot); m.position.set(0, 2.9, 0); g.add(m); return m; };
    if (kind === "stop") { const o = mk(new THREE.CylinderGeometry(0.65, 0.65, 0.06, 8), 0xffffff, [Math.PI / 2, Math.PI / 8, 0]); const m = mk(new THREE.CylinderGeometry(0.58, 0.58, 0.07, 8), 0xd0263a, [Math.PI / 2, Math.PI / 8, 0]);
      const cv = document.createElement("canvas"); cv.width = 128; cv.height = 64; const c = cv.getContext("2d"); c.fillStyle = "#d0263a"; c.fillRect(0, 0, 128, 64); c.fillStyle = "#fff"; c.font = "bold 44px sans-serif"; c.textAlign = "center"; c.fillText("STOP", 64, 48);
      const p = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv) })); p.position.set(0, 2.9, 0.04); p.rotation.y = 0; g.add(p); p.position.x = 0; p.position.z = 0.04; o.rotation.y = 0; }
    else if (kind === "pericolo") { mk(new THREE.CylinderGeometry(0.8, 0.8, 0.05, 3), 0xd0263a, [Math.PI / 2, 0, Math.PI / 2 + Math.PI]); mk(new THREE.CylinderGeometry(0.55, 0.55, 0.07, 3), 0xffffff, [Math.PI / 2, 0, Math.PI / 2 + Math.PI]); this.box(0.08, 0.35, 0.08, 0x111111, 0, 2.85, 0.05, g); }
    else if (kind === "yield") { mk(new THREE.CylinderGeometry(0.8, 0.8, 0.05, 3), 0xd0263a, [Math.PI / 2, 0, Math.PI / 2]); mk(new THREE.CylinderGeometry(0.5, 0.5, 0.07, 3), 0xffffff, [Math.PI / 2, 0, Math.PI / 2]); }
    else if (kind === "divieto") { mk(new THREE.CylinderGeometry(0.65, 0.65, 0.05, 24), 0xd0263a); mk(new THREE.CylinderGeometry(0.47, 0.47, 0.07, 24), 0xffffff); this.box(0.3, 0.2, 0.08, 0xd0263a, -0.12, 2.9, 0.05, g); this.box(0.3, 0.2, 0.08, 0x222222, 0.14, 2.9, 0.05, g); }
    else if (kind === "obbligo") { mk(new THREE.CylinderGeometry(0.65, 0.65, 0.05, 24), 0x0b57a4); this.box(0.5, 0.1, 0.08, 0xffffff, 0, 2.9, 0.05, g); }
    else if (kind === "lim30") { mk(new THREE.CylinderGeometry(0.65, 0.65, 0.05, 24), 0xd0263a); mk(new THREE.CylinderGeometry(0.47, 0.47, 0.07, 24), 0xffffff); this.box(0.35, 0.3, 0.08, 0x111111, 0, 2.9, 0.05, g); }
    return g;
  }
  light(x, z, fn) {
    const g = new THREE.Group(); g.position.set(x, 0, z); this.world.add(g);
    this.cyl(0.07, 0.07, 3.6, 0x555555, 0, 1.8, 0, 8, g); this.box(0.5, 1.3, 0.4, 0x222222, 0, 3.6, 0, g);
    const L = ["r", "y", "g"].map((k, i) => { const m = new THREE.MeshStandardMaterial({ color: k === "r" ? 0x550000 : k === "y" ? 0x554400 : 0x004400, emissive: 0 }); const s = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), m); s.position.set(0, 3.95 - i * 0.35, 0.22); g.add(s); return m; });
    const cols = { r: 0xff2222, y: 0xffcc00, g: 0x22ff44 };
    this.updaters.push((t) => { const ph = fn(t); ["r", "y", "g"].forEach((k, i) => { L[i].emissive.setHex(ph === k ? cols[k] : 0); }); });
  }
  person(x, z, c = 0xe07b00) { const g = new THREE.Group(); g.position.set(x, 0, z); this.world.add(g); this.cyl(0.22, 0.22, 1.1, c, 0, 0.75, 0, 10, g); const h = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 12), this.M(0xf1c9a0)); h.position.y = 1.55; g.add(h); this.box(0.1, 0.1, 0.5, c, 0, 1.2, 0.25, g).visible = false; const arm = this.box(0.1, 0.7, 0.1, c, 0.3, 1.25, 0, g); g.arm = arm; return g; }
  cone(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); this.world.add(g); this.cyl(0.04, 0.25, 0.7, 0xff6a00, 0, 0.35, 0, 10, g); this.cyl(0.14, 0.17, 0.12, 0xffffff, 0, 0.35, 0, 10, g); this.box(0.5, 0.04, 0.5, 0x222222, 0, 0.02, 0, g); }
  tri(x, z) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.05, 3), this.M(0xd0263a)); m.rotation.set(Math.PI / 2, 0, Math.PI / 2); m.position.set(x, 0.5, z); m.rotation.order = "YXZ"; this.world.add(m); return m; }
  rain() { const n = 700, pos = new Float32Array(n * 6); for (let i = 0; i < n; i++) { const x = (Math.random() - 0.5) * 80, y = Math.random() * 30, z = (Math.random() - 0.5) * 60; pos.set([x, y, z, x, y - 1.2, z], i * 6); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xaaccff })); this.world.add(l);
    this.updaters.push((t, dt) => { const p = g.attributes.position.array; for (let i = 0; i < n; i++) { for (const o of [1, 4]) { p[i * 6 + o] -= 28 * dt; } if (p[i * 6 + 1] < 0) { p[i * 6 + 1] += 30; p[i * 6 + 4] += 30; } } g.attributes.position.needsUpdate = true; }); }
  snow() { const n = 900, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) pos.set([(Math.random() - 0.5) * 80, Math.random() * 25, (Math.random() - 0.5) * 60], i * 3);
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 0.35 })); this.world.add(p);
    this.updaters.push((t, dt) => { const a = g.attributes.position.array; for (let i = 0; i < n; i++) { a[i * 3 + 1] -= 2.5 * dt; a[i * 3] += Math.sin(t + i) * 0.01; if (a[i * 3 + 1] < 0) a[i * 3 + 1] = 25; } g.attributes.position.needsUpdate = true; }); }

  load(kind, v) {
    this.clear(); this.scene.background = new THREE.Color(0xcfe3f2); this.T = 11; this.kind = kind; this.v = v;
    let wet = kind === "pioggia"; const snowy = kind === "neve";
    this.ground(snowy ? 0xf2f6fa : wet ? 0x6c8b7a : 0x7fae6b);
    const hero = this.car(0x2a6fdb); const H = (fn) => this.actor(hero, fn, { hero: true });
    const other = (c, fn, o) => { const a = this.car(c, o); this.actor(a, fn); return a; };
    this.sph = { th: -0.95, ph: 0.95, rad: 31 }; this.user = false; this.focus = new THREE.Vector3(0, 0, 0);
    if (["incrocio", "stop", "semaforo", "agente"].includes(kind)) {
      this.road(70, 7); this.road(70, 7, 0, 0, Math.PI / 2); this.box(7.2, 0.07, 7.2, 0x3b3f43, 0, 0.035, 0);
      this.stopLine(-4.4, 1.8); this.stopLine(1.8, 4.4, false);
      if (kind === "incrocio") {
        const three = v === "tre";
        H(kf([[0, -26, 1.8, 0, 0, 0], [4, -8, 1.8, 0, 1, 0], [6.8, -8, 1.8, 0, 1, 0], [10.5, 18, 1.8, 0, 0, 0]].map((r) => r)));
        other(0xd0263a, kf([[0, 1.8, 26, Math.PI / 2, 0, 0], [5.5, 1.8, -26, Math.PI / 2, 0, 0]].map((r) => [...r, 0, "lin"])));
        if (three) other(0xe0a800, kf([[0, -1.8, -26, -Math.PI / 2, 0, 0], [4, -1.8, -8, -Math.PI / 2, 1, 0], [8.5, -1.8, -8, -Math.PI / 2, 1, 0], [11, -1.8, 20, -Math.PI / 2, 0, 0]]));
      }
      if (kind === "stop") {
        this.sign("stop", -5.5, 4.9, Math.PI / 2 * 0);
        H(kf([[0, -26, 1.8, 0, 0, 0], [3.2, -5.6, 1.8, 0, 1, 0], [7, -5.6, 1.8, 0, 1, 0], [10.5, 18, 1.8, 0, 0, 0]]));
        other(0xd0263a, kf([[0, 1.8, 26, Math.PI / 2, 0, 0], [8, 1.8, -26, Math.PI / 2, 0, 0]].map((r) => [...r, 0, "lin"])));
      }
      if (kind === "semaforo") {
        const y = v === "giallo";
        this.light(-5.2, 4.9, (t) => (y ? (t < 2.0 ? "g" : t < 5 ? "y" : t < 8 ? "r" : "g") : (t < 6.2 ? "r" : "g")));
        if (y) H(lin([[0, -22, 1.8, 0], [3.3, -2, 1.8, 0], [4.4, 3, 1.8, 0], [7, 30, 1.8, 0]]));
        else H(kf([[0, -26, 1.8, 0, 0, 0], [3.2, -5.6, 1.8, 0, 1, 0], [6.4, -5.6, 1.8, 0, 1, 0], [10.5, 18, 1.8, 0, 0, 0]]));
        other(0xd0263a, kf([[0, 1.8, 26, Math.PI / 2, 0, 0], [3, 1.8, 5, Math.PI / 2, 1, 0], [6.4, 1.8, 5, Math.PI / 2, 1, 0], [9, 1.8, -26, Math.PI / 2, 0, 0]]));
        if (y) this.actors[this.actors.length - 1].fn = kf([[0, 1.8, 26, Math.PI / 2, 0, 0], [4.8, 1.8, 6, Math.PI / 2, 1, 0], [8.2, 1.8, 6, Math.PI / 2, 1, 0], [11, 1.8, -26, Math.PI / 2, 0, 0]]);
      }
      if (kind === "agente") {
        const ag = this.person(-3, -2.5, 0x1a3a8a); this.updaters.push((t) => { ag.arm.position.y = t < 6.5 ? 1.7 : 1.25; ag.arm.rotation.z = 0; ag.arm.scale.y = 1; });
        this.light(-5.2, 4.9, () => "g");
        H(kf([[0, -26, 1.8, 0, 0, 0], [3.5, -6, 1.8, 0, 1, 0], [6.5, -6, 1.8, 0, 1, 0], [10.5, 18, 1.8, 0, 0, 0]]));
        other(0xd0263a, kf([[0, 1.8, 26, Math.PI / 2, 0, 0], [4, 1.8, 5, Math.PI / 2, 1, 0], [7, 1.8, 5, Math.PI / 2, 1, 0], [10.5, 1.8, -26, Math.PI / 2, 0, 0]]));
      }
    } else if (kind === "rotatoria") {
      const R = 7.5; const ring = new THREE.Mesh(new THREE.RingGeometry(5, 10, 48), this.M(0x3b3f43)); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.04; this.world.add(ring);
      this.cyl(5, 5, 0.2, 0x5f9c52, 0, 0.1, 0, 32); this.road(40, 7, -26, 0); this.road(40, 7, 26, 0); this.road(40, 7, 0, -26, Math.PI / 2); this.road(40, 7, 0, 26, Math.PI / 2);
      this.sign("yield", -13, 4.8, 0);
      const pos = (a, r = R) => [r * Math.cos(a), -r * Math.sin(a)]; const tang = (a) => face(-Math.sin(a), -Math.cos(a));
      other(0xd0263a, (t) => { const a = 1.57 + 0.5 * t; const [x, z] = pos(a); return [x, z, tang(a), 0, 0]; });
      if (v === "due") other(0xe0a800, (t) => { const a = 4.2 + 0.5 * t; const [x, z] = pos(a, 9); return [x, z, tang(a), 0, 0]; });
      const a0 = Math.PI + 0.24;
      H((t) => {
        if (t < 3) { const k = sm(t / 3); return [-26 + 14.2 * k, 1.8, 0, k < 0.98 ? 1 : 1, 0]; }
        if (t < 5.3) return [-11.8, 1.8, 0, 1, 0];
        if (t < 6.2) { const k = (t - 5.3) / 0.9; return [-11.8 + 4.5 * k, 1.8, 0, 0, 0]; }
        if (t < 9.0) { const k = (t - 6.2) / 2.8; const a = a0 + k * (Math.PI * 2 - 0.15 - a0); const [x, z] = pos(a); const ry = tang(a) + (k > 0.85 ? -(k - 0.85) / 0.15 * 0.9 : 0); return [x, z, ry, 0, k > 0.8 ? -1 : 0]; }
        const k = Math.min(1, (t - 9) / 2); return [6.9 + k * 22, 1.8, 0, 0, 0];
      });
    } else if (kind === "ciclista") {
      this.road(120, 7); const cy = new THREE.Group(); [-0.55, 0.55].forEach((x) => { const w = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.03, 6, 16), this.M(0x111111)); w.position.set(x, 0.4, 0); cy.add(w); }); this.box(1.1, 0.05, 0.05, 0xd0263a, 0, 0.75, 0, cy); this.cyl(0.2, 0.2, 0.8, 0x228833, 0, 1.15, 0, 8, cy); const hd = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), this.M(0xf1c9a0)); hd.position.set(0, 1.7, 0); cy.add(hd); this.world.add(cy);
      this.updaters.push((t) => { cy.position.set(-6 + 3.6 * t, 0, 2.9); });
      this.sign("pericolo", -14, 4.6);
      H(kf([[0, -34, 1.8, 0, 0, 0], [3, -16, 1.8, 0, 1, 0], [5, -10.5, 1.8, 0, 0, -1], [6, -8, 0.0, 0, 0, -1], [8.5, 14, 0.0, 0, 0, 0], [9.6, 20, 1.8, 0, 0, 1], [11, 30, 1.8, 0, 0, 0]]));
    } else if (kind === "sorpasso") {
      this.road(140, 7); this.sign("divieto", -12, 4.6);
      const tr = this.car(0xdddddd, { len: 6 }); this.actor(tr, (t) => [-4 + 2.8 * t, 1.8, 0, 0, 0]);
      other(0xd0263a, lin([[0, 40, -1.8, Math.PI], [11, -50, -1.8, Math.PI]]));
      H((t) => [-26 + 2.8 * t - (t > 2 ? 0 : 0) - 4 * Math.min(1, t / 3) * 0, 1.8, 0, t < 6 ? (Math.sin(t * 2) > 0.5 ? 1 : 0) : 0, 0]);
    } else if (kind === "highway") {
      this.road(160, 11.5, 0, 1.8, 0, false); this.box(160, 0.5, 0.2, 0xaaaaaa, 0, 0.3, 7.7); this.box(160, 0.5, 0.2, 0xaaaaaa, 0, 0.3, -4.2);
      for (let i = -70; i < 70; i += 6) this.box(3, 0.02, 0.12, 0xffffff, i, 0.08, 0.0); this.box(160, 0.02, 0.12, 0xffffff, 0, 0.09, 4.0);
      if (v === "sorpasso") { const tr = this.car(0xdddddd, { len: 7 }); this.actor(tr, (t) => [-6 + 3 * t, 3.6, 0, 0, 0]); H(kf([[0, -40, 3.6, 0, 0, 0], [3, -14, 3.6, 0, 0, -1], [4.5, -8, -1.8, 0, 0, -1], [7.5, 22, -1.8, 0, 0, 0], [8.6, 30, -1.8, 0, 0, 1], [10, 42, 3.6, 0, 0, 1], [11, 52, 3.6, 0, 0, 0]])); this.focus.set(5, 0, 0); }
      if (v === "ingresso") { this.box(45, 0.06, 4, 0x3b3f43, -22, 0.03, 7.8); const m = other(0xd0263a, lin([[0, -50, 3.6, 0], [11, 60, 3.6, 0]])); H(kf([[0, -48, 7.8, 0, 0, 0], [4, -12, 7.8, 0, 0, -1], [6, 2, 7.8, 0, 0, -1], [8, 14, 3.6, 0, 0, 0], [11, 40, 3.6, 0, 0, 0]])); }
      if (v === "emergenza") { H(kf([[0, -40, 3.6, 0, 0, 0], [2, -22, 3.6, 0, 1, 1], [4, -6, 8.0, 0, 1, 1], [6, 2, 8.4, 0, 1, 0], [11, 2, 8.4, 0, 1, 0]])); this.updaters.push((t) => { hero.hazard = t > 4; }); const p = this.person(-1, 9.8, 0xffcc00); p.visible = false; const tri = this.tri(-12, 8.4); tri.visible = false; this.updaters.push((t) => { p.visible = t > 6; tri.visible = t > 8; p.position.x = t > 6 ? -1 - Math.min(11, (t - 6) * 4) : -1; }); other(0xd0263a, lin([[0, -60, 3.6, 0], [11, 70, 3.6, 0]])); }
    } else if (kind === "treno") {
      this.road(100, 7); this.box(5, 0.1, 100, 0x5a4a3a, 0, 0.05, 0); this.box(0.15, 0.2, 100, 0x888888, -0.7, 0.2, 0); this.box(0.15, 0.2, 100, 0x888888, 0.7, 0.2, 0);
      const g = new THREE.Group(); g.position.set(-3.5, 0, 3.4); this.world.add(g); this.cyl(0.1, 0.1, 2.5, 0x888888, 0, 1.25, 0, 8, g);
      const arm = new THREE.Group(); arm.position.set(0, 1.2, 0); g.add(arm); this.box(0.1, 0.12, 7, 0xffffff, 0, 0, -3.5, arm); this.box(0.11, 0.13, 1, 0xd0263a, 0, 0, -1.5, arm); this.box(0.11, 0.13, 1, 0xd0263a, 0, 0, -3.5, arm);
      const g2 = new THREE.Group(); g2.position.set(-3.5, 0, -3.4); g2.rotation.y = Math.PI; this.world.add(g2);
      const lampm = new THREE.MeshStandardMaterial({ color: 0x550000, emissive: 0 }); this.sign("pericolo", -14, 4.6);
      const lampSph = new THREE.Mesh(new THREE.SphereGeometry(0.2), lampm); lampSph.position.set(-3.5, 2.8, 3.4); this.world.add(lampSph);
      const tr = new THREE.Group(); this.world.add(tr); for (let i = 0; i < 4; i++) this.box(3, 3, 11, i ? 0x888a90 : 0xcc3333, 0, 1.8, i * 11.5, tr);
      this.updaters.push((t) => { const down = t > 1 && t < 8.8; arm.rotation.z = THREE.MathUtils.lerp(arm.rotation.z, down ? 0 : 1.3, 0.1); arm.rotation.x = 0; arm.rotation.z = arm.rotation.z; lampm.emissive.setHex(t > 0.5 && t < 9 && Math.floor(t * 3) % 2 ? 0xff2222 : 0); tr.position.set(0, 0, -70 + Math.max(0, t - 3) * 18); });
      H(kf([[0, -28, 1.8, 0, 0, 0], [3, -9, 1.8, 0, 1, 0], [8.8, -9, 1.8, 0, 1, 0], [11, 20, 1.8, 0, 0, 0]]));
    } else if (kind === "galleria") {
      this.road(140, 7); const tun = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 50, 24, 1, true, 0, Math.PI), new THREE.MeshStandardMaterial({ color: 0x8d8f93, side: THREE.DoubleSide })); tun.rotation.set(Math.PI / 2, 0, Math.PI / 2); tun.rotation.order = "ZXY"; tun.rotation.set(0, 0, Math.PI / 2); tun.position.set(25, 0, 0); this.world.add(tun);
      const t2 = new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 50, 24, 1, true, 0, Math.PI), new THREE.MeshStandardMaterial({ color: 0x8d8f93, side: THREE.DoubleSide })); this.world.remove(tun);
      t2.rotation.z = Math.PI / 2; t2.rotation.y = 0; t2.rotation.x = 0; t2.geometry.rotateY(-Math.PI / 2); t2.position.set(25, 0, 0); this.world.add(t2);
      for (let i = 4; i < 50; i += 8) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.15, 1.5), new THREE.MeshBasicMaterial({ color: 0xfff1b0 })); l.position.set(i, 5.6, 0); this.world.add(l); }
      this.sign("pericolo", -10, 4.6);
      H(kf([[0, -32, 1.8, 0, 0, 0], [11, 40, 1.8, 0, 0, 0]].map((r) => [...r, 0, "lin"]))); this.updaters.push((t) => { hero.head.forEach((m) => m.emissive.setHex(t > 2 ? 0xfff2b0 : 0)); });
      this.sph = { th: -0.6, ph: 1.0, rad: 34 }; this.focus.set(8, 0, 0);
    } else if (kind === "pioggia") {
      this.road(140, 7, 0, 0, 0, true, 0x2a3036); this.rain(); this.sign("pericolo", -14, 4.6);
      H((t) => { const x = -32 + 6.5 * t - 0.15 * t * t; const wob = t > 3.5 && t < 6.5 ? Math.sin((t - 3.5) * 5) * 0.35 * (1 - (t - 3.5) / 3) : 0; return [x, 1.8 + wob * 1.2, wob, 0, 0]; });
    } else if (kind === "neve") {
      this.road(140, 7, 0, 0, 0, true, 0x9aa3ab); this.snow(); this.sign("obbligo", -14, 4.6); this.sign("lim30", 10, 4.6);
      const h = this.car(0x2a6fdb, { chains: true }); this.world.remove(hero.g); this.actors = []; this.actor(h, lin([[0, -34, 1.8, 0], [11, 28, 1.8, 0]]), { hero: true });
    } else if (kind === "cantiere") {
      this.road(140, 7); this.sign("pericolo", -16, 4.6); this.sign("lim30", -8, 4.6);
      for (let i = 0; i < 9; i++) this.cone(-4 + i * 2, 0.2 - Math.min(i, 2) * -0.0 - 0.1);
      this.person(4, -2.8, 0xff9900); this.person(8, -3.2, 0xff9900); this.box(3, 1, 1.2, 0xe0a800, 14, 0.5, -3);
      H(kf([[0, -34, 1.8, 0, 0, 0], [3, -14, 1.8, 0, 1, 0], [4, -9, 1.8, 0, 0, 0], [9, 26, 1.8, 0, 0, 0], [11, 40, 1.8, 0, 0, 0]]));
    } else if (kind === "panne") {
      this.road(140, 7); this.box(140, 0.06, 2.4, 0x555a5e, 0, 0.03, 4.8);
      const b = this.car(0xdddddd); b.hazard = true; this.actor(b, () => [8, 5.0, 0, 0, 0]);
      const p = this.person(6, 6.6, 0xffcc00); const tri = this.tri(-6, 5); tri.visible = false;
      this.updaters.push((t) => { const k = Math.min(1, Math.max(0, (t - 2) / 5)); p.position.x = 6 - 12 * k; p.position.z = 6.6 - 1.2 * Math.sin(k * Math.PI); tri.visible = t > 7; p.position.x = t > 7.5 ? -6 + Math.min(12, (t - 7.5) * 3) : p.position.x; });
      H(kf([[0, -40, 1.8, 0, 0, 0], [5, -14, 1.8, 0, 1, 0], [7, -6, 1.8, 0, 0, 0], [11, 30, 1.8, 0, 0, 0]]));
      this.focus.set(0, 0, 3);
    } else if (kind === "incidente") {
      this.road(70, 7); this.road(70, 7, 0, 0, Math.PI / 2); this.box(7.2, 0.07, 7.2, 0x3b3f43, 0, 0.035, 0);
      const c1 = this.car(0xd0263a); this.actor(c1, () => [1.5, 0.5, 0.7, 0, 0]); c1.hazard = true;
      const c2 = this.car(0xe0a800); this.actor(c2, () => [-0.5, -1.8, 2.2, 0, 0]); c2.hazard = true;
      const amb = this.car(0xffffff, { len: 5 }); this.actor(amb, kf([[0, 30, -1.8, Math.PI, 0, 0], [5, 8, -1.8, Math.PI, 1, 0], [11, 7, -1.8, Math.PI, 1, 0]]));
      const bl = new THREE.MeshStandardMaterial({ color: 0x0044ff, emissive: 0 }); const bb = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.2, 0.8), bl); bb.position.y = 2; amb.g.add(bb); this.updaters.push((t) => bl.emissive.setHex(Math.floor(t * 4) % 2 ? 0x2266ff : 0));
      const p = this.person(3, 2.5, 0xffcc00); p.scale.y = 0.55; this.tri(-12, 1.8);
      H(kf([[0, -32, 1.8, 0, 0, 0], [4.5, -14, 1.8, 0, 1, 0], [11, -14, 1.8, 0, 1, 0]]));
    }
    this.t0 = performance.now(); this.last = 0;
  }
  restart() { this.t0 = performance.now(); this.last = 0; }
  resetCam() { this.sph = { th: -0.95, ph: 0.95, rad: this.kind === "galleria" ? 30 : 31 }; this.user = false; }
  bind() {
    const c = this.canvas; c.style.touchAction = "none"; let prev = null, pinch = 0; const pts = new Map();
    c.addEventListener("pointerdown", (e) => { c.setPointerCapture(e.pointerId); pts.set(e.pointerId, e); prev = e; this.user = true; });
    c.addEventListener("pointermove", (e) => {
      if (!pts.has(e.pointerId)) return; const p = pts.get(e.pointerId); pts.set(e.pointerId, e);
      if (pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (pinch) this.sph.rad = Math.min(90, Math.max(10, this.sph.rad * (pinch / d))); pinch = d; return; }
      this.sph.th -= (e.clientX - p.clientX) * 0.007; this.sph.ph = Math.min(1.45, Math.max(0.2, this.sph.ph - (e.clientY - p.clientY) * 0.007));
    });
    const up = (e) => { pts.delete(e.pointerId); pinch = 0; }; c.addEventListener("pointerup", up); c.addEventListener("pointercancel", up);
    c.addEventListener("wheel", (e) => { e.preventDefault(); this.sph.rad = Math.min(90, Math.max(10, this.sph.rad * (1 + e.deltaY * 0.001))); }, { passive: false });
  }
  resize() { const p = this.canvas.parentElement; const w = p.clientWidth || 320, h = p.clientHeight || 240; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  setLamp(arr, on) { arr.forEach((m) => m.emissive.setHex(on ? m.color.getHex() : 0)); }
  loop() {
    if (!this.running) return; this.raf = requestAnimationFrame(this.loop);
    const now = (performance.now() - this.t0) / 1000; const t = now % this.T, dt = Math.min(0.05, now - (this.last || now)); this.last = now;
    if (t < dt && this.lastT > t) this.last = 0; this.lastT = t;
    this.tick(now, t, dt);
  }
  // disegno deterministico di un fotogramma al tempo `now` (secondi) — per Remotion
  renderAt(now, w, h) {
    this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    this.tick(now, now % this.T, 1 / 30);
  }
  tick(now, t, dt) {
    this.actors.forEach((a) => {
      const [x, z, ry, brake, ind] = a.fn(t); a.g.position.set(x, 0, z); a.g.rotation.y = ry;
      this.setLamp(a.brake, brake > 0); const blink = Math.floor(now * 3) % 2 === 0;
      const hz = a.hazard && blink; this.setLamp(a.indR, (ind > 0 && blink) || hz); this.setLamp(a.indL, (ind < 0 && blink) || hz);
    });
    this.updaters.forEach((f) => f(t, dt));
    const s = this.sph; const sway = this.user ? 0 : 0.5 * Math.sin(now * 0.25); const th = s.th + sway; const f = this.focus || new THREE.Vector3();
    this.cam.position.set(f.x + s.rad * Math.sin(s.ph) * Math.cos(th), f.y + s.rad * Math.cos(s.ph), f.z + s.rad * Math.sin(s.ph) * Math.sin(th));
    this.cam.lookAt(f); this.r.render(this.scene, this.cam);
  }
  stop() { this.running = false; cancelAnimationFrame(this.raf); }
  dispose() { this.stop(); this._ro && this._ro.disconnect(); this.clear(); this.r.dispose(); this.r.forceContextLoss && this.r.forceContextLoss(); }
}
