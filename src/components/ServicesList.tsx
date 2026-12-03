"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { services } from "@/content/services";
import { Glyph } from "./Glyph";

/**
 * Capabilities index. Oversized rows; on fine pointers a "spec card" with the
 * service's schematic follows the cursor (and replaces it).
 */
export function ServicesList() {
  const [active, setActive] = useState<number | null>(null);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = card.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.set(el, { xPercent: -50, yPercent: -50 });
    const x = gsap.quickTo(el, "x", { duration: 0.55, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.55, ease: "power3.out" });
    const r = gsap.quickTo(el, "rotation", { duration: 0.8, ease: "power3.out" });
    let lx = 0;
    const move = (e: PointerEvent) => { x(e.clientX); y(e.clientY); r(Math.max(-8, Math.min(8, (e.clientX - lx) * 0.4))); lx = e.clientX; };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const s = services[active ?? 0];
  const i = active ?? 0;

  return (
    <div onPointerLeave={() => setActive(null)}>
      <ul className="border-t border-rule">
        {services.map((sv, k) => (
          <li key={sv.slug} className="border-b border-rule">
            <Link
              href={`/services/${sv.slug}/`}
              data-cursor="hide"
              onPointerEnter={() => setActive(k)}
              onFocus={() => setActive(k)}
              onBlur={() => setActive(null)}
              className="row relative isolate grid grid-cols-12 items-center gap-x-[var(--gutter)] py-6 md:py-8"
            >
              <span className="row-fill" aria-hidden="true" />
              <span className="hud num col-span-2 text-fg-3 md:col-span-1">{String(k + 1).padStart(2, "0")}</span>
              <span className="row-t col-span-9 md:col-span-7">
                <span className="t-row block">{sv.title}</span>
                <span className="t-body mt-2 block md:hidden">{sv.short}</span>
              </span>
              <span className="hud col-span-3 hidden text-fg-3 md:block">{sv.stack.slice(0, 3).join(" · ")}</span>
              <span className="row-a col-span-1 justify-self-end text-2xl font-light md:text-3xl" aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>

      <div
        ref={card}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[65] hidden w-[16.5rem] transition-[opacity,scale] duration-500 [@media(hover:hover)_and_(pointer:fine)]:block ${active === null ? "scale-90 opacity-0" : "scale-100 opacity-100"}`}
      >
        <div className="overflow-hidden rounded-[1.2rem] border border-rule bg-bg-2/95 p-3.5 backdrop-blur-md">
          <div className="hud flex justify-between text-fg-3"><span>Spec {String(i + 1).padStart(2, "0")}/08</span><span>{s.what.length} scopes</span></div>
          <div className="relative my-3 grid aspect-[4/3] place-items-center overflow-hidden border border-rule text-fg">
            <Glyph index={i} className="h-28 w-28" />
            <span className="scanline scan-on" />
          </div>
          <p className="hud text-fg-2">{s.title}</p>
          <p className="hud mt-1 text-fg-3">→ {s.deliverables[0]}</p>
        </div>
      </div>
    </div>
  );
}
