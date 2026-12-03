import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { MARK } from "@/content/mark";

/**
 * The NEXORA mark in glass: the five parts of the segmented "N" (one per discipline),
 * extruded and bevelled. Imperative three.js, no React. The hero drives it with
 * scroll progress, pointer and theme.
 *
 *  progress 0.00 → 0.10  assembled logo, gently turning
 *  progress 0.10 → 0.36  exploded view: parts separate in depth (engineering diagram)
 *  progress 0.80 → 0.95  re-assembles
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
  dark: { bg: "#05070d", line: "#121827", ring: "#33436a", dust: "#a9c4ff", atten: "#b4c8ff", glow: "#5f8bff", exposure: 1.2, dustOpacity: 0.5, additive: true, halo: ["#22305c", "#0f162c", "#05070d"] },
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
    color: 0xffffff, metalness: 0, roughness: 0.06,
    transmission: 1, thickness: 0.9, ior: 1.45, dispersion: 6,
    clearcoat: 1, clearcoatRoughness: 0.04, specularIntensity: 1, envMapIntensity: 1.9,
    attenuationDistance: 1.6, emissiveIntensity: 0,
  });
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
    const target = smooth(0.1, 0.36, p) * (1 - smooth(0.8, 0.95, p));
    st.explode = opts.reduced ? target : damp(st.explode, target, 5, dt);
    const ex = st.explode;

    st.px = damp(st.px, st.tx, 2.5, dt);
    st.py = damp(st.py, st.ty, 2.5, dt);

    // A flat mark should never go edge-on: oscillate instead of spinning, turn to 3/4 for the exploded view.
    const sway = opts.reduced ? 0 : Math.sin(time * 0.45) * 0.32;
    spin.rotation.y = sway * (1 - ex) - 0.72 * ex + p * 0.25;
    rig.rotation.set(0.06 + st.py * 0.14 + ex * 0.22, st.px * 0.26, 0);
    const L = st.layout;
    rig.position.set(L.x + L.dx * ex, L.y + L.ey * ex + (opts.reduced ? 0 : Math.sin(time * 0.7) * 0.04), 0);
    rig.scale.setScalar(L.s * (0.7 + 0.3 * ia));

    parts.forEach((pt, i) => {
      const fly = 1 - ia;
      // exploded view: parts fan out in depth and slightly sideways, like an assembly diagram
      pt.mesh.position.set(
        pt.centroid.x + pt.k * ex * 0.42 + pt.k * fly * 1.4,
        pt.centroid.y + (i % 2 ? 0.12 : -0.12) * ex + fly * (i % 2 ? 1.6 : -1.6),
        pt.centroid.z + pt.k * ex * 1.05 + fly * (2.5 + i * 0.4),
      );
      pt.mesh.rotation.set(fly * (i % 2 ? 1.2 : -1.2), fly * 0.9 + pt.k * ex * 0.06, fly * pt.k * 0.4);
      pt.mat.emissiveIntensity = damp(pt.mat.emissiveIntensity, st.active === i ? 0.5 : 0, 5, dt);
    });

    ring.rotation.z += opts.reduced ? 0 : dt * 0.05;
    camera.position.z = 9 + ex * 1.2;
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
      anchorsCb(anchors, { rot: spin.rotation.y, explode: ex });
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
