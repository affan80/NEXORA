"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const nodes = [
  { label: "Build", a: -90 },
  { label: "Secure", a: -18 },
  { label: "Automate", a: 54 },
  { label: "Ship", a: 126 },
  { label: "Design", a: 198 },
];
const R = 195;
const pos = (a: number, r = R) => [300 + r * Math.cos((a * Math.PI) / 180), 300 + r * Math.sin((a * Math.PI) / 180)] as const;

/** Five disciplines orbiting one core. Pure SVG + GSAP; pointer parallax on fine pointers only. */
export function HeroVisual({ className = "" }: { className?: string }) {
  const root = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (!reduce) {
        gsap.from(".hv-line", { strokeDashoffset: 260, strokeDasharray: 260, duration: 1.6, ease: "power3.out", stagger: 0.12, delay: 0.9 });
        gsap.from(".hv-node", { scale: 0, transformOrigin: "50% 50%", duration: 0.9, ease: "back.out(2)", stagger: 0.1, delay: 1 });
        gsap.from(".hv-core", { scale: 0, transformOrigin: "50% 50%", duration: 1.2, ease: "expo.out", delay: 0.7 });
      }
    }, el);

    let off = () => {};
    if (!reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      gsap.set(el, { transformPerspective: 900 });
      const rx = gsap.quickTo(el, "rotationY", { duration: 1, ease: "power3.out" });
      const ry = gsap.quickTo(el, "rotationX", { duration: 1, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        rx((e.clientX / window.innerWidth - 0.5) * 14);
        ry(-(e.clientY / window.innerHeight - 0.5) * 14);
      };
      window.addEventListener("pointermove", move);
      off = () => window.removeEventListener("pointermove", move);
    }
    return () => { off(); ctx.revert(); };
  }, []);

  return (
    <svg ref={root} viewBox="0 0 600 600" role="img" aria-label="Five disciplines orbiting a single core: build, secure, automate, ship and design" className={className}>
      <g className="orbit-r" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="300" cy="300" r="280" strokeDasharray="2 10" opacity="0.5" />
        <circle cx="300" cy="300" r="240" opacity="0.18" />
      </g>
      <g className="orbit">
        <circle cx="300" cy="300" r={R} fill="none" stroke="currentColor" strokeWidth="1" opacity="0.35" />
        {nodes.map((n, i) => {
          const [x, y] = pos(n.a);
          return <line key={i} className="hv-line" x1="300" y1="300" x2={x} y2={y} stroke="currentColor" strokeWidth="1.25" opacity="0.7" />;
        })}
        {nodes.map((n, i) => {
          const [x, y] = pos(n.a);
          return (
            <g key={n.label} className="hv-node" transform={`translate(${x} ${y})`}>
              <circle r="34" fill={i === 0 ? "var(--ember)" : "var(--paper)"} stroke="currentColor" strokeWidth="1.5" />
              <text textAnchor="middle" y="4" fontSize="12" fontFamily="var(--f-mono)" fill="currentColor" letterSpacing="0.5" transform={`rotate(0)`}>{n.label.toUpperCase()}</text>
            </g>
          );
        })}
      </g>
      <g className="hv-core">
        <circle className="pulse" cx="300" cy="300" r="62" fill="var(--ember)" />
        <circle cx="300" cy="300" r="62" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <text x="300" y="306" textAnchor="middle" fontSize="20" fontWeight="800" fontFamily="var(--f-display)" fill="var(--on-accent)" letterSpacing="-0.5">5→1</text>
      </g>
    </svg>
  );
}
