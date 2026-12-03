"use client";
import { useEffect, useRef } from "react";

const CH = "▮▯/\\+·:#01<>";
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Decode `text` into `el` character by character. Returns a cancel function. */
export function scrambleTo(el: HTMLElement, text: string, duration = 700, delay = 0) {
  if (reduced()) { el.textContent = text; return () => {}; }
  let raf = 0, t0 = 0;
  const tick = (t: number) => {
    if (!t0) t0 = t;
    const p = Math.min(1, Math.max(0, (t - t0 - delay) / duration));
    let out = "";
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      out += c === " " || i < p * text.length ? c : CH[(Math.random() * CH.length) | 0];
    }
    el.textContent = out;
    if (p < 1) raf = requestAnimationFrame(tick);
    else el.textContent = text;
  };
  raf = requestAnimationFrame(tick);
  return () => { cancelAnimationFrame(raf); el.textContent = text; };
}

/**
 * Glitch-decode text (igloo-style HUD). Server renders the final text, so it is
 * always readable without JS. `on`: decode on mount, when scrolled into view, or after the boot sequence.
 */
export function Scramble({ text, delay = 0, className = "", on = "mount" }: { text: string; delay?: number; className?: string; on?: "mount" | "view" | "ready" }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancel = () => {};
    const run = () => { cancel = scrambleTo(el, text, 600 + text.length * 14, delay * 1000); };
    if (on === "mount") run();
    else if (on === "ready") {
      if (document.documentElement.classList.contains("is-ready")) run();
      else window.addEventListener("nx:ready", run, { once: true });
    } else {
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { run(); io.disconnect(); } }, { threshold: 0.6 });
      io.observe(el);
      return () => { io.disconnect(); cancel(); };
    }
    return () => { window.removeEventListener("nx:ready", run); cancel(); };
  }, [text, delay, on]);
  return <span ref={ref} className={className}>{text}</span>;
}

/** Text that re-decodes whenever its link/button is hovered or focused. */
export function HoverScramble({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const host = (el.closest("a,button") as HTMLElement | null) ?? el;
    let cancel = () => {};
    const run = () => { cancel(); cancel = scrambleTo(el, text, 420); };
    host.addEventListener("pointerenter", run);
    host.addEventListener("focus", run);
    return () => { host.removeEventListener("pointerenter", run); host.removeEventListener("focus", run); cancel(); };
  }, [text]);
  return <span ref={ref} className={className}>{text}</span>;
}
