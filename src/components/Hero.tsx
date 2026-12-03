"use client";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { disciplines } from "@/content/disciplines";
import type { Anchor, CoreApi, CoreInfo } from "./core/core";
import { Scramble } from "./Scramble";
import { Logo } from "./Logo";

const theme = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");
const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;
const RM = "(prefers-reduced-motion: reduce)";
const subRM = (cb: () => void) => { const m = window.matchMedia(RM); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };

/**
 * Hero = the core. Pinned for ~2.4 screens: the headline clears, the crystal opens
 * into an exploded "system view" with a callout per discipline, then re-assembles.
 */
export function Hero() {
  const sec = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const labels = useRef<(HTMLDivElement | null)[]>([]);
  const lines = useRef<(SVGPolylineElement | null)[]>([]);
  const dots = useRef<(SVGRectElement | null)[]>([]);
  const rot = useRef<HTMLSpanElement>(null);
  const exp = useRef<HTMLSpanElement>(null);
  const fig = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(-1);
  const pinned = !useSyncExternalStore(subRM, () => window.matchMedia(RM).matches, () => false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia(RM).matches;
    const section = sec.current!, box = stage.current!, canvas = cv.current!;
    let core: CoreApi | null = null;
    let dead = false;
    let n = 0;
    const coreReady = () => window.dispatchEvent(new Event("nx:core-ready"));
    // hero facts count up once the intro starts
    const countUp = () => {
      if (reduced) return;
      const els = Array.from(box.querySelectorAll<HTMLElement>("[data-count]"));
      const t0 = performance.now() + 900;
      const tick = (t: number) => {
        const p = Math.min(1, Math.max(0, (t - t0) / 1300)), k = 1 - Math.pow(1 - p, 4);
        els.forEach((e) => { e.textContent = String(Math.round(Number(e.dataset.count) * k)).padStart(2, "0"); });
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const fallback = () => { box.dataset.fallback = "1"; coreReady(); };

    const layout = () => {
      if (!core) return;
      const w = box.clientWidth, h = box.clientHeight;
      core.resize(w, h);
      // camera: fov 30 at z 9 → half the visible width in world units
      const halfW = Math.tan((15 * Math.PI) / 180) * 9 * (w / h);
      core.setLayout(w < 768
        ? { x: 0, y: -1.15, s: Math.min(0.58, halfW * 0.48), ey: 1.1, k: 0.7 }
        : { x: halfW * 0.47, y: -0.05, s: Math.min(0.86, halfW * 0.32), dx: -halfW * 0.44 });
    };

    const place = (anchors: Anchor[], info: CoreInfo) => {
      const w = box.clientWidth;
      const vis = Math.min(1, Math.max(0, (info.explode - 0.3) * 2.2));
      anchors.forEach((a, i) => {
        const el = labels.current[i], ln = lines.current[i], dt = dots.current[i];
        if (!el || !ln || !dt) return;
        const lw = el.offsetWidth || 90;
        let dir = a.x >= w / 2 ? 1 : -1;
        if (dir > 0 && a.x + 80 + lw > w - 12) dir = -1;
        else if (dir < 0 && a.x - 80 - lw < 12) dir = 1;
        const up = i % 2 ? 1 : -1;
        const ex = a.x + dir * 28, ey = a.y + up * 28, lx = ex + dir * 44;
        ln.setAttribute("points", `${a.x.toFixed(1)},${a.y.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)} ${lx.toFixed(1)},${ey.toFixed(1)}`);
        dt.setAttribute("x", (a.x - 3).toFixed(1));
        dt.setAttribute("y", (a.y - 3).toFixed(1));
        const o = (vis * (a.front ? 1 : 0.32)).toFixed(3);
        ln.style.opacity = o;
        dt.style.opacity = o;
        el.style.opacity = o;
        el.style.transform = `translate3d(${(lx + dir * 8).toFixed(1)}px, ${ey.toFixed(1)}px, 0) translate(${dir > 0 ? "0%" : "-100%"}, -50%)`;
      });
      if ((n++ & 3) === 0) {
        const deg = (((info.rot * 180) / Math.PI) % 360 + 360) % 360;
        if (rot.current) rot.current.textContent = `${deg.toFixed(1).padStart(5, "0")}°`;
        if (exp.current) exp.current.textContent = `${String(Math.round(info.explode * 100)).padStart(3, "0")}%`;
        const s = info.explode > 0.5 ? "Dispersed" : "Assembled";
        if (fig.current && fig.current.textContent !== s) fig.current.textContent = s;
      }
    };

    const hasGL = (() => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; } })();
    if (!hasGL) fallback();
    else {
      import("./core/core").then(({ createCore }) => {
        if (dead) return;
        try {
          core = createCore(canvas, { theme: theme(), lowPower: window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4, reduced });
        } catch { fallback(); return; }
        layout();
        core.onAnchors(place);
        core.onFirstFrame(coreReady);
        const go = () => { core?.start(); countUp(); };
        if (document.documentElement.classList.contains("is-ready")) go();
        else window.addEventListener("nx:ready", go, { once: true });
      }).catch(fallback);
    }

    const mo = new MutationObserver(() => core?.setTheme(theme()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const onMove = (e: PointerEvent) => core?.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    window.addEventListener("pointermove", onMove, { passive: true });
    const io = new IntersectionObserver(([e]) => core?.setVisible(e.isIntersecting));
    io.observe(section);
    const ro = new ResizeObserver(layout);
    ro.observe(box);

    let last = -2;
    const ctx = gsap.context(() => {
      if (reduced) return;
      ScrollTrigger.create({
        trigger: section, start: "top top", end: "bottom bottom",
        onUpdate: (self) => {
          const p = self.progress;
          core?.setProgress(p);
          const a = p > 0.3 && p < 0.8 ? Math.min(4, Math.floor(((p - 0.3) / 0.5) * 5)) : -1;
          if (a !== last) { last = a; setActive(a); core?.setActive(a); }
        },
      });
      gsap.timeline({ scrollTrigger: { trigger: section, start: "top top", end: "bottom bottom", scrub: 0.6 } })
        .to(".hx-text", { y: -60, autoAlpha: 0, ease: "power1.in", duration: 0.13 }, 0.02)
        .to(".hx-intro", { autoAlpha: 0, y: 24, duration: 0.08 }, 0.02)
        .fromTo(".hx-sys", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.06 }, 0.26)
        .to(".hx-sys", { autoAlpha: 0, duration: 0.05 }, 0.82)
        .fromTo(".hx-out", { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.09 }, 0.87)
        .set({}, {}, 1);
    }, section);

    return () => {
      dead = true;
      ctx.revert();
      mo.disconnect(); io.disconnect(); ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      core?.dispose();
    };
  }, []);

  const cur = active >= 0 ? disciplines[active] : null;

  return (
    <section ref={sec} data-section="00 / Core" className="relative" style={{ height: pinned ? "340svh" : "100svh" }} aria-labelledby="hero-title">
      <h1 id="hero-title" className="sr-only">Ideas deserve better engineering.</h1>
      <ul className="sr-only">{disciplines.map((x) => <li key={x.k}>{x.k}: {x.t}</li>)}</ul>

      <div ref={stage} className="group/stage sticky top-0 h-[100svh] overflow-hidden">
        <canvas ref={cv} className="absolute inset-0 block h-full w-full [mask-image:linear-gradient(to_bottom,#000_76%,transparent)]" aria-hidden="true" />
        <Logo className="absolute left-1/2 top-1/2 hidden h-[44vmin] w-[44vmin] -translate-x-1/2 -translate-y-1/2 text-fg-3 group-data-[fallback=1]/stage:block" />

        {/* Exploded-view callouts (positions written every frame by the core) */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          {disciplines.map((x, i) => (
            <g key={x.k} className={`transition-colors duration-500 ${active === i ? "text-ice" : "text-fg-3"}`}>
              <polyline ref={(el) => { lines.current[i] = el; }} className="opacity-0" fill="none" stroke="currentColor" strokeWidth="1" />
              <rect ref={(el) => { dots.current[i] = el; }} className="opacity-0" width="6" height="6" fill="currentColor" />
            </g>
          ))}
        </svg>
        {disciplines.map((x, i) => (
          <div key={x.k} ref={(el) => { labels.current[i] = el; }} aria-hidden="true" className={`hud pointer-events-none absolute left-0 top-0 whitespace-nowrap opacity-0 transition-colors duration-500 ${active === i ? "text-ice" : "text-fg"}`}>
            <span className="text-fg-3">0{i + 1} </span>{x.k}
          </div>
        ))}

        {/* Live readouts */}
        <div aria-hidden="true" className="hud intro-fade wrap pointer-events-none absolute inset-x-0 top-[5.6rem] hidden justify-between text-fg-3 md:flex" style={d(1)}>
          <p>Fig.01 — Core<br /><span ref={fig} className="text-fg-2">Assembled</span></p>
          <p className="num text-right">Rot <span ref={rot} className="text-fg-2">000.0°</span><br />Disp <span ref={exp} className="text-fg-2">000%</span></p>
        </div>

        {/* Text column (left on desktop, top on mobile); the mark sits to the right / below */}
        <div className="hx-text wrap absolute inset-x-0 top-[12%] md:bottom-0 md:top-0 md:flex md:items-center">
          <div className="md:max-w-[47%] md:pt-6">
            <p className="hud intro-fade text-fg-3" style={d(0.1)}>Engineering studio — software · security · AI · cloud · design</p>
            <p aria-hidden="true" className="t-hero mt-6">
              <span className="intro-ln"><span style={d(0.05)}>Ideas deserve</span></span>
              <span className="intro-ln"><span style={d(0.14)}>better</span></span>
              <span className="intro-ln"><span style={d(0.23)}>engineering<span className="text-ice">.</span></span></span>
            </p>
            <div className="intro-fade" style={d(0.75)}>
              <p className="t-body mt-7 max-w-[30rem]">Five engineers and designers working as one team. We build software, secure it, automate it and ship it.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact/" className="hb hb-ice">Start a project <span className="arr">→</span></Link>
                <Link href="/services/" className="hb">Capabilities</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Fact row (after Katana's hero stats) — only things that are true today */}
        <div className="hx-intro intro-fade wrap pointer-events-none absolute inset-x-0 bottom-8 hidden md:block" style={d(1.1)}>
          <dl className="grid grid-cols-4 border-t border-rule pt-6">
            {[["05", "Specialists"], ["08", "Disciplines"], ["06", "Step process"], ["01", "Team · no hand-offs"]].map(([n, l]) => (
              <div key={l}>
                <dt className="hud text-fg-3">{l}</dt>
                <dd className="num mt-2 text-[clamp(1.8rem,2.6vw,2.6rem)] font-normal leading-none tracking-[-0.04em]" data-count={n}>{n}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* System view caption */}
        <div aria-hidden="true" className="hx-sys wrap invisible absolute inset-x-0 bottom-16 md:bottom-14">
          <div className="max-w-[26rem]">
            <p className="hud num text-fg-3">System view — {cur ? `0${active + 1}` : "—"} / 05</p>
            <p className="t-h2 mt-3 text-ice">{cur ? <Scramble key={cur.k} text={cur.k} /> : " "}</p>
            <p className="t-body mt-3 min-h-[5.2em]">{cur?.t}</p>
            <ol className="mt-5 flex gap-1.5">
              {disciplines.map((x, i) => <li key={x.k} className={`h-[2px] w-9 transition-colors duration-500 ${i <= active ? "bg-ice" : "bg-rule-2"}`} />)}
            </ol>
          </div>
        </div>

        {/* Outro bookends the opening headline */}
        <div aria-hidden="true" className="hx-out wrap invisible pointer-events-none absolute inset-x-0 top-[14%] md:bottom-0 md:top-0 md:flex md:items-center">
          <p className="t-hero">Five disciplines.<br /><span className="text-fg-3">One core<span className="text-ice">.</span></span></p>
        </div>
      </div>
    </section>
  );
}
