"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * Instrument cursor: dot + trailing ring (difference blend, readable on both themes).
 * Grows on interactive elements, shows a label for [data-cursor="..."], hides over
 * [data-cursor="hide"] and text fields. Fine pointers only; native cursor otherwise.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const lab = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const d = dot.current!, r = ring.current!;
    document.documentElement.classList.add("has-cursor");
    gsap.set([d, r], { x: -100, y: -100 });
    const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power3.out" }), dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power3.out" });
    const rx = gsap.quickTo(r, "x", { duration: 0.5, ease: "power3.out" }), ry = gsap.quickTo(r, "y", { duration: 0.5, ease: "power3.out" });

    const set = (s: string, text = "") => {
      if (r.dataset.s !== s) { r.dataset.s = s; d.dataset.s = s === "hide" ? "hide" : ""; }
      if (lab.current && lab.current.textContent !== text) lab.current.textContent = text;
    };
    const move = (e: PointerEvent) => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const c = t?.closest?.("[data-cursor]") as HTMLElement | null;
      if (c) { const v = c.dataset.cursor!; return v === "hide" ? set("hide") : set("label", v); }
      if (t?.closest?.("input, textarea, select")) return set("hide");
      if (t?.closest?.("a, button, label, [role='button'], summary")) return set("link");
      set("");
    };
    const down = () => { r.dataset.down = "1"; };
    const up = () => { r.dataset.down = ""; };
    const leave = () => set("hide");
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.addEventListener("pointerleave", leave);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div ref={ring} className="cur cur-ring"><span ref={lab} /></div>
      <div ref={dot} className="cur cur-dot" />
    </div>
  );
}
