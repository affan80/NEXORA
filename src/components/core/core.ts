import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * The NEXORA core: one ice crystal built from five wedge segments (one per discipline).
 * Imperative three.js scene, no React. The hero drives it with scroll progress, pointer and theme.
 *
 *  progress 0.00 → 0.10  assembled, idling
 *  progress 0.10 → 0.36  exploded view opens (engineering diagram)
 *  progress 0.80 → 0.95  re-assembles
 */

export type Theme = "dark" | "light";
export type Anchor = { x: number; y: number; front: boolean };
export type CoreInfo = { rot: number; explode: number };
export type CoreOptions = { theme: Theme; lowPower: boolean; reduced: boolean };
export type CoreApi = ReturnType<typeof createCore>;

export const WEDGES = 5;
const SEG = 2; // facets per wedge → a 10-sided crystal

// Crystal profile (radius, height), top apex → bottom apex. Convex, double-terminated.
const PROFILE: ReadonlyArray<readonly [number, number]> = [
  [0, 1.62], [0.58, 0.82], [0.96, 0.2], [0.96, -0.26], [0.55, -1.02], [0, -1.78],
];

const PALETTE = {
  dark: { bg: "#05070d", line: "#121827", ring: "#33436a", dust: "#a9c4ff", atten: "#a9c2ff", glow: "#6f97ff", exposure: 1.18, dustOpacity: 0.55, additive: true, halo: ["#1d2a52", "#0e1428", "#05070d"] },
  light: { bg: "#eef0f4", line: "#dbdfe7", ring: "#97a6c6", dust: "#3a5fb8", atten: "#86a6ee", glow: "#2d63f0", exposure: 0.95, dustOpacity: 0.45, additive: false, halo: ["#ffffff", "#f7f8fb", "#eef0f4"] },
} as const;

function buildWedge(i: number) {
  const a0 = (i / WEDGES) * Math.PI * 2;
  const a1 = ((i + 1) / WEDGES) * Math.PI * 2;
  const mid = (a0 + a1) / 2;
  const angles = Array.from({ length: SEG + 1 }, (_, k) => a0 + ((a1 - a0) * k) / SEG);
  const P = (r: number, y: number, a: number) => new THREE.Vector3(r * Math.cos(a), y, r * Math.sin(a));
  const inside = P(0.42, 0, mid);
  const pos: number[] = [];
  const ab = new THREE.Vector3(), ac = new THREE.Vector3(), n = new THREE.Vector3(), cen = new THREE.Vector3();

  const tri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => {
    n.crossVectors(ab.subVectors(b, a), ac.subVectors(c, a));
    cen.copy(a).add(b).add(c).multiplyScalar(1 / 3).sub(inside);
    if (n.dot(cen) < 0) [b, c] = [c, b]; // keep normals pointing outward
    pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  };

  // outer facets
  for (let k = 0; k < PROFILE.length - 1; k++) {
    const [r0, y0] = PROFILE[k];
    const [r1, y1] = PROFILE[k + 1];
    for (let j = 0; j < SEG; j++) {
      const A = P(r0, y0, angles[j]), B = P(r0, y0, angles[j + 1]);
      const C = P(r1, y1, angles[j + 1]), D = P(r1, y1, angles[j]);
      if (r0 > 0) tri(A, B, C);
      if (r1 > 0) tri(A, C, D);
    }
  }
  // the two cut faces (where wedges meet)
  for (const a of [a0, a1]) {
    const pts = PROFILE.map(([r, y]) => P(r, y, a));
    for (let k = 1; k < pts.length - 1; k++) tri(pts[0], pts[k], pts[k + 1]);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geometry.computeBoundingBox();
  const centroid = new THREE.Vector3();
  geometry.boundingBox!.getCenter(centroid);
  geometry.translate(-centroid.x, -centroid.y, -centroid.z); // rotate around its own centre
  geometry.computeVertexNormals(); // non-indexed → flat, faceted normals

  const dir = new THREE.Vector3(Math.cos(mid), 0, Math.sin(mid));
  const anchor = P(0.96, -0.03, mid).sub(centroid); // outer girdle point, local space
  return { geometry, dir, centroid, anchor };
}

function dustSprite() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.3, "rgba(255,255,255,0.5)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createCore(canvas: HTMLCanvasElement, opts: CoreOptions) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, opts.lowPower ? 1.25 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  if ("transmissionResolutionScale" in renderer && opts.lowPower) (renderer as unknown as { transmissionResolutionScale: number }).transmissionResolutionScale = 0.6;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);
  camera.position.set(0, 0, 9);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const envTex = pmrem.fromScene(room, 0.04).texture;
  scene.environment = envTex;
  pmrem.dispose();

  const rig = new THREE.Group(); // layout + pointer tilt
  const spin = new THREE.Group(); // rotation around the vertical axis
  rig.add(spin);
  scene.add(rig);

  // ── Crystal ────────────────────────────────────────────────────────────
  const base = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0,
    roughness: 0.09,
    transmission: 1,
    thickness: 1.3,
    ior: 1.31, // ice
    dispersion: 5, // chromatic edges
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    specularIntensity: 1,
    envMapIntensity: 1.7,
    attenuationDistance: 2.2,
    flatShading: true,
    emissiveIntensity: 0,
  });
  const wedges = Array.from({ length: WEDGES }, (_, i) => {
    const w = buildWedge(i);
    const mat = base.clone();
    const mesh = new THREE.Mesh(w.geometry, mat);
    mesh.position.copy(w.centroid);
    spin.add(mesh);
    return { ...w, mesh, mat, sign: i % 2 ? 1 : -1, seed: 0.6 + i * 0.9 };
  });

  // ── Orbit ring (front + back of the crystal, refracts through it) ─────
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.0055, 6, 360), ringMat);
  ring.rotation.x = Math.PI / 2 - 0.28;
  rig.add(ring);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.3, 0.0035, 6, 360), ringMat);
  ring2.rotation.x = Math.PI / 2 + 0.5;
  ring2.rotation.y = 0.4;
  rig.add(ring2);

  // ── Measurement grid behind (gets bent by the ice) ─────────────────────
  const backdrop = new THREE.Group();
  const lineMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const vLine = new THREE.PlaneGeometry(0.01, 40);
  for (let k = -7; k <= 7; k++) {
    const m = new THREE.Mesh(vLine, lineMat);
    m.position.set(k * 1.25, 0, -3.4);
    backdrop.add(m);
  }
  const hLine = new THREE.PlaneGeometry(60, 0.01);
  for (const y of [-1.9, 1.9]) {
    const m = new THREE.Mesh(hLine, lineMat);
    m.position.set(0, y, -3.4);
    backdrop.add(m);
  }
  scene.add(backdrop);

  // ── Backlight halo (opaque so the ice can refract it; edge == background) ──
  const haloCanvas = document.createElement("canvas");
  haloCanvas.width = haloCanvas.height = 512;
  const haloTex = new THREE.CanvasTexture(haloCanvas);
  haloTex.colorSpace = THREE.SRGBColorSpace;
  const paintHalo = (center: string, mid: string, edge: string) => {
    const g = haloCanvas.getContext("2d")!;
    const grd = g.createRadialGradient(256, 256, 0, 256, 256, 256);
    grd.addColorStop(0, center);
    grd.addColorStop(0.09, mid);
    grd.addColorStop(0.2, edge);
    grd.addColorStop(1, edge);
    g.fillStyle = grd;
    g.fillRect(0, 0, 512, 512);
    haloTex.needsUpdate = true;
  };
  const haloMat = new THREE.MeshBasicMaterial({ map: haloTex, toneMapped: false });
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(34, 34), haloMat);
  halo.position.z = -3.8;
  scene.add(halo);

  // ── Frost dust ─────────────────────────────────────────────────────────
  const dustCount = opts.lowPower ? 280 : 700;
  const dustPos = new Float32Array(dustCount * 3);
  for (let k = 0; k < dustCount; k++) {
    const r = 1.8 + Math.random() * 6;
    const th = Math.random() * Math.PI * 2;
    dustPos[k * 3] = Math.cos(th) * r;
    dustPos[k * 3 + 1] = (Math.random() - 0.5) * 8;
    dustPos[k * 3 + 2] = Math.sin(th) * r - 1.2;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const sprite = dustSprite();
  const dustMat = new THREE.PointsMaterial({ size: 0.055, map: sprite, transparent: true, depthWrite: false, sizeAttenuation: true });
  const dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  // ── Light ──────────────────────────────────────────────────────────────
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(3, 5, 4);
  const rim = new THREE.DirectionalLight(0xbfe3ff, 2.4);
  rim.position.set(-5, -1.5, -4);
  scene.add(key, rim);

  function setTheme(t: Theme) {
    const p = PALETTE[t];
    scene.background = new THREE.Color(p.bg);
    lineMat.color.set(p.line);
    ringMat.color.set(p.ring);
    dustMat.color.set(p.dust);
    dustMat.opacity = p.dustOpacity;
    dustMat.blending = p.additive ? THREE.AdditiveBlending : THREE.NormalBlending;
    dustMat.needsUpdate = true;
    for (const w of wedges) {
      w.mat.attenuationColor.set(p.atten);
      w.mat.emissive.set(p.glow);
    }
    rim.color.set(t === "dark" ? 0x9db8ff : 0x7f9fe0);
    paintHalo(p.halo[0], p.halo[1], p.halo[2]);
    renderer.toneMappingExposure = p.exposure;
  }
  setTheme(opts.theme);

  // ── State & loop ───────────────────────────────────────────────────────
  const st = {
    progress: 0, explode: 0, active: -1, rot: 0.35,
    introStart: -1, intro: opts.reduced ? 1 : 0,
    px: 0, py: 0, tx: 0, ty: 0,
    visible: true, layout: { x: 0, y: 0, s: 1, ey: 0 },
  };
  let w = 1, h = 1, raf = 0, last = performance.now(), time = 0, frames = 0;
  let anchorsCb: ((a: Anchor[], info: CoreInfo) => void) | null = null;
  let firstFrameCb: (() => void) | null = null;
  const anchors: Anchor[] = wedges.map(() => ({ x: 0, y: 0, front: true }));
  const v = new THREE.Vector3(), c = new THREE.Vector3();

  const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
  const smooth = (a: number, b: number, x: number) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const expoOut = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
  const damp = (a: number, b: number, l: number, dt: number) => a + (b - a) * (1 - Math.exp(-l * dt));

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!st.visible) return;
    time += dt;

    if (st.introStart >= 0 && st.intro < 1) st.intro = clamp01((now - st.introStart) / 2600);
    const ia = opts.reduced ? 1 : st.introStart < 0 ? 0 : expoOut(st.intro);

    const p = st.progress;
    const target = smooth(0.1, 0.36, p) * (1 - smooth(0.8, 0.95, p));
    st.explode = opts.reduced ? target : damp(st.explode, target, 5, dt);
    const ex = st.explode;

    st.px = damp(st.px, st.tx, 2.5, dt);
    st.py = damp(st.py, st.ty, 2.5, dt);
    if (!opts.reduced) st.rot += dt * (0.11 + ex * 0.04);

    spin.rotation.y = st.rot + p * Math.PI * 1.15;
    rig.rotation.set(0.18 + st.py * 0.16 + ex * 0.1, st.px * 0.22, -0.05 - st.px * 0.05);
    rig.position.set(st.layout.x, st.layout.y + ex * st.layout.ey + (opts.reduced ? 0 : Math.sin(time * 0.7) * 0.045), 0);
    rig.scale.setScalar(st.layout.s * (0.6 + 0.4 * ia));

    wedges.forEach((wd, i) => {
      const fly = (1 - ia) * (3.4 + i * 0.4);
      const d = 0.018 + ex * (0.95 + (i % 2) * 0.24) + fly;
      wd.mesh.position.set(
        wd.centroid.x + wd.dir.x * d,
        wd.centroid.y + wd.sign * ex * 0.18 + (1 - ia) * wd.sign * 1.4,
        wd.centroid.z + wd.dir.z * d,
      );
      wd.mesh.rotation.set(wd.sign * ex * 0.14 + (1 - ia) * 1.6, (1 - ia) * wd.seed, wd.sign * ex * 0.09);
      wd.mat.emissiveIntensity = damp(wd.mat.emissiveIntensity, st.active === i ? 0.42 : 0, 5, dt);
    });

    ring.rotation.z += opts.reduced ? 0 : dt * 0.05;
    ring2.rotation.z -= opts.reduced ? 0 : dt * 0.03;
    camera.position.z = 9 + ex * 1.1;
    dust.rotation.y += opts.reduced ? 0 : dt * 0.018;
    dust.position.y = Math.sin(time * 0.18) * 0.12;
    backdrop.position.x = -st.px * 0.3;
    backdrop.position.y = st.py * 0.15;
    halo.position.x = st.layout.x * 0.6 - st.px * 0.15;
    halo.position.y = st.layout.y * 0.6;

    renderer.render(scene, camera);
    frames++;
    if (frames === 2 && firstFrameCb) firstFrameCb();

    if (anchorsCb) {
      rig.getWorldPosition(c);
      c.applyMatrix4(camera.matrixWorldInverse);
      const centerDepth = c.z;
      wedges.forEach((wd, i) => {
        v.copy(wd.anchor);
        wd.mesh.localToWorld(v);
        const depth = v.clone().applyMatrix4(camera.matrixWorldInverse).z;
        v.project(camera);
        anchors[i].x = (v.x * 0.5 + 0.5) * w;
        anchors[i].y = (-v.y * 0.5 + 0.5) * h;
        anchors[i].front = depth > centerDepth - 0.05;
      });
      anchorsCb(anchors, { rot: spin.rotation.y, explode: ex });
    }
  }
  raf = requestAnimationFrame(frame);

  return {
    start() { if (st.introStart < 0) st.introStart = performance.now(); },
    setProgress(p: number) { st.progress = p; },
    setActive(i: number) { st.active = i; },
    setPointer(x: number, y: number) { st.tx = x; st.ty = y; },
    setLayout(l: { x: number; y: number; s: number; ey?: number }) { st.layout = { ey: 0, ...l }; },
    setVisible(b: boolean) { st.visible = b; if (b) last = performance.now(); },
    setTheme,
    resize(width: number, height: number) {
      w = width; h = height;
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(1, height);
      camera.updateProjectionMatrix();
    },
    onAnchors(cb: (a: Anchor[], info: CoreInfo) => void) { anchorsCb = cb; },
    onFirstFrame(cb: () => void) { firstFrameCb = cb; },
    dispose() {
      cancelAnimationFrame(raf);
      wedges.forEach((wd) => { wd.geometry.dispose(); wd.mat.dispose(); });
      base.dispose();
      ring.geometry.dispose(); ring2.geometry.dispose(); ringMat.dispose();
      vLine.dispose(); hLine.dispose(); lineMat.dispose();
      dustGeo.dispose(); dustMat.dispose(); sprite.dispose();
      halo.geometry.dispose(); haloMat.dispose(); haloTex.dispose();
      envTex.dispose();
      room.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose?.(); });
      renderer.dispose();
    },
  };
}
