"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Isometric blueprint of five blocks (four around one core). Wireframe draws in, then the faces light up. */
const U = 78, CX = 350, CY = 318;
const iso = (x: number, y: number, z: number) => [CX + (x - y) * 0.866 * U, CY + (x + y) * 0.5 * U - z * U] as const;
const pt = (p: readonly [number, number]) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
const boxes = [
  { x: 0.15, y: 1.45, h: 1.6, n: "DESIGN" }, { x: 1.45, y: 0.15, h: 1.9, n: "AUTOMATE" },
  { x: 1.5, y: 1.5, h: 2.6, n: "BUILD" },
  { x: 0.4, y: 3.0, h: 1.3, n: "SECURE" }, { x: 3.0, y: 0.4, h: 1.0, n: "SHIP" },
].sort((a, b) => a.x + a.y - (b.x + b.y));
const W = 0.9;

export function Blueprint({ className = "" }: { className?: string }) {
  const root = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (reduce) { gsap.set(".bp-top", { fillOpacity: 0.16 }); gsap.set(".bp-l", { fillOpacity: 0.3 }); gsap.set(".bp-r", { fillOpacity: 0.46 }); return; }
      gsap.set(".bp-edge", { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.timeline({ delay: 0.5 })
        .to(".bp-grid", { strokeDashoffset: 0, duration: 1.4, stagger: 0.03, ease: "power2.out" })
        .to(".bp-edge", { strokeDashoffset: 0, duration: 1.5, stagger: 0.025, ease: "power3.inOut" }, "-=0.9")
        .to(".bp-top", { fillOpacity: 0.16, duration: 1.2, stagger: 0.12 }, "-=0.2")
        .to(".bp-l", { fillOpacity: 0.3, duration: 1.2, stagger: 0.12 }, "<")
        .to(".bp-r", { fillOpacity: 0.46, duration: 1.2, stagger: 0.12 }, "<")
        .from(".bp-tag", { opacity: 0, y: 6, duration: 0.8, stagger: 0.1 }, "-=0.8");
      gsap.set(".bp-grid", { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.to(el, { yPercent: -8, scale: 1.06, ease: "none", scrollTrigger: { trigger: el, start: "top 30%", end: "bottom top", scrub: true } });
    }, el);
    let off = () => {};
    if (!reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      gsap.set(el, { transformPerspective: 1200 });
      const rx = gsap.quickTo(el, "rotationY", { duration: 1.2, ease: "power3.out" });
      const ry = gsap.quickTo(el, "rotationX", { duration: 1.2, ease: "power3.out" });
      const mv = (e: PointerEvent) => { rx((e.clientX / innerWidth - 0.5) * 10); ry(-(e.clientY / innerHeight - 0.5) * 8); };
      window.addEventListener("pointermove", mv);
      off = () => window.removeEventListener("pointermove", mv);
    }
    return () => { off(); ctx.revert(); };
  }, []);

  const gridLines = [];
  for (let i = -1; i <= 4; i++) {
    gridLines.push(<polyline key={`a${i}`} className="bp-grid" pathLength={1} points={`${pt(iso(i, -1, 0))} ${pt(iso(i, 4, 0))}`} />);
    gridLines.push(<polyline key={`b${i}`} className="bp-grid" pathLength={1} points={`${pt(iso(-1, i, 0))} ${pt(iso(4, i, 0))}`} />);
  }

  return (
    <svg ref={root} viewBox="0 0 700 600" role="img" aria-label="Isometric blueprint: five blocks, four surrounding one tall core, representing five disciplines working as one" className={className}>
      <g fill="none" stroke="currentColor" strokeWidth="0.7" opacity="0.28">{gridLines}</g>
      <g className="bp-glow" strokeLinejoin="round" strokeLinecap="round" stroke="currentColor" strokeWidth="1.3">
        {boxes.map((b) => {
          const { x, y, h } = b;
          const a = iso(x, y, 0), bb = iso(x + W, y, 0), c = iso(x + W, y + W, 0), d = iso(x, y + W, 0);
          const A = iso(x, y, h), B = iso(x + W, y, h), C = iso(x + W, y + W, h), D = iso(x, y + W, h);
          const label = iso(x + W / 2, y + W / 2, h);
          return (
            <g key={b.n}>
              <polygon className="bp-edge bp-l" pathLength={1} fill="currentColor" fillOpacity={0} points={[D, C, c, d].map(pt).join(" ")} />
              <polygon className="bp-edge bp-r" pathLength={1} fill="currentColor" fillOpacity={0} points={[C, B, bb, c].map(pt).join(" ")} />
              <polygon className="bp-edge bp-top" pathLength={1} fill="currentColor" fillOpacity={0} points={[A, B, C, D].map(pt).join(" ")} />
              <polyline className="bp-edge" pathLength={1} fill="none" points={`${pt(a)} ${pt(A)}`} opacity="0.5" />
              <text className="bp-tag" x={label[0]} y={label[1] - 16} textAnchor="middle" fontSize="9" letterSpacing="2" fill="currentColor" stroke="none" fontFamily="var(--f-mono)">{b.n}</text>
              <circle className="bp-tag" cx={label[0]} cy={label[1]} r="2.2" fill="currentColor" stroke="none" />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
