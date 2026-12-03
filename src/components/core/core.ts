import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { MARK } from "@/content/mark";

/**
 * The NEXORA mark in glass: the five parts of the segmented "N" (one per discipline),
 * extruded and bevelled. Imperative three.js, no React. The hero drives it with
 * scroll progress, pointer and theme.
 *
 *  progress 0.00 → 0.10  dispersed: five crystal parts float freely in space
 *  progress 0.10 → 0.50  they fly in one by one and lock into the N ("five disciplines → one core")
 *  progress 0.50 → 1.00  assembled mark; callouts label each part
 */

export type Theme = "dark" | "light";
export type Anchor = { x: number; y: number; front: boolean };
export type CoreInfo = { rot: number; explode: number };
export type CoreOptions = { theme: Theme; lowPower: boolean; reduced: boolean };
export type Layout = { x: number; y: number; s: number; ey?: number; dx?: number };
export type CoreApi = ReturnType<typeof createCore>;

const SIZE = 2.7; // world units across the mark
const DEPTH = 0.62; // extrusion depth

const PALETTE = {
  dark: { bg: "#05070d", line: "#121827", ring: "#33436a", dust: "#a9c4ff", atten: "#c3d3ff", glow: "#5f8bff", exposure: 1.35, dustOpacity: 0.5, additive: true, halo: ["#2c3f7a", "#121a36", "#05070d"] },
  light: { bg: "#eef0f4", line: "#dbdfe7", ring: "#97a6c6", dust: "#3a5fb8", atten: "#8aa8ee", glow: "#2d63f0", exposure: 0.95, dustOpacity: 0.4, additive: false, halo: ["#ffffff", "#f7f8fb", "#eef0f4"] },
} as const;

/** One extruded, bevelled part of the mark, centred on its own centroid. */
function buildPart(i: number) {
  const k = SIZE / 100;
  const pts = MARK[i].map(([x, y]) => new THREE.Vector2(x * k - SIZE / 2, SIZE / 2 - y * k)); // y up, centred
  const shape = new THREE.Shape(pts);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: DEPTH, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.022, bevelSegments: 3, curveSegments: 1,
  });
  geometry.translate(0, 0, -DEPTH / 2);
  geometry.computeBoundingBox();
  const centroid = new THREE.Vector3();
  geometry.boundingBox!.getCenter(centroid);
  geometry.translate(-centroid.x, -centroid.y, -centroid.z);
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  // callout anchor: the top-right front corner of this part (local, already centred)
  const bb = geometry.boundingBox!;
  const anchor = new THREE.Vector3(bb.max.x, bb.max.y, bb.max.z);
  return { geometry, centroid, anchor };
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
  const spin = new THREE.Group(); // turntable
  rig.add(spin);
  scene.add(rig);

  // ── The mark ───────────────────────────────────────────────────────────
  const base = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, metalness: 0, roughness: 0.16, // lightly frosted: the backlight blooms through the blocks
    transmission: 1, thickness: 1.6, ior: 1.6, dispersion: 9,
    iridescence: 0.35, iridescenceIOR: 1.3, iridescenceThicknessRange: [180, 520],
    clearcoat: 1, clearcoatRoughness: 0.03, specularIntensity: 1, envMapIntensity: 2.4,
    attenuationDistance: 2.2, emissiveIntensity: 0, flatShading: true,
  });
  const SCATTER: ReadonlyArray<{ p: [number, number, number]; r: [number, number, number] }> = [
    { p: [-1.7, 1.45, 0.9], r: [0.7, 0.9, 1.1] },
    { p: [1.15, 1.75, -1.0], r: [-0.9, 0.5, 0.6] },
    { p: [-1.05, -1.6, 1.3], r: [1.2, -0.7, -0.5] },
    { p: [1.05, -1.05, 0.5], r: [-0.6, 1.25, 0.85] },
    { p: [2.75, 0.1, -0.9], r: [0.35, -0.95, 1.35] },
  ];
  const parts = MARK.map((_, i) => {
    const p = buildPart(i);
    const mat = base.clone();
    const mesh = new THREE.Mesh(p.geometry, mat);
    mesh.position.copy(p.centroid);
    spin.add(mesh);
    return { ...p, mesh, mat, k: i - 2 };
  });

  // ── Orbit ring ─────────────────────────────────────────────────────────
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.005, 6, 360), ringMat);
  ring.rotation.x = Math.PI / 2 - 0.26;
  // ring kept out of the composition: the mark reads cleaner on its own

  // ── Measurement grid behind (bent by the glass) ────────────────────────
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

  // ── Backlight halo (opaque so the glass can refract it; edge == background) ──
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

  // ── Dust ───────────────────────────────────────────────────────────────
  const dustCount = opts.lowPower ? 240 : 600;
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
  const dustMat = new THREE.PointsMaterial({ size: 0.05, map: sprite, transparent: true, depthWrite: false, sizeAttenuation: true });
  const dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  // ── Light ──────────────────────────────────────────────────────────────
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(3, 5, 4);
  const rim = new THREE.DirectionalLight(0x9db8ff, 2.4);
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
    for (const part of parts) { part.mat.attenuationColor.set(p.atten); part.mat.emissive.set(p.glow); }
    rim.color.set(t === "dark" ? 0x9db8ff : 0x7f9fe0);
    paintHalo(p.halo[0], p.halo[1], p.halo[2]);
    renderer.toneMappingExposure = p.exposure;
  }
  setTheme(opts.theme);

  // ── State & loop ───────────────────────────────────────────────────────
  const st = {
    progress: 0, explode: 0, active: -1, introStart: -1, intro: opts.reduced ? 1 : 0,
    px: 0, py: 0, tx: 0, ty: 0, visible: true,
    layout: { x: 0, y: 0, s: 1, ey: 0, dx: 0 } as Required<Layout>,
  };
  let w = 1, h = 1, raf = 0, last = performance.now(), time = 0, frames = 0;
  let anchorsCb: ((a: Anchor[], info: CoreInfo) => void) | null = null;
  let firstFrameCb: (() => void) | null = null;
  const anchors: Anchor[] = parts.map(() => ({ x: 0, y: 0, front: true }));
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
    const target = opts.reduced ? 1 : smooth(0.08, 0.46, p);
    st.explode = opts.reduced ? 1 : damp(st.explode, target, 4, dt); // here: assembly amount 0 → 1
    const ex = st.explode;

    st.px = damp(st.px, st.tx, 2.5, dt);
    st.py = damp(st.py, st.ty, 2.5, dt);

    // Assembled mark sways gently (never edge-on); while dispersed the whole field drifts.
    const wob = opts.reduced ? 0 : 1;
    const sway = Math.sin(time * 0.45) * 0.3 * wob;
    spin.rotation.y = sway * ex + (1 - ex) * Math.sin(time * 0.12) * 0.25 * wob;
    rig.rotation.set(0.05 + st.py * 0.14, st.px * 0.26, 0);
    const L = st.layout;
    rig.position.set(L.x + L.dx * ex, L.y + L.ey * ex + Math.sin(time * 0.7) * 0.04 * wob, 0);
    rig.scale.setScalar(L.s * (0.8 + 0.2 * ia));

    parts.forEach((pt, i) => {
      const sc = SCATTER[i];
      const fly = 1 - ia; // load intro: parts drift in from deep space
      // staggered arrival: each part locks in slightly after the previous one
      const a = opts.reduced ? 1 : smooth(i * 0.08, 0.6 + i * 0.08, ex);
      const free = 1 - a;
      const fx = sc.p[0] + Math.sin(time * 0.33 + i * 1.7) * 0.14 * wob - st.px * sc.p[2] * 0.22;
      const fy = sc.p[1] + Math.sin(time * 0.47 + i * 0.9) * 0.2 * wob + st.py * sc.p[2] * 0.14;
      const fz = sc.p[2] - fly * (7 + i * 1.5);
      pt.mesh.position.set(
        pt.centroid.x * a + fx * free,
        pt.centroid.y * a + fy * free,
        pt.centroid.z * a + fz * free,
      );
      pt.mesh.rotation.set(
        (sc.r[0] + Math.sin(time * 0.29 + i) * 0.5 * wob) * free,
        (sc.r[1] + Math.sin(time * 0.23 + i * 2.1) * 0.6 * wob) * free,
        (sc.r[2] + Math.sin(time * 0.19 + i * 0.7) * 0.4 * wob) * free,
      );
      pt.mat.emissiveIntensity = damp(pt.mat.emissiveIntensity, st.active === i ? 0.45 : 0, 5, dt);
    });

    ring.rotation.z += opts.reduced ? 0 : dt * 0.05;
    camera.position.z = 9;
    dust.rotation.y += opts.reduced ? 0 : dt * 0.018;
    dust.position.y = Math.sin(time * 0.18) * 0.12;
    backdrop.position.x = -st.px * 0.3;
    backdrop.position.y = st.py * 0.15;
    halo.position.x = rig.position.x * 0.7 - st.px * 0.15;
    halo.position.y = rig.position.y * 0.7;

    renderer.render(scene, camera);
    frames++;
    if (frames === 2 && firstFrameCb) firstFrameCb();

    if (anchorsCb) {
      rig.getWorldPosition(c);
      c.applyMatrix4(camera.matrixWorldInverse);
      const centerDepth = c.z;
      parts.forEach((pt, i) => {
        v.copy(pt.anchor);
        pt.mesh.localToWorld(v);
        const depth = v.clone().applyMatrix4(camera.matrixWorldInverse).z;
        v.project(camera);
        anchors[i].x = (v.x * 0.5 + 0.5) * w;
        anchors[i].y = (-v.y * 0.5 + 0.5) * h;
        anchors[i].front = depth > centerDepth - 0.9;
      });
      anchorsCb(anchors, { rot: spin.rotation.y, explode: ex * (1 - smooth(0.82, 0.9, p)) });
    }
  }
  raf = requestAnimationFrame(frame);

  return {
    start() { if (st.introStart < 0) st.introStart = performance.now(); },
    setProgress(p: number) { st.progress = p; },
    setActive(i: number) { st.active = i; },
    setPointer(x: number, y: number) { st.tx = x; st.ty = y; },
    setLayout(l: Layout) { st.layout = { ey: 0, dx: 0, ...l }; },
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
      parts.forEach((pt) => { pt.geometry.dispose(); pt.mat.dispose(); });
      base.dispose();
      ring.geometry.dispose(); ringMat.dispose();
      vLine.dispose(); hLine.dispose(); lineMat.dispose();
      halo.geometry.dispose(); haloMat.dispose(); haloTex.dispose();
      dustGeo.dispose(); dustMat.dispose(); sprite.dispose();
      envTex.dispose();
      room.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose?.(); });
      renderer.dispose();
    },
  };
}
