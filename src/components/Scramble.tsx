"use client";
import { useEffect, useRef } from "react";

const CH = "01▮▯/\\+·:#";

/** Glitch-decode text on mount (hero HUD feel). Renders final text on the server and when motion is reduced. */
export function Scramble({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, t0 = 0;
    const dur = 900 + text.length * 14;
    const tick = (t: number) => {
      if (!t0) t0 = t;
      const p = Math.min(1, Math.max(0, (t - t0 - delay * 1000) / dur));
      el.textContent = text.split("").map((c, i) => (c === " " || i < p * text.length ? c : CH[(Math.random() * CH.length) | 0])).join("");
      if (p < 1) raf = requestAnimationFrame(tick); else el.textContent = text;
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); el.textContent = text; };
  }, [text, delay]);
  return <span ref={ref} className={className} aria-label={text}>{text}</span>;
}
