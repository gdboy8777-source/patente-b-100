// @ts-nocheck
// Auto 3D realistica — 100% procedurale: nessuna texture esterna, nessun modello scaricato.
// Carrozzeria: profilo estruso + superfici lisce (loft), materiali PBR con clearcoat finto,
// ambiente riflettente costruito a mano (studio HDRI), ruote con pneumatico + cerchio a razze.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// Gestione del colore: i colori esadecimali sono sRGB, vanno convertiti in lineare.
if (THREE.ColorManagement) {
  if ("legacyMode" in THREE.ColorManagement) THREE.ColorManagement.legacyMode = false;
  else THREE.ColorManagement.enabled = true;
}

export const CAM_VIEWS = [
  { k: "esterno", it: "Esterno 3/4", bn: "বাইরে (৩/৪)", p: [4.0, 1.55, 4.0], t: [0, 0.66, 0], fov: 33 },
  { k: "fronte", it: "Fronte", bn: "সামনে", p: [6.2, 1.15, 0.02], t: [0, 0.62, 0], fov: 30 },
  { k: "lato", it: "Lato", bn: "পাশ", p: [0.02, 1.1, 6.4], t: [0, 0.62, 0], fov: 30 },
  { k: "retro", it: "Retro", bn: "পিছন", p: [-6.0, 1.3, 0.02], t: [0, 0.62, 0], fov: 30 },
  { k: "alto", it: "Dall'alto", bn: "উপর থেকে", p: [0.02, 7.4, 0.02], t: [0, 0.55, 0], fov: 34 },
  { k: "guida", it: "Posto di guida", bn: "চালকের চোখে", p: [-0.62, 1.24, -0.40], t: [4.6, 1.02, -0.40], fov: 72 },
  { k: "passeggero", it: "Passeggero", bn: "পাশের আসন", p: [-0.62, 1.24, 0.40], t: [4.6, 1.02, 0.40], fov: 72 },
  { k: "abitacolo", it: "Abitacolo", bn: "কেবিন (ভেতরে)", p: [2.35, 2.75, 2.5], t: [-0.35, 0.85, 0], cut: true, fov: 46 },
  { k: "motore", it: "Vano motore", bn: "ইঞ্জিন রুম", p: [4.0, 2.2, 2.0], t: [1.45, 0.72, 0], hood: true, fov: 44 },
  { k: "sotto", it: "Sotto", bn: "নিচ থেকে", p: [0.6, -1.9, 3.4], t: [0, 0.3, 0], under: true, fov: 44 },
];

// ---------------------------------------------------------------- ambiente
function studioEnv(r) {
  // Studio procedurale: stanza chiara + 3 pannelli luminosi = riflessi lunghi sulla carrozzeria.
  const env = new THREE.Scene();
  const room = new THREE.Mesh(
    new THREE.BoxGeometry(24, 14, 24),
    new THREE.MeshBasicMaterial({ color: 0x9fb0ad, side: THREE.BackSide })
  );
  env.add(room);
  const panel = (w, h, pos, rot, inten) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(inten, inten, inten * 0.98) })
    );
    m.position.set(...pos); m.rotation.set(...rot); env.add(m); return m;
  };
  panel(16, 16, [0, 6.9, 0], [Math.PI / 2, 0, 0], 4.5);        // soffitto
  panel(9, 6, [0, 3.2, 11.8], [0, Math.PI, 0], 6.5);           // parete davanti
  panel(9, 6, [0, 3.2, -11.8], [0, 0, 0], 5.5);                // parete dietro
  panel(7, 5, [11.8, 3.2, 0], [0, -Math.PI / 2, 0], 5.0);
  panel(7, 5, [-11.8, 3.2, 0], [0, Math.PI / 2, 0], 4.4);
  // strip luminosi (riflessi a linee, quelli che fanno "vernice da salone")
  const strip = (len, x, y, z, rot) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(len, 0.35, 0.5), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    m.material.color.setScalar(12); m.position.set(x, y, z); m.rotation.set(...rot); env.add(m);
  };
  strip(14, 0, 6.4, -6, [0, 0, 0]);
  strip(14, 0, 6.4, 6, [0, 0, 0]);
  strip(12, -6, 6.2, 0, [0, Math.PI / 2, 0]);
  strip(12, 6, 6.2, 0, [0, Math.PI / 2, 0]);
  strip(9, 0, 2.6, 11, [0, 0, 0]);
  strip(9, 0, 2.6, -11, [0, 0, 0]);
  const pm = new THREE.PMREMGenerator(r);
  const tex = pm.fromScene(env, 0.02).texture;
  pm.dispose();
  return tex;
}

// ------------------------------------------------------------ carrozzeria
// Sezione trasversale dell'auto (z = larghezza, y = altezza): bordo arrotondato.
function section(zB, zT, yBot, yTop, round, n = 5) {
  // lato destro dal basso verso l'alto: larghezza che si restringe (tumblehome)
  // con arrotondamento circolare su entrambi gli spigoli.
  const pts = [];
  const H = yTop - yBot;
  const r = Math.min(round, H * 0.45, Math.min(zB, zT) * 0.9);
  const width = (t) => {
    const sm = t * t * (3 - 2 * t);
    let w = zB + (zT - zB) * sm;
    const y = yBot + H * t;
    if (y < yBot + r) { const d = yBot + r - y; w -= r - Math.sqrt(Math.max(0, r * r - d * d)); }
    if (y > yTop - r) { const d = y - (yTop - r); w -= r - Math.sqrt(Math.max(0, r * r - d * d)); }
    return Math.max(0.02, w);
  };
  for (let i = 0; i <= n * 2; i++) {
    const t = i / (n * 2);
    pts.push(new THREE.Vector2(width(t), yBot + H * t));
  }
  const right = pts.slice();
  const out = [new THREE.Vector2(0, yBot), ...right];
  for (let i = right.length - 1; i >= 0; i--) out.push(new THREE.Vector2(-right[i].x, right[i].y));
  out.push(new THREE.Vector2(0, yBot));
  return out;
}

export class CarScene {
  constructor(canvas, onPick) {
    this.canvas = canvas; this.onPick = onPick;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const r = (this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" }));
    // three 0.150 usa outputEncoding; versioni nuove usano outputColorSpace.
    if (THREE.sRGBEncoding !== undefined) r.outputEncoding = THREE.sRGBEncoding;
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.0;
    r.setPixelRatio(dpr);
    r.shadowMap.enabled = (window.devicePixelRatio || 1) <= 2;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xc9d6d3);
    this.scene.fog = new THREE.Fog(0xc9d6d3, 18, 38);
    this.cam = new THREE.PerspectiveCamera(34, 1, 0.08, 80);
    this.envMap = studioEnv(r);
    this.scene.environment = this.envMap;

    // luci: cielo + 2 direzionali (una dolce di riempimento) + rim
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x5b6d69, 0.4));
    const key = new THREE.DirectionalLight(0xfff6e8, 2.0);
    key.position.set(5.5, 8, 4.5);
    if (r.shadowMap.enabled) {
      key.castShadow = true; key.shadow.mapSize.set(1024, 1024);
      const c = key.shadow.camera; c.left = -5.5; c.right = 5.5; c.top = 5.5; c.bottom = -5.5; c.near = 0.5; c.far = 24;
      key.shadow.bias = -0.0006; key.shadow.radius = 2.2;
    }
    this.scene.add(key);
    const fill = new THREE.DirectionalLight(0xdfefff, 0.7); fill.position.set(-6, 4, -5); this.scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffffff, 0.9); rim.position.set(-2, 2.4, 6); this.scene.add(rim);

    // pavimento: pietra chiara con leggera riflessione (gradiente + alone sotto l'auto)
    const floorMat = new THREE.MeshStandardMaterial({ color: 0xa8b5b1, roughness: 0.55, metalness: 0.08, envMapIntensity: 0.7 });
    this.ground = new THREE.Mesh(new THREE.PlaneGeometry(44, 44), floorMat);
    this.ground.rotation.x = -Math.PI / 2; this.ground.receiveShadow = true; this.scene.add(this.ground);
    // griglia di riferimento
    const grid = new THREE.GridHelper(24, 24, 0x8fa19b, 0x9fb0aa);
    grid.material.opacity = 0.32; grid.material.transparent = true; grid.position.y = 0.002;
    this.scene.add(grid); this.grid = grid;

    this.meshes = []; this.shell = []; this.pillars = []; this.engineParts = []; this.underParts = [];
    this.hood = null; this.sel = null; this.cut = false; this.hoodOpen = false; this.explode = false;
    this.build();
    this.sph = { th: 0.8, ph: 1.1, rad: 8, t: new THREE.Vector3(0, 0.62, 0) };
    this.tween = null; this.setView("esterno", true);
    this.bind(); this.running = true; this.resize();
    this._ro = new ResizeObserver(() => this.resize()); this._ro.observe(canvas.parentElement || canvas);
    this.loop = this.loop.bind(this); this.lastT = 0; this.raf = requestAnimationFrame(this.loop);
  }

  // ------------------------------------------------------------- materiali
  mat(kind) {
    const base = { envMapIntensity: 1.0 };
    switch (kind) {
      case "paint": return new THREE.MeshPhysicalMaterial({ color: 0x0c2f6e, side: THREE.DoubleSide, metalness: 0.28, roughness: 0.34, clearcoat: 0.7, clearcoatRoughness: 0.12, envMapIntensity: 0.55, ...base });
      case "glass": return new THREE.MeshPhysicalMaterial({ side: THREE.DoubleSide, color: 0x1c3440, metalness: 0.3, roughness: 0.04, transparent: true, opacity: 0.55, envMapIntensity: 2.2, clearcoat: 1 });
      case "chrome": return new THREE.MeshStandardMaterial({ color: 0xeef2f4, metalness: 1, roughness: 0.09, envMapIntensity: 1.5 });
      case "dark": return new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, color: 0x14171a, metalness: 0.35, roughness: 0.55 });
      case "rubber": return new THREE.MeshStandardMaterial({ color: 0x0d0f10, metalness: 0.0, roughness: 0.92 });
      case "rim": return new THREE.MeshStandardMaterial({ color: 0xc9d0d4, metalness: 1, roughness: 0.22, envMapIntensity: 1.4 });
      case "brake": return new THREE.MeshStandardMaterial({ color: 0xd94a3a, metalness: 0.3, roughness: 0.45 });
      case "head": return new THREE.MeshPhysicalMaterial({ color: 0xf7fbff, metalness: 0.1, roughness: 0.05, emissive: 0x9fd0ff, emissiveIntensity: 0.5, transparent: true, opacity: 0.92, envMapIntensity: 1.6 });
      case "tail": return new THREE.MeshStandardMaterial({ color: 0x7a0d15, emissive: 0xd21f2c, emissiveIntensity: 0.55, metalness: 0.4, roughness: 0.28 });
      case "indicator": return new THREE.MeshStandardMaterial({ color: 0x8a5a00, emissive: 0xffa000, emissiveIntensity: 0.3, metalness: 0.2, roughness: 0.3 });
      case "leather": return new THREE.MeshStandardMaterial({ color: 0x2b2f33, metalness: 0.05, roughness: 0.72 });
      case "leather2": return new THREE.MeshStandardMaterial({ color: 0x4a4f55, metalness: 0.05, roughness: 0.78 });
      case "plastic": return new THREE.MeshStandardMaterial({ color: 0x23272b, metalness: 0.1, roughness: 0.68 });
      case "engine": return new THREE.MeshStandardMaterial({ color: 0x51565b, metalness: 0.85, roughness: 0.42, envMapIntensity: 1.1 });
      case "steel": return new THREE.MeshStandardMaterial({ color: 0x8b9095, metalness: 0.95, roughness: 0.35 });
      case "belt": return new THREE.MeshStandardMaterial({ color: 0xc98a1b, roughness: 0.8 });
      case "plate": return new THREE.MeshStandardMaterial({ color: 0xf2f4f0, roughness: 0.42, metalness: 0.1 });
      default: return new THREE.MeshStandardMaterial({ color: 0x888888, roughness: 0.5 });
    }
  }
  add(geo, kind, zone, o = {}) {
    const m = new THREE.Mesh(geo, o.mat || this.mat(kind));
    m.userData.zone = zone; m.castShadow = o.shadow !== false; m.receiveShadow = true;
    if (o.pos) m.position.set(...o.pos);
    if (o.rot) m.rotation.set(...o.rot);
    if (o.scale) m.scale.set(...o.scale);
    (o.parent || this.car).add(m); this.meshes.push(m);
    if (o.shell) this.shell.push(m);
    if (o.pillar) this.pillars.push(m);
    if (o.roof) (this.roof = this.roof || []).push(m);
    return m;
  }

  // corpo come "loft": sezioni lungo x, superfici lisce (niente spigoli a scatola)
  loft(stations, zone, o = {}) {
    const pos = [], idx = [];
    const rings = stations.map((st) => section(st.zB, st.zT, st.yBot, st.yTop, st.round, o.n || 5));
    const m = rings[0].length;
    rings.forEach((ring, si) => ring.forEach((p, pi) => pos.push(stations[si].x, p.y, p.x)));
    for (let si = 0; si < rings.length - 1; si++) {
      for (let pi = 0; pi < m; pi++) {
        const a = si * m + pi, b = si * m + ((pi + 1) % m), c = (si + 1) * m + pi, d = (si + 1) * m + ((pi + 1) % m);
        idx.push(a, b, c, b, d, c);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx); g.computeVertexNormals();
    return this.add(g, o.kind || "paint", zone, o);
  }

  // campiona le sezioni con una spline: carrozzeria liscia, senza spigoli
  stationsFrom(keys, steps = 3, tumble = 0) {
    // keys: [x, mezzaLarghezza, fondo, tetto, raggio, (larghezzaAlTetto)]
    const v = keys.map(([x, zH, yB, yT]) => new THREE.Vector3(x, yT, zH));
    const curve = new THREE.CatmullRomCurve3(v, false, "catmullrom", 0.35);
    const N = (keys.length - 1) * steps;
    const out = [];
    for (let i = 0; i <= N; i++) {
      const p = curve.getPoint(i / N);
      let k = 0;
      while (k < keys.length - 2 && keys[k + 1][0] > p.x) k++;
      const a = keys[k], b = keys[k + 1];
      const t = Math.min(1, Math.max(0, (a[0] - p.x) / (a[0] - b[0] || 1)));
      const lerp = (i0) => (a[i0] ?? 0) + ((b[i0] ?? 0) - (a[i0] ?? 0)) * t;
      const zB = Math.max(0.25, p.z);
      const zT = b[5] !== undefined || a[5] !== undefined ? lerp(5) : zB * (1 - tumble);
      out.push({ x: p.x, zB, zT: Math.max(0.2, zT), yBot: lerp(2), yTop: Math.max(p.y, lerp(2) + 0.15), round: lerp(4) });
    }
    return out;
  }

  build() {
    const car = (this.car = new THREE.Group()); this.scene.add(car);
    const P = "paint";

    // ---- SILHOUETTE: x, mezza larghezza, fondo, tetto, raggio (dal paraurti ant. al post.)
    const KEYS = [
      // x, mezzaLarghezzaMax, yFondo, yTetto(beltline), raggio, mezzaLarghezzaAlTetto
      [2.15, 0.64, 0.38, 0.76, 0.13, 0.58],
      [2.06, 0.79, 0.31, 0.86, 0.16, 0.72],
      [1.90, 0.845, 0.27, 0.94, 0.19, 0.79],
      [1.58, 0.865, 0.25, 0.975, 0.21, 0.81],
      [1.05, 0.875, 0.24, 0.995, 0.22, 0.815],
      [0.62, 0.875, 0.24, 1.005, 0.2, 0.80],
      [0.20, 0.865, 0.24, 1.01, 0.2, 0.80],
      [-0.35, 0.865, 0.24, 1.01, 0.2, 0.80],
      [-0.95, 0.87, 0.24, 1.005, 0.2, 0.80],
      [-1.34, 0.875, 0.24, 0.99, 0.21, 0.81],
      [-1.62, 0.865, 0.25, 0.975, 0.21, 0.81],
      [-1.92, 0.845, 0.27, 0.945, 0.19, 0.79],
      [-2.06, 0.79, 0.31, 0.87, 0.16, 0.72],
      [-2.17, 0.63, 0.38, 0.79, 0.13, 0.57],
    ];
    this.loft(this.stationsFrom(KEYS, 4), "body", { shell: true, n: 8 });

    // ---- vetri: pannelli allineati alla superficie (calcolati, non a occhio)
    const panel = (x1, y1, x2, y2, w, zone, extra = 0) => {
      const len = Math.hypot(x2 - x1, y2 - y1) + extra;
      const th = Math.atan2(y2 - y1, x2 - x1);
      return this.add(new RoundedBoxGeometry(len, 0.02, w, 2, 0.008), "glass", zone, {
        pos: [(x1 + x2) / 2, (y1 + y2) / 2, 0], rot: [0, 0, th], shadow: false, shell: true,
      });
    };
    // parabrezza e lunotto (pannello largo, appena fuori dalla superficie)
    panel(0.60, 1.00, 0.31, 1.41, 1.56, "windshield", 0.05);
    panel(-1.33, 1.30, -1.64, 0.99, 1.5, "rearGlass", 0.05);
    // laterali: due finestrini per lato
    [0.772, -0.772].forEach((z) => {
      const g1 = this.add(new RoundedBoxGeometry(0.6, 0.34, 0.02, 2, 0.02), "glass", "sideGlass",
        { pos: [0.02, 1.22, z], shadow: false, shell: true });
      g1.rotation.z = 0.012;
      const g2 = this.add(new RoundedBoxGeometry(0.56, 0.32, 0.02, 2, 0.02), "glass", "sideGlass",
        { pos: [-0.74, 1.205, z], shadow: false, shell: true });
      g2.rotation.z = -0.01;
      // cornice nera attorno ai finestrini (guarnizione)
      this.add(new RoundedBoxGeometry(1.5, 0.02, 0.03, 2, 0.008), "dark", "seam",
        { pos: [-0.35, 1.02, z], shadow: false, shell: true });
      this.add(new RoundedBoxGeometry(1.4, 0.02, 0.03, 2, 0.008), "dark", "seam",
        { pos: [-0.35, 1.355, z], shadow: false, shell: true });
    });

    // ---- montanti solo dove il vetro finisce (sottili, verniciati)
    const pillar = (x1, y1, x2, y2, z) => {
      const len = Math.hypot(x2 - x1, y2 - y1) + 0.04;
      const th = Math.atan2(y2 - y1, x2 - x1);
      return this.add(new RoundedBoxGeometry(len, 0.075, 0.075, 2, 0.025), P, "pillar",
        { pos: [(x1 + x2) / 2, (y1 + y2) / 2, z], rot: [0, 0, th], shell: true, pillar: true });
    };
    [0.786, -0.786].forEach((z) => {
      pillar(0.32, 0.99, 0.34, 1.40, z);       // montante A
      pillar(-0.38, 0.99, -0.38, 1.425, z);     // montante B
      pillar(-1.34, 0.99, -1.30, 1.26, z);     // montante C
    });

    // ---- padiglione: guscio in tinta che chiude la "vasca" + tetto panoramico in vetro
    const roofKeys = [
      // x, semiLarghezzaBase, yFondo, yTetto, raggio, semiLarghezzaAlTetto
      [0.42, 0.80, 0.96, 1.36, 0.05, 0.66],
      [0.10, 0.815, 0.96, 1.44, 0.06, 0.70],
      [-0.50, 0.815, 0.96, 1.45, 0.06, 0.70],
      [-1.00, 0.80, 0.96, 1.42, 0.06, 0.68],
      [-1.38, 0.72, 0.96, 1.22, 0.05, 0.62],
    ];
    this.loft(this.stationsFrom(roofKeys, 4), "roof", { shell: true, roof: true, n: 7, shadow: true });
    // inserimento del vetro del tetto
    this.add(new RoundedBoxGeometry(0.94, 0.02, 0.95, 2, 0.02), "glass", "sunroof",
      { pos: [-0.48, 1.432, 0], shadow: false });

    // ---- cielo interno
    this.add(new RoundedBoxGeometry(1.24, 0.02, 1.28, 2, 0.01), "leather2", "roofLiner", { pos: [-0.44, 1.365, 0] });

    // ---- plancia: corpo largo, mensola superiore, palpebra strumenti
    const dashMat = new THREE.MeshStandardMaterial({ color: 0x15191d, roughness: 0.85, metalness: 0.05 });
    this.add(new RoundedBoxGeometry(0.42, 0.26, 1.5, 3, 0.06), "plastic", "dash",
      { pos: [0.5, 0.9, 0], mat: dashMat });
    this.add(new RoundedBoxGeometry(0.5, 0.05, 1.5, 3, 0.02), "leather2", "dash",
      { pos: [0.52, 1.005, 0], mat: new THREE.MeshStandardMaterial({ color: 0x1b2024, roughness: 0.95 }) });
    // tunnel centrale (va verso il cambio)
    this.add(new RoundedBoxGeometry(0.5, 0.22, 0.22, 3, 0.05), "plastic", "console",
      { pos: [0.08, 0.62, 0], mat: dashMat });
    // palpebra + quadreria davanti al guidatore
    this.add(new RoundedBoxGeometry(0.16, 0.09, 0.46, 3, 0.03), "plastic", "cluster",
      { pos: [0.31, 1.02, -0.4], rot: [0, 0, -0.12], mat: dashMat });
    this.add(new RoundedBoxGeometry(0.02, 0.15, 0.4, 2, 0.01), "dark", "cluster",
      { pos: [0.24, 1.0, -0.4], rot: [0, Math.PI / 2, 0.18],
        mat: new THREE.MeshStandardMaterial({ color: 0x05070a, emissive: 0x1f4bb8, emissiveIntensity: 0.75, roughness: 0.12, metalness: 0.3 }) });
    // due quadranti tondi con cornice cromata
    [-0.29, -0.51].forEach((z) => {
      this.add(new THREE.TorusGeometry(0.055, 0.008, 8, 28), "chrome", "cluster",
        { pos: [0.235, 1.0, z], rot: [0, Math.PI / 2, 0], shadow: false });
      this.add(new THREE.CircleGeometry(0.05, 26), "dark", "cluster",
        { pos: [0.237, 1.0, z], rot: [0, Math.PI / 2, 0], shadow: false,
          mat: new THREE.MeshStandardMaterial({ color: 0x0b1016, emissive: 0x2a5fd0, emissiveIntensity: 0.5, roughness: 0.2 }) });
    });
    // schermo centrale
    this.add(new RoundedBoxGeometry(0.02, 0.2, 0.3, 2, 0.012), "dark", "screen",
      { pos: [0.33, 0.93, 0.16], rot: [0, Math.PI / 2 + 0.12, 0.1],
        mat: new THREE.MeshStandardMaterial({ color: 0x04070a, emissive: 0x0a5d6b, emissiveIntensity: 0.85, roughness: 0.1, metalness: 0.3 }) });
    // bocchette di aerazione
    [-0.15, 0.05, 0.45].forEach((z) => this.add(new RoundedBoxGeometry(0.03, 0.07, 0.12, 2, 0.02), "dark", "dash",
      { pos: [0.29, 0.97, z], shadow: false, mat: new THREE.MeshStandardMaterial({ color: 0x0d1113, roughness: 0.6 }) }));

    // ---- volante: corona in pelle con razze in metallo, piantone, leve
    const swG = new THREE.Group(); swG.position.set(0.30, 1.0, -0.4); car.add(swG);
    swG.rotation.set(0, Math.PI / 2, 0); swG.rotateX(-0.38);
    this.add(new THREE.TorusGeometry(0.16, 0.019, 16, 44), "leather", "steer", { parent: swG });
    [Math.PI / 2, -Math.PI / 2, Math.PI].forEach((a) => {
      this.add(new RoundedBoxGeometry(0.145, 0.026, 0.016, 2, 0.008), "dark", "steer",
        { parent: swG, pos: [Math.cos(a) * 0.075, Math.sin(a) * 0.075, -0.006], rot: [0, 0, a],
          mat: new THREE.MeshStandardMaterial({ color: 0x8d949a, metalness: 0.85, roughness: 0.35 }) });
    });
    this.add(new THREE.CylinderGeometry(0.055, 0.055, 0.055, 24), "dark", "steer", { parent: swG, rot: [Math.PI / 2, 0, 0] });
    this.add(new THREE.CylinderGeometry(0.03, 0.038, 0.3, 14), "plastic", "steer", { parent: swG, pos: [0, 0, 0.19], rot: [Math.PI / 2, 0, 0] });
    // leve dietro il volante (frecce e tergicristalli)
    [[0.09, -0.02], [-0.09, 0.02]].forEach(([dx, dz]) => this.add(new RoundedBoxGeometry(0.02, 0.02, 0.16, 2, 0.008), "dark", "steer",
      { parent: swG, pos: [dx, 0.02, 0.16 + dz], rot: [0, 0, 0], shadow: false }));

    // ---- sedili
    const seat = (z) => {
      this.add(new RoundedBoxGeometry(0.5, 0.12, 0.46, 3, 0.05), "leather", "seat", { pos: [-0.32, 0.55, z] });
      this.add(new RoundedBoxGeometry(0.12, 0.6, 0.46, 3, 0.055), "leather", "seat", { pos: [-0.59, 0.84, z], rot: [0, 0, -0.22] });
      this.add(new RoundedBoxGeometry(0.1, 0.19, 0.24, 3, 0.05), "leather", "seat", { pos: [-0.66, 1.21, z], rot: [0, 0, -0.22] });
      this.add(new RoundedBoxGeometry(0.018, 0.44, 0.016, 2, 0.007), "belt", "seat",
        { pos: [-0.535, 0.85, z + 0.15], rot: [0, 0, -0.22], shadow: false });
      this.add(new RoundedBoxGeometry(0.02, 0.42, 0.46, 2, 0.02), "leather2", "seat", { pos: [-0.2, 0.81, z], rot: [0, 0, 0.1], shadow: false });
    };
    seat(-0.36); seat(0.36);
    this.add(new RoundedBoxGeometry(0.48, 0.12, 1.24, 3, 0.05), "leather2", "seatR", { pos: [-1.14, 0.57, 0] });
    this.add(new RoundedBoxGeometry(0.12, 0.46, 1.24, 3, 0.06), "leather2", "seatR", { pos: [-1.36, 0.81, 0], rot: [0, 0, 0.2] });
    // consolle, cambio, freno a mano
    this.add(new RoundedBoxGeometry(0.66, 0.18, 0.19, 2, 0.04), "plastic", "console", { pos: [-0.12, 0.58, 0] });
    this.add(new THREE.SphereGeometry(0.034, 18, 14), "leather", "gear", { pos: [-0.04, 0.74, 0] });
    this.add(new THREE.CylinderGeometry(0.011, 0.016, 0.16, 10), "chrome", "gear", { pos: [-0.04, 0.65, 0] });
    this.add(new RoundedBoxGeometry(0.15, 0.028, 0.032, 2, 0.012), "chrome", "handbrake", { pos: [-0.26, 0.67, -0.06], rot: [0, 0, 0.24] });
    [-0.36, 0.36].forEach((z) => this.add(new RoundedBoxGeometry(0.018, 0.6, 0.05, 2, 0.01), "belt", "belt",
      { pos: [-0.5, 0.9, z + 0.13], rot: [0, 0, 0.6], shadow: false }));

    // ---- portiere: pannello + maniglia + altoparlante
    [[0.02, 0.86], [-0.72, 0.86], [0.02, -0.86], [-0.72, -0.86]].forEach(([x, z]) => {
      this.add(new RoundedBoxGeometry(0.7, 0.4, 0.012, 2, 0.01), P, "door",
        { pos: [x, 0.66, z * 1.005], shell: true, shadow: false });
      this.add(new RoundedBoxGeometry(0.14, 0.026, 0.026, 2, 0.01), "chrome", "handle", { pos: [x - 0.2, 0.84, z * 1.014], shadow: false });
      this.add(new THREE.CylinderGeometry(0.065, 0.065, 0.012, 22), "dark", "speaker",
        { pos: [x + 0.16, 0.5, z * 1.012], rot: [Math.PI / 2, 0, 0], shadow: false });
    });

    // ---- fessure delle portiere e profilo vetri
    [0.99, 0.86, -0.87, -1.34].forEach((x) => {
      [0.862, -0.862].forEach((z) => this.add(new RoundedBoxGeometry(0.012, 0.62, 0.012, 2, 0.004), "dark", "seam",
        { pos: [x, 0.62, z], rot: [0, 0, 0.03], shadow: false, shell: true }));
    });

    // ---- cofano (con cerniera) e bagagliaio
    // cofano: guscio bombato che segue il profilo (leggermente incassato nella carrozzeria)
    this.hood = new THREE.Group(); this.hood.position.set(0.0, 0.0, 0); car.add(this.hood);
    const hoodKeys = [
      [0.12, 0.80, 0.93, 1.008, 0.04, 0.74],
      [0.55, 0.80, 0.93, 1.000, 0.04, 0.75],
      [1.05, 0.79, 0.93, 0.982, 0.05, 0.74],
      [1.45, 0.76, 0.93, 0.952, 0.06, 0.70],
      [1.72, 0.70, 0.93, 0.925, 0.06, 0.64],
    ];
    this.loft(this.stationsFrom(hoodKeys, 3), "hood", { parent: this.hood, shell: true, n: 5, shadow: true });
    // fessure laterali del cofano
    // fessura perimetrale del cofano (sottile, scura)
    [0.665, -0.665].forEach((z) => this.add(new RoundedBoxGeometry(1.32, 0.01, 0.01, 2, 0.003), "dark", "seam",
      { pos: [1.0, 0.985, z], rot: [0, 0, -0.03], shadow: false, shell: true }));
    this.add(new RoundedBoxGeometry(0.012, 0.012, 1.34, 2, 0.003), "dark", "seam",
      { pos: [1.66, 0.94, 0], shadow: false, shell: true });
    this.add(new RoundedBoxGeometry(0.6, 0.02, 0.95, 2, 0.01), P, "trunk", { pos: [-1.84, 0.94, 0], shell: true });

    // ---- paraurti e mascherina (griglia a nido d'ape finta)
    const honey = new THREE.MeshStandardMaterial({ color: 0x0b0d0f, metalness: 0.5, roughness: 0.45 });
    this.add(new RoundedBoxGeometry(0.1, 0.26, 1.58, 3, 0.06), "dark", "bumperF", { pos: [2.13, 0.42, 0], shell: true });
    this.add(new RoundedBoxGeometry(0.16, 0.1, 1.62, 2, 0.04), P, "bumperF", { pos: [2.1, 0.7, 0], shell: true });
    this.add(new RoundedBoxGeometry(0.1, 0.24, 1.5, 3, 0.06), "dark", "bumperR", { pos: [-2.11, 0.42, 0], shell: true });
    this.add(new RoundedBoxGeometry(0.14, 0.09, 1.54, 2, 0.04), P, "bumperR", { pos: [-2.08, 0.68, 0], shell: true });
    this.add(new RoundedBoxGeometry(0.09, 0.24, 0.92, 2, 0.03), "dark", "grille", { pos: [2.16, 0.63, 0], mat: honey });
    for (let i = 0; i < 3; i++) {
      this.add(new RoundedBoxGeometry(0.02, 0.018, 0.93, 1, 0.006), "chrome", "grille", { pos: [2.205, 0.56 + i * 0.07, 0], shadow: false });
    }
    // presa d'aria inferiore
    this.add(new RoundedBoxGeometry(0.06, 0.13, 1.0, 2, 0.03), "dark", "grille", { pos: [2.19, 0.4, 0], mat: honey });

    // ---- fari: lenticolari (LED) + frecce, e luci posteriori
    [-0.6, 0.6].forEach((z) => {
      this.add(new RoundedBoxGeometry(0.09, 0.16, 0.4, 3, 0.05), "head", "headlight", { pos: [2.11, 0.74, z], shadow: false });
      this.add(new THREE.CylinderGeometry(0.062, 0.062, 0.02, 24), "chrome", "headlight", { pos: [2.155, 0.74, z], rot: [0, 0, Math.PI / 2], shadow: false });
      this.add(new THREE.SphereGeometry(0.028, 14, 10), "head", "headlight", { pos: [2.16, 0.74, z], shadow: false });
      this.add(new RoundedBoxGeometry(0.05, 0.05, 0.1, 2, 0.02), "indicator", "indicator", { pos: [2.13, 0.62, z * 0.8], shadow: false });
      // stop: fascia più larga verso il centro
      this.add(new RoundedBoxGeometry(0.08, 0.14, 0.4, 3, 0.04), "tail", "taillight", { pos: [-2.02, 0.78, z * 0.86], shadow: false });
      this.add(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 20), "chrome", "taillight", { pos: [-2.055, 0.78, z * 0.86], rot: [0, 0, Math.PI / 2], shadow: false });
      // specchietti con braccetto
      this.add(new RoundedBoxGeometry(0.2, 0.1, 0.1, 3, 0.04), P, "mirror", { pos: [0.42, 0.98, z * 1.33], shell: true });
      this.add(new RoundedBoxGeometry(0.02, 0.06, 0.09, 2, 0.02), "glass", "mirror", { pos: [0.32, 0.98, z * 1.33], shadow: false });
      this.add(new THREE.CylinderGeometry(0.016, 0.016, 0.1, 8), "plastic", "mirror", { pos: [0.47, 0.92, z * 1.2], rot: [0, 0, 0.5], shadow: false });
    });
    // terza luce stop
    this.add(new RoundedBoxGeometry(0.03, 0.025, 0.44, 2, 0.01), "tail", "taillight", { pos: [-1.47, 1.1, 0], shadow: false });
    // targa
    this.add(new RoundedBoxGeometry(0.02, 0.13, 0.42, 2, 0.01), "plate", "plate", { pos: [-2.145, 0.58, 0], shadow: false });
    this.add(new RoundedBoxGeometry(0.02, 0.12, 0.4, 2, 0.01), "plate", "plate", { pos: [2.24, 0.5, 0], shadow: false });
    // tergicristalli
    [-0.32, 0.28].forEach((z, i) => this.add(new RoundedBoxGeometry(0.42, 0.018, 0.02, 2, 0.008), "dark", "wiper",
      { pos: [0.66 - i * 0.02, 0.95, z], rot: [0, 0, -0.1 + i * 0.06], shadow: false }));
    // specchio interno
    this.add(new RoundedBoxGeometry(0.03, 0.075, 0.28, 2, 0.02), "glass", "mirrorIn", { pos: [0.2, 1.30, 0], shadow: false });
    // tappo serbatoio
    this.add(new THREE.CylinderGeometry(0.075, 0.075, 0.015, 22), "chrome", "fuelcap", { pos: [-1.5, 0.78, 0.87], rot: [Math.PI / 2, 0, 0], shadow: false });

    // ---- ruote realistiche: pneumatico + spalla + cerchio a 5 razze + pinza
    this.wheels = [];
    this.steerWheels = [];
    [[1.42, 0.82], [1.42, -0.82], [-1.4, 0.82], [-1.4, -0.82]].forEach(([x, z], wi) => {
      const g = new THREE.Group(); g.position.set(x, 0.375, z); car.add(g);
      const sgn = z > 0 ? 1 : -1;
      // pneumatico
      this.add(new THREE.CylinderGeometry(0.375, 0.375, 0.25, 44, 1, true), "rubber", "wheel", { parent: g, rot: [Math.PI / 2, 0, 0] });
      // spalla (bordo laterale leggermente bombato)
      this.add(new THREE.TorusGeometry(0.352, 0.026, 10, 44), "rubber", "wheel", { parent: g, pos: [0, 0, sgn * 0.118] });
      // canale del cerchio
      this.add(new THREE.CylinderGeometry(0.30, 0.30, 0.2, 40), "rim", "wheel", { parent: g, rot: [Math.PI / 2, 0, 0], shadow: true });
      this.add(new THREE.CylinderGeometry(0.296, 0.296, 0.21, 40, 1, true), "dark", "wheel", { parent: g, rot: [Math.PI / 2, 0, 0], shadow: false });
      // disco freno
      this.add(new THREE.CylinderGeometry(0.215, 0.215, 0.024, 30), "steel", "brake", { parent: g, rot: [Math.PI / 2, 0, 0], pos: [0, 0, sgn * 0.05] });
      // pinza rossa
      this.add(new RoundedBoxGeometry(0.09, 0.16, 0.07, 2, 0.02), "brake", "brake", { parent: g, pos: [0.12, 0.03, sgn * 0.075], rot: [0, 0, 0.5] });
      // 5 razze doppie + coprimozzo
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2;
        this.add(new RoundedBoxGeometry(0.058, 0.23, 0.05, 2, 0.014), "rim", "wheel",
          { parent: g, pos: [Math.cos(a + 0.3) * 0.145, Math.sin(a + 0.3) * 0.145, sgn * 0.09], rot: [0, 0, a + 0.3 - Math.PI / 2] });
      }
      this.add(new THREE.CylinderGeometry(0.072, 0.072, 0.06, 26), "chrome", "wheel", { parent: g, rot: [Math.PI / 2, 0, 0], pos: [0, 0, sgn * 0.095] });
      this.add(new THREE.CylinderGeometry(0.052, 0.052, 0.064, 6), "dark", "wheel", { parent: g, rot: [Math.PI / 2, 0, 0], pos: [0, 0, sgn * 0.1] });
      // passaruota (arco scuro)
      this.add(new THREE.TorusGeometry(0.44, 0.035, 8, 26, Math.PI * 1.15), "dark", "arch",
        { parent: car, pos: [x, 0.39, z * 1.06], rot: [0, 0, -Math.PI * 0.075], shadow: false });
      this.wheels.push(g);
      if (wi < 2) this.steerWheels.push(g);
    });

    // ---- motore (vano motore): blocco, collettore, batteria, radiatore, vaschette
    const eng = (g, k, z, p, rot) => { const m = this.add(g, k, z, { pos: p, rot }); this.engineParts.push(m); return m; };
    eng(new RoundedBoxGeometry(0.66, 0.42, 0.78, 3, 0.05), "engine", "engine", [1.3, 0.58, 0]);
    eng(new RoundedBoxGeometry(0.28, 0.1, 0.62, 2, 0.03), "steel", "engine", [1.3, 0.82, 0], [0, 0, 0.03]);
    eng(new THREE.CylinderGeometry(0.045, 0.045, 0.6, 12), "steel", "engine", [1.0, 0.85, 0], [0, 0, Math.PI / 2]);
    eng(new RoundedBoxGeometry(0.22, 0.19, 0.3, 3, 0.03), "dark", "battery", [0.92, 0.73, 0.5]);
    eng(new RoundedBoxGeometry(0.05, 0.36, 0.86, 2, 0.02), "chrome", "radiator", [1.9, 0.56, 0]);
    eng(new THREE.CylinderGeometry(0.07, 0.07, 0.16, 16), "steel", "tanks", [1.62, 0.76, 0.55]);
    eng(new THREE.CylinderGeometry(0.055, 0.055, 0.16, 16), "battery", "tanks", [1.62, 0.76, -0.55]);
    eng(new THREE.TorusGeometry(0.07, 0.02, 8, 20), "belt", "engine", [1.62, 0.66, 0.62], [Math.PI / 2, 0, 0]);
    eng(new RoundedBoxGeometry(0.3, 0.12, 0.24, 2, 0.03), "dark", "filter", [0.95, 0.8, -0.45]);

    // ---- sottoscocca
    const und = (g, k, z, p, rot) => { const m = this.add(g, k, z, { pos: p, rot }); this.underParts.push(m); return m; };
    und(new THREE.CylinderGeometry(0.055, 0.055, 3.0, 14), "steel", "exhaust", [-0.3, 0.24, 0.32], [0, 0, Math.PI / 2]);
    und(new RoundedBoxGeometry(0.5, 0.18, 0.32, 2, 0.05), "steel", "exhaust", [-1.6, 0.24, 0.32]);
    und(new THREE.CylinderGeometry(0.035, 0.035, 0.16, 12), "chrome", "exhaust", [-2.02, 0.3, 0.42], [0, 0, Math.PI / 2]);
    und(new RoundedBoxGeometry(0.85, 0.2, 0.95, 3, 0.05), "dark", "fueltank", [-0.95, 0.28, 0]);
    und(new THREE.CylinderGeometry(0.032, 0.032, 1.7, 10), "steel", "axle", [1.42, 0.375, 0], [Math.PI / 2, 0, 0]);
    und(new THREE.CylinderGeometry(0.032, 0.032, 1.7, 10), "steel", "axle", [-1.4, 0.375, 0], [Math.PI / 2, 0, 0]);
    [[1.42, 0.72], [1.42, -0.72], [-1.4, 0.72], [-1.4, -0.72]].forEach(([x, z]) =>
      und(new THREE.CylinderGeometry(0.048, 0.048, 0.3, 12), "brake", "susp", [x, 0.55, z]));

    this.meshes.forEach((m) => {
      m.userData.base = m.position.clone();
      m.userData.tr0 = m.material.transparent;
      m.userData.op0 = m.material.opacity;
    });
  }

  zoneMeshes(z) { return this.meshes.filter((m) => m.userData.zone === z); }

  select(zone) {
    this.sel = zone;
    this.meshes.forEach((m) => {
      const mt = m.material;
      if (!mt || !mt.emissive) return;
      const on = m.userData.zone === zone;
      if (m.userData.em0 === undefined) m.userData.em0 = mt.emissive.getHex();
      const base = m.userData.em0;
      mt.emissive.setHex(on ? 0x2f7d3a : base);
      mt.emissiveIntensity = on ? (mt.emissiveIntensity + 0.25) : (m.userData.ei0 ?? mt.emissiveIntensity);
    });
  }
  applyCut() {
    // "spaccato": si alza il tetto e si tolgono i vetri laterali: carrozzeria sempre opaca.
    this.shell.forEach((m) => {
      const z = m.userData.zone;
      const glass = z === "sideGlass" || z === "windshield" || z === "rearGlass";
      if (m.userData.tr0) return; // vetri: gestiti sotto
      m.material.transparent = false; m.material.opacity = 1; m.material.depthWrite = true;
      void glass;
    });
    const hideGlass = this.cut;
    this.meshes.forEach((m) => {
      const z = m.userData.zone;
      if (z === "windshield" || z === "rearGlass") m.visible = true;
      if (z === "sideGlass") m.visible = !hideGlass;
      if (z === "roof" || z === "sunroof" || z === "roofLiner") m.visible = !hideGlass;
    });
    this.applyRoof();
  }
  setCut(v) { this.cut = v; this.applyCut(); }
  applyRoof() { const hide = this.cut || this.roofHidden; (this.roof || []).forEach((m) => { m.visible = !hide; }); }
  setHood(v) { this.hoodOpen = v; this.hoodTarget = v ? 1.0 : 0; }
  setExplode(v) { this.explode = v; }

  setView(k, instant) {
    const v = CAM_VIEWS.find((x) => x.k === k); if (!v) return;
    this.viewKey = k;
    if (v.cut !== undefined) this.setCut(!!v.cut);
    else if (["esterno", "fronte", "lato", "retro", "alto"].includes(k)) this.setCut(false);
    this.setHood(!!v.hood);
    this.ground.visible = !v.under; this.grid.visible = !v.under && k !== "guida" && k !== "passeggero";
    this.cam.fov = v.fov || 34; this.cam.updateProjectionMatrix();
    const p = new THREE.Vector3(...v.p), t = new THREE.Vector3(...v.t), d = p.clone().sub(t);
    const rad = d.length(); const target = { th: Math.atan2(d.z, d.x), ph: Math.acos(d.y / rad), rad, t };
    if (instant) { Object.assign(this.sph, target); this.sph.t = t; this.tween = null; }
    else this.tween = { from: { th: this.sph.th, ph: this.sph.ph, rad: this.sph.rad, t: this.sph.t.clone() }, to: target, k: 0 };
  }

  bind() {
    const c = this.canvas; let down = null, moved = 0, pts = new Map(), pinch = 0;
    c.style.touchAction = "none";
    c.addEventListener("pointerdown", (e) => {
      c.setPointerCapture(e.pointerId); pts.set(e.pointerId, e);
      down = { x: e.clientX, y: e.clientY }; moved = 0; this.tween = null;
    });
    c.addEventListener("pointermove", (e) => {
      if (!pts.has(e.pointerId)) return;
      const prev = pts.get(e.pointerId); pts.set(e.pointerId, e);
      if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
        if (pinch) this.sph.rad = Math.min(16, Math.max(2.2, this.sph.rad * (pinch / d)));
        pinch = d; return;
      }
      const dx = e.clientX - prev.clientX, dy = e.clientY - prev.clientY;
      moved += Math.abs(dx) + Math.abs(dy);
      this.sph.th -= dx * 0.008;
      this.sph.ph = Math.min(3.02, Math.max(0.06, this.sph.ph - dy * 0.008));
    });
    const up = (e) => { pts.delete(e.pointerId); pinch = 0; if (down && moved < 6 && pts.size === 0) this.pick(e); down = null; };
    c.addEventListener("pointerup", up);
    c.addEventListener("pointercancel", (e) => { pts.delete(e.pointerId); pinch = 0; });
    c.addEventListener("wheel", (e) => {
      e.preventDefault();
      this.sph.rad = Math.min(16, Math.max(2.2, this.sph.rad * (1 + e.deltaY * 0.001)));
    }, { passive: false });
  }

  pick(e) {
    const rc = this.canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(((e.clientX - rc.left) / rc.width) * 2 - 1, -((e.clientY - rc.top) / rc.height) * 2 + 1);
    const ray = new THREE.Raycaster(); ray.setFromCamera(ndc, this.cam);
    const banned = ["sideGlass", "windshield", "rearGlass", "mirror", "mirrorIn"];
    const hit = ray.intersectObjects(this.meshes.filter((m) => m.visible && !banned.includes(m.userData.zone)), false)[0];
    if (hit) { const z = hit.object.userData.zone; this.select(z); this.onPick && this.onPick(z); }
    else { this.select(null); this.onPick && this.onPick(null); }
  }

  resize() {
    const p = this.canvas.parentElement; const w = p.clientWidth || 320, h = p.clientHeight || 300;
    this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
  }

  loop(t) {
    if (!this.running) return;
    this.raf = requestAnimationFrame(this.loop);
    const time = (t || 0) / 1000;
    const dt = this.lastT ? Math.min(0.2, Math.max(0.001, time - this.lastT)) : 0.016;
    this.lastT = time;
    if (this.tween) {
      const tw = this.tween; tw.k = Math.min(1, tw.k + dt * 2.6); const e = tw.k * tw.k * (3 - 2 * tw.k);
      let dth = tw.to.th - tw.from.th;
      while (dth > Math.PI) dth -= 2 * Math.PI;
      while (dth < -Math.PI) dth += 2 * Math.PI;
      this.sph.th = tw.from.th + dth * e;
      this.sph.ph = tw.from.ph + (tw.to.ph - tw.from.ph) * e;
      this.sph.rad = tw.from.rad + (tw.to.rad - tw.from.rad) * e;
      this.sph.t.lerpVectors(tw.from.t, tw.to.t, e);
      if (tw.k >= 1) this.tween = null;
    }
    const ht = this.hoodTarget || 0; this.hood.rotation.z += (ht - this.hood.rotation.z) * Math.min(1, dt * 7);
    const ex = this.explode ? 1 : 0;
    this.engineParts.forEach((m) => { m.position.y += (m.userData.base.y + ex * 0.95 - m.position.y) * Math.min(1, dt * 7); });
    this.underParts.forEach((m) => { m.position.y += (m.userData.base.y - ex * 0.5 - m.position.y) * Math.min(1, dt * 7); });
    // ruote anteriori: piccolo angolo di sterzo per dare vita
    if (this.steerWheels) this.steerWheels.forEach((g) => { g.rotation.y += (Math.sin(time * 0.35) * 0.06 - g.rotation.y) * Math.min(1, dt * 3); });
    const s = this.sph; const sp = Math.sin(s.ph);
    this.cam.position.set(
      s.t.x + s.rad * sp * Math.cos(s.th),
      s.t.y + s.rad * Math.cos(s.ph),
      s.t.z + s.rad * sp * Math.sin(s.th)
    );
    this.cam.lookAt(s.t);
    // se il canvas è fuori schermo, non disegnare (risparmio batteria)
    if (this.canvas.offsetParent !== null) this.r.render(this.scene, this.cam);
  }

  dispose() {
    this.running = false; cancelAnimationFrame(this.raf);
    this._ro && this._ro.disconnect();
    this.scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
    });
    this.envMap && this.envMap.dispose();
    this.r.dispose(); this.r.forceContextLoss && this.r.forceContextLoss();
  }
}

// Rende una miniatura PNG (data URL) della scena: usata per l'anteprima nella lista pezzi.
export function snapshotCar(scene, w = 420, h = 300) {
  try {
    const r = scene.r; const old = { w: r.domElement.width, h: r.domElement.height };
    r.setSize(w, h, false);
    const c2 = scene.cam.clone(); c2.aspect = w / h; c2.updateProjectionMatrix();
    r.render(scene.scene, c2);
    const url = r.domElement.toDataURL("image/png");
    r.setSize(old.w, old.h, false);
    return url;
  } catch { return ""; }
}
