// @ts-nocheck
import * as THREE from "three";

export const CAM_VIEWS = [
  { k: "esterno", it: "Esterno 3/4", bn: "বাইরে (৩/৪)", p: [4.1, 2.0, 4.1], t: [0, 0.7, 0] },
  { k: "fronte", it: "Fronte", bn: "সামনে", p: [5.6, 1.3, 0.01], t: [0, 0.8, 0] },
  { k: "lato", it: "Lato", bn: "পাশ", p: [0, 1.2, 5.6], t: [0, 0.8, 0] },
  { k: "retro", it: "Retro", bn: "পিছন", p: [-5.6, 1.4, 0.01], t: [0, 0.8, 0] },
  { k: "alto", it: "Dall'alto", bn: "উপর থেকে", p: [0.03, 7.6, 0.03], t: [0, 0.75, 0] },
  { k: "guida", it: "Posto di guida", bn: "চালকের চোখে", p: [-0.55, 1.30, -0.40], t: [4.5, 1.02, -0.40], cut: false, fov: 70 },
  { k: "passeggero", it: "Passeggero", bn: "পাশের আসন", p: [-0.55, 1.30, 0.40], t: [4.5, 1.02, 0.40], cut: false, fov: 70 },
  { k: "abitacolo", it: "Abitacolo (cutaway)", bn: "কেবিন (কাটা)", p: [2.9, 2.6, 3.6], t: [-0.4, 0.95, 0], cut: true, fov: 52 },
  { k: "motore", it: "Vano motore", bn: "ইঞ্জিন রুম", p: [4.2, 2.6, 2.2], t: [1.5, 0.8, 0], hood: true },
  { k: "sotto", it: "Sotto", bn: "নিচ থেকে", p: [0.5, -2.2, 3.6], t: [0, 0.3, 0], under: true },
];

export class CarScene {
  constructor(canvas, onPick) {
    this.canvas = canvas; this.onPick = onPick;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = (this.r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false }));
    r.outputEncoding = THREE.sRGBEncoding; r.toneMapping = THREE.NoToneMapping;
    r.setPixelRatio(dpr); r.shadowMap.enabled = (window.devicePixelRatio || 1) <= 2;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.scene = new THREE.Scene(); this.scene.background = new THREE.Color(0xe9f1ee);
    this.cam = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x8899aa, 0.85));
    const dl = new THREE.DirectionalLight(0xffffff, 0.9); dl.position.set(5, 8, 4);
    if (r.shadowMap.enabled) { dl.castShadow = true; dl.shadow.mapSize.set(1024, 1024); const c = dl.shadow.camera; c.left = -5; c.right = 5; c.top = 5; c.bottom = -5; }
    this.scene.add(dl);
    this.ground = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshStandardMaterial({ color: 0xcfd8d4, roughness: 1 }));
    this.ground.rotation.x = -Math.PI / 2; this.ground.receiveShadow = true; this.scene.add(this.ground);
    this.meshes = []; this.shell = []; this.pillars = []; this.engineParts = []; this.underParts = [];
    this.hood = null; this.sel = null; this.cut = false; this.hoodOpen = false; this.explode = false;
    this.build();
    this.sph = { th: 0.8, ph: 1.1, rad: 8, t: new THREE.Vector3(0, 0.7, 0) };
    this.tween = null; this.setView("esterno", true);
    this.bind(); this.running = true; this.resize();
    this._ro = new ResizeObserver(() => this.resize()); this._ro.observe(canvas.parentElement || canvas);
    this.loop = this.loop.bind(this); this.raf = requestAnimationFrame(this.loop);
  }
  M(color, o = {}) { return new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.15, ...o }); }
  add(geo, color, zone, o = {}) {
    const m = new THREE.Mesh(geo, o.mat || this.M(color, o.m || {}));
    m.userData.zone = zone; m.castShadow = true;
    if (o.pos) m.position.set(...o.pos); if (o.rot) m.rotation.set(...o.rot);
    (o.parent || this.car).add(m); this.meshes.push(m);
    if (o.shell) this.shell.push(m); if (o.pillar) this.pillars.push(m); if (o.roof) { this.roof = this.roof || []; this.roof.push(m); }
    return m;
  }
  extrude(pts, w, bevel = 0.04) {
    const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2 });
    g.translate(0, 0, -w / 2); return g;
  }
  build() {
    const car = (this.car = new THREE.Group()); this.scene.add(car);
    const PAINT = 0x2a6fdb, DARK = 0x222629, GLASS = 0x9ec9e8;
    // Corpo inferiore (profilo estruso)
    this.add(this.extrude([[-2.1, 0.32], [2.1, 0.32], [2.15, 0.55], [2.05, 0.8], [0.8, 0.84], [-1.5, 0.9], [-2.1, 0.82], [-2.15, 0.55]], 1.7), PAINT, "body", { shell: true, m: { metalness: 0.4, roughness: 0.35 } });
    // Cofano (cerniera a x=0.8)
    this.hood = new THREE.Group(); this.hood.position.set(0.8, 0.86, 0); car.add(this.hood);
    this.add(this.extrude([[0, 0], [1.28, -0.03], [1.28, 0.05], [0, 0.14]], 1.55, 0.02), PAINT, "hood", { parent: this.hood, shell: true, m: { metalness: 0.4, roughness: 0.35 } });
    // Tetto (profilo)
    this.add(this.extrude([[-1.25, 1.5], [0.15, 1.5], [0.2, 1.56], [-1.2, 1.56]], 1.5, 0.02), PAINT, "roof", { shell: true, roof: true });
    this.add(new THREE.CylinderGeometry(0.02, 0.02, 0.35), DARK, "roof", { pos: [-1.1, 1.75, 0.3], rot: [0, 0, 0.3], roof: true });
    // Montanti A, B, C (separati)
    const pil = (x1, y1, x2, y2, z, name) => {
      const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
      const g = new THREE.BoxGeometry(len, 0.07, 0.07); const m = this.add(g, PAINT, "pillar", { pos: [(x1 + x2) / 2, (y1 + y2) / 2, z], rot: [0, 0, Math.atan2(dy, dx)], shell: true, pillar: true }); return m;
    };
    [-0.83, 0.83].forEach((z) => { pil(0.78, 0.88, 0.18, 1.52, z); pil(-0.45, 0.9, -0.45, 1.5, z); pil(-1.5, 0.9, -1.25, 1.52, z); });
    // Vetri (MeshPhongMaterial trasparente)
    const glassMat = () => new THREE.MeshPhongMaterial({ color: GLASS, transparent: true, opacity: 0.14, depthWrite: false, shininess: 90 });
    const gl = (w, h, z, x, y, rot, zone) => { const m = this.add(new THREE.BoxGeometry(w, h, 0.02), 0, zone, { pos: [x, y, z], rot, mat: glassMat() }); m.castShadow = false; return m; };
    gl(0.7, 0.58, 0.85, 0.05, 1.2, [0, 0, 0], "sideGlass"); gl(0.7, 0.58, -0.85, 0.05, 1.2, [0, 0, 0], "sideGlass");
    gl(0.95, 0.58, 0.85, -0.97, 1.2, [0, 0, 0], "sideGlass"); gl(0.95, 0.58, -0.85, -0.97, 1.2, [0, 0, 0], "sideGlass");
    const ws = this.add(new THREE.BoxGeometry(0.02, 0.8, 1.55), 0, "windshield", { pos: [0.5, 1.2, 0], rot: [0, 0, -0.62], mat: glassMat() });
    const rg = this.add(new THREE.BoxGeometry(0.02, 0.7, 1.5), 0, "rearGlass", { pos: [-1.4, 1.2, 0], rot: [0, 0, 0.4], mat: glassMat() });
    // Bagagliaio, paraurti, fari
    this.add(new THREE.BoxGeometry(0.5, 0.06, 1.5), PAINT, "trunk", { pos: [-1.85, 0.93, 0], shell: true });
    this.add(new THREE.BoxGeometry(0.16, 0.26, 1.78), DARK, "bumperF", { pos: [2.17, 0.42, 0], shell: true });
    this.add(new THREE.BoxGeometry(0.16, 0.26, 1.78), DARK, "bumperR", { pos: [-2.17, 0.42, 0], shell: true });
    this.add(new THREE.BoxGeometry(0.04, 0.2, 0.7), 0x111111, "grille", { pos: [2.19, 0.62, 0] });
    [-0.62, 0.62].forEach((z) => {
      this.add(new THREE.BoxGeometry(0.06, 0.14, 0.32), 0xfff6c8, "headlight", { pos: [2.17, 0.72, z], m: { emissive: 0x554400 } });
      this.add(new THREE.BoxGeometry(0.06, 0.14, 0.32), 0xd0263a, "taillight", { pos: [-2.17, 0.72, z], m: { emissive: 0x330000 } });
      this.add(new THREE.BoxGeometry(0.2, 0.12, 0.1), PAINT, "mirror", { pos: [0.55, 1.0, z * 1.5], shell: false });
    });
    this.add(new THREE.BoxGeometry(0.03, 0.14, 0.4), 0xffffff, "plate", { pos: [-2.2, 0.55, 0] });
    this.add(new THREE.CylinderGeometry(0.03, 0.03, 0.55), DARK, "wiper", { pos: [0.7, 0.98, 0.35], rot: [Math.PI / 2, 0, 0.1] });
    this.add(new THREE.CylinderGeometry(0.07, 0.07, 0.03), 0x888888, "fuelcap", { pos: [-1.45, 0.72, 0.87], rot: [Math.PI / 2, 0, 0] });
    // Portiere (pannelli sottili) e maniglie
    [[0.15, 0.85], [-0.95, 0.85], [0.15, -0.85], [-0.95, -0.85]].forEach(([x, z]) => {
      this.add(new THREE.BoxGeometry(0.95, 0.5, 0.03), PAINT, "door", { pos: [x, 0.62, z * 1.02], shell: true, m: { metalness: 0.4, roughness: 0.35 } });
      this.add(new THREE.BoxGeometry(0.16, 0.03, 0.04), 0xcccccc, "handle", { pos: [x - 0.25, 0.8, z * 1.07] });
    });
    // Ruote
    this.wheels = [];
    [[1.35, 0.9], [1.35, -0.9], [-1.35, 0.9], [-1.35, -0.9]].forEach(([x, z]) => {
      const g = new THREE.Group(); g.position.set(x, 0.34, z); car.add(g);
      this.add(new THREE.CylinderGeometry(0.34, 0.34, 0.26, 24), 0x151515, "wheel", { parent: g, rot: [Math.PI / 2, 0, 0], m: { roughness: 0.9 } });
      this.add(new THREE.CylinderGeometry(0.2, 0.2, 0.28, 16), 0xb9c0c4, "wheel", { parent: g, rot: [Math.PI / 2, 0, 0], m: { metalness: 0.8 } });
      const d = this.add(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 20), 0x777777, "brake", { parent: g, rot: [Math.PI / 2, 0, 0], pos: [0, 0, z > 0 ? -0.06 : 0.06] });
      this.underParts.push(d); this.wheels.push(g);
    });
    // Abitacolo
    this.add(new THREE.BoxGeometry(0.5, 0.28, 1.4), 0x33383b, "dash", { pos: [0.55, 0.98, 0] });
    const sw = this.add(new THREE.TorusGeometry(0.17, 0.025, 8, 20), 0x111111, "steer", { pos: [0.3, 1.08, -0.42], rot: [0, Math.PI / 2 - 0.4, 0] });
    this.add(new THREE.CylinderGeometry(0.02, 0.02, 0.3), 0x222222, "steer", { pos: [0.4, 1.0, -0.42], rot: [0, 0, 1.0] });
    [-0.42, 0.42].forEach((z) => {
      this.add(new THREE.BoxGeometry(0.5, 0.12, 0.5), 0x555a5e, "seat", { pos: [-0.35, 0.72, z] });
      this.add(new THREE.BoxGeometry(0.12, 0.6, 0.5), 0x555a5e, "seat", { pos: [-0.62, 1.0, z], rot: [0, 0, -0.15] });
      this.add(new THREE.BoxGeometry(0.1, 0.16, 0.26), 0x444a4e, "seat", { pos: [-0.70, 1.34, z], rot: [0, 0, -0.15] });
      this.add(new THREE.BoxGeometry(0.02, 0.75, 0.07), 0xdd7700, "belt", { pos: [-0.57, 1.05, z + 0.12], rot: [0, 0, 0.55 - 0.15] });
    });
    this.add(new THREE.BoxGeometry(0.6, 0.55, 1.4), 0x555a5e, "seatR", { pos: [-1.2, 0.85, 0] });
    [0, 0.1, 0.2].forEach((dz) => this.add(new THREE.BoxGeometry(0.1, 0.02, 0.07), 0x111111, "pedals", { pos: [0.62, 0.7, -0.5 + dz] }));
    this.add(new THREE.CylinderGeometry(0.015, 0.015, 0.25), 0x111111, "gear", { pos: [0.2, 0.85, 0], rot: [0, 0, 0] });
    this.add(new THREE.BoxGeometry(0.2, 0.04, 0.04), 0x111111, "handbrake", { pos: [0.1, 0.82, -0.12] });
    this.add(new THREE.BoxGeometry(0.03, 0.08, 0.28), 0x111111, "mirrorIn", { pos: [0.32, 1.44, 0] });
    // Vano motore
    const eng = (g, c, z, p) => { const m = this.add(g, c, z, { pos: p }); this.engineParts.push(m); return m; };
    eng(new THREE.BoxGeometry(0.7, 0.4, 0.8), 0x5a5f63, "engine", [1.35, 0.58, 0]);
    eng(new THREE.BoxGeometry(0.2, 0.2, 0.3), 0x222222, "battery", [1.0, 0.72, 0.5]);
    eng(new THREE.BoxGeometry(0.06, 0.4, 1.0), 0xcc7722, "radiator", [1.92, 0.58, 0]);
    eng(new THREE.BoxGeometry(0.3, 0.14, 0.25), 0x222222, "filter", [1.05, 0.78, -0.45]);
    eng(new THREE.CylinderGeometry(0.06, 0.06, 0.15), 0x3366cc, "tanks", [1.7, 0.78, 0.55]);
    eng(new THREE.CylinderGeometry(0.06, 0.06, 0.15), 0x33aa55, "tanks", [1.7, 0.78, -0.55]);
    // Sotto
    const und = (g, c, z, p, rot) => { const m = this.add(g, c, z, { pos: p, rot }); this.underParts.push(m); return m; };
    und(new THREE.CylinderGeometry(0.07, 0.07, 3.0, 12), 0x666b70, "exhaust", [-0.3, 0.26, 0.35], [0, 0, Math.PI / 2]);
    und(new THREE.CylinderGeometry(0.12, 0.12, 0.5, 12), 0x888d92, "exhaust", [-1.7, 0.24, 0.35], [0, 0, Math.PI / 2]);
    und(new THREE.BoxGeometry(0.9, 0.18, 1.0), 0x2d3033, "fueltank", [-1.0, 0.28, 0]);
    und(new THREE.CylinderGeometry(0.03, 0.03, 1.8, 8), 0x444444, "axle", [1.35, 0.34, 0], [Math.PI / 2, 0, 0]);
    und(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 8), 0x2255aa, "susp", [1.35, 0.5, 0.7]);
    und(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 8), 0x2255aa, "susp", [1.35, 0.5, -0.7]);
    und(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 8), 0x2255aa, "susp", [-1.35, 0.5, 0.7]);
    und(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 8), 0x2255aa, "susp", [-1.35, 0.5, -0.7]);
    this.meshes.forEach((m) => { m.userData.base = m.position.clone(); m.userData.mat0 = m.material.opacity; m.userData.tr0 = m.material.transparent; });
  }
  zoneMeshes(z) { return this.meshes.filter((m) => m.userData.zone === z); }
  select(zone) {
    this.sel = zone;
    this.meshes.forEach((m) => { if (m.material.emissive) { const on = m.userData.zone === zone; m.material.emissive.setHex(on ? 0xf2b400 : m.userData.zone === "headlight" ? 0x554400 : m.userData.zone === "taillight" ? 0x330000 : 0x000000); m.material.emissiveIntensity = on ? 0.9 : 1; } });
  }
  applyCut() {
    const a = this.cut ? 0.16 : 1;
    this.shell.forEach((m) => { const isP = this.pillars.includes(m); m.material.transparent = this.cut || m.userData.tr0; m.material.opacity = this.cut ? (isP ? 0.12 : a) : m.userData.mat0; m.material.depthWrite = !this.cut; }); this.applyRoof();
  }
  setCut(v) { this.cut = v; this.applyCut(); }
  applyRoof() {
    const hide = this.cut || this.roofHidden;
    (this.roof || []).forEach((m) => { m.visible = !hide; });
  }
  setHood(v) { this.hoodOpen = v; this.hoodTarget = v ? 1.05 : 0; }
  setExplode(v) { this.explode = v; }
  setView(k, instant) {
    const v = CAM_VIEWS.find((x) => x.k === k); if (!v) return;
    this.viewKey = k;
    if (v.cut !== undefined) this.setCut(!!v.cut); else if (["esterno", "fronte", "lato", "retro", "alto"].includes(k)) this.setCut(false);
    this.setHood(!!v.hood); this.ground.visible = !v.under;
    this.cam.fov = v.fov || 42; this.cam.updateProjectionMatrix();
    const p = new THREE.Vector3(...v.p), t = new THREE.Vector3(...v.t), d = p.clone().sub(t);
    const rad = d.length(); const target = { th: Math.atan2(d.z, d.x), ph: Math.acos(d.y / rad), rad, t };
    if (instant) { Object.assign(this.sph, target); this.sph.t = t; this.fp = null; this.fpView = v.p.slice(0, 3); }
    else this.tween = { from: { th: this.sph.th, ph: this.sph.ph, rad: this.sph.rad, t: this.sph.t.clone() }, to: target, k: 0 };
    this.eye = (k === "guida" || k === "passeggero") ? v : null;
  }
  bind() {
    const c = this.canvas; let down = null, moved = 0, pts = new Map(), pinch = 0;
    c.style.touchAction = "none";
    c.addEventListener("pointerdown", (e) => { c.setPointerCapture(e.pointerId); pts.set(e.pointerId, e); down = { x: e.clientX, y: e.clientY }; moved = 0; this.tween = null; this.eye = null; });
    c.addEventListener("pointermove", (e) => {
      if (!pts.has(e.pointerId)) return; const prev = pts.get(e.pointerId); pts.set(e.pointerId, e);
      if (pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (pinch) this.sph.rad = Math.min(14, Math.max(2.5, this.sph.rad * (pinch / d))); pinch = d; return; }
      const dx = e.clientX - prev.clientX, dy = e.clientY - prev.clientY; moved += Math.abs(dx) + Math.abs(dy);
      this.sph.th -= dx * 0.008; this.sph.ph = Math.min(3.0, Math.max(0.08, this.sph.ph - dy * 0.008));
    });
    const up = (e) => { pts.delete(e.pointerId); pinch = 0; if (down && moved < 6 && pts.size === 0) this.pick(e); down = null; };
    c.addEventListener("pointerup", up); c.addEventListener("pointercancel", (e) => { pts.delete(e.pointerId); pinch = 0; });
    c.addEventListener("wheel", (e) => { e.preventDefault(); this.sph.rad = Math.min(14, Math.max(2.5, this.sph.rad * (1 + e.deltaY * 0.001))); }, { passive: false });
  }
  pick(e) {
    const rc = this.canvas.getBoundingClientRect(); const ndc = new THREE.Vector2(((e.clientX - rc.left) / rc.width) * 2 - 1, -((e.clientY - rc.top) / rc.height) * 2 + 1);
    const ray = new THREE.Raycaster(); ray.setFromCamera(ndc, this.cam);
    const hit = ray.intersectObjects(this.meshes.filter((m) => !(m.material.transparent && m.material.opacity < 0.3 && m.userData.zone.endsWith("Glass"))), false)[0];
    if (hit) { const z = hit.object.userData.zone; this.select(z); this.onPick && this.onPick(z); }
    else { this.select(null); this.onPick && this.onPick(null); }
  }
  resize() {
    const p = this.canvas.parentElement; const w = p.clientWidth || 320, h = p.clientHeight || 300;
    this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
  }
  loop() {
    if (!this.running) return; this.raf = requestAnimationFrame(this.loop);
    if (this.tween) {
      const tw = this.tween; tw.k = Math.min(1, tw.k + 0.035); const e = tw.k * tw.k * (3 - 2 * tw.k);
      let dth = tw.to.th - tw.from.th; while (dth > Math.PI) dth -= 2 * Math.PI; while (dth < -Math.PI) dth += 2 * Math.PI;
      this.sph.th = tw.from.th + dth * e; this.sph.ph = tw.from.ph + (tw.to.ph - tw.from.ph) * e; this.sph.rad = tw.from.rad + (tw.to.rad - tw.from.rad) * e;
      this.sph.t.lerpVectors(tw.from.t, tw.to.t, e); if (tw.k >= 1) this.tween = null;
    }
    // hood
    const ht = this.hoodTarget || 0; this.hood.rotation.z += (ht - this.hood.rotation.z) * 0.12;
    // explode
    const ex = this.explode ? 1 : 0;
    this.engineParts.forEach((m) => { m.position.y += (m.userData.base.y + ex * 0.95 - m.position.y) * 0.12; });
    this.underParts.forEach((m) => { const own = m.userData.zone === "brake"; m.position.y += (m.userData.base.y - ex * 0.55 - m.position.y) * 0.12; });
    const s = this.sph; const sp = Math.sin(s.ph);
    this.cam.position.set(s.t.x + s.rad * sp * Math.cos(s.th), s.t.y + s.rad * Math.cos(s.ph), s.t.z + s.rad * sp * Math.sin(s.th));
    this.cam.lookAt(s.t); this.r.render(this.scene, this.cam);
  }
  dispose() {
    this.running = false; cancelAnimationFrame(this.raf); this._ro && this._ro.disconnect();
    this.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose()); });
    this.r.dispose(); this.r.forceContextLoss && this.r.forceContextLoss();
  }
}
