"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { services } from "@/content/services";
import { Glyph } from "./Glyph";
import { Reveal } from "./Reveal";

/** Numbered oversized list. On fine pointers a glyph preview follows the cursor. */
export function ServicesList() {
  const [active, setActive] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const prev = useRef<HTMLDivElement>(null);
  const fine = useRef(false);

  useEffect(() => {
    fine.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine.current || !prev.current) return;
    const x = gsap.quickTo(prev.current, "x", { duration: 0.6, ease: "power3.out" });
    const y = gsap.quickTo(prev.current, "y", { duration: 0.6, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      const r = box.current?.getBoundingClientRect();
      if (r) { x(e.clientX - r.left + 28); y(e.clientY - r.top - 120); }
    };
    const el = box.current;
    el?.addEventListener("pointermove", move);
    return () => el?.removeEventListener("pointermove", move);
  }, []);

  return (
    <div ref={box} className="relative" onPointerLeave={() => setActive(null)}>
      <ul>
        {services.map((s, i) => (
          <li key={s.slug} className="border-t border-ink/80 last:border-b">
            <Reveal delay={i * 0.04}>
              <Link
                href={`/services/${s.slug}/`}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className={`group flex items-center justify-between gap-4 py-5 transition-all duration-500 md:py-7 ${active !== null && active !== i ? "opacity-30" : ""}`}
              >
                <span className="flex min-w-0 items-baseline gap-4 md:gap-10">
                  <span className="mono w-7 shrink-0 md:w-10">{String(i + 1).padStart(2, "0")}</span>
                  <span className="min-w-0">
                    <span className="display block text-[clamp(1.55rem,3.6vw,3.25rem)] transition-transform duration-500 group-hover:translate-x-4 group-focus-visible:translate-x-4">{s.title}</span>
                    <span className="mt-2 block max-w-xl text-base font-medium text-ink/70 md:hidden">{s.short}</span>
                  </span>
                </span>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ink text-xl transition-all duration-500 group-hover:rotate-[-45deg] group-hover:bg-ember group-hover:text-paper md:h-16 md:w-16">→</span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
      <div
        ref={prev}
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 z-10 hidden h-60 w-60 place-items-center rounded-2xl bg-ember on-ember shadow-2xl transition-[opacity,scale] duration-500 [@media(hover:hover)_and_(pointer:fine)]:grid ${active === null ? "scale-75 opacity-0" : "scale-100 opacity-100"}`}
      >
        <Glyph index={active ?? 0} className="h-44 w-44" />
      </div>
    </div>
  );
}
