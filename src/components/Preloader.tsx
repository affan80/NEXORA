"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { disciplines } from "@/content/disciplines";
import { Logo } from "./Logo";

const ready = () => {
  document.documentElement.classList.add("is-ready");
  window.dispatchEvent(new Event("nx:ready"));
};

/**
 * Boot sequence, once per session. Counter + module check-in, waits for the
 * WebGL core on the home page (max ~1.4s), then lifts away as five shutters.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    let booted = html.classList.contains("booted");
    try { booted = booted || sessionStorage.getItem("nx-boot") === "1"; } catch {}
    if (booted || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { html.classList.add("booted"); ready(); return; }
    try { sessionStorage.setItem("nx-boot", "1"); } catch {}

    const el = root.current!;
    const mountedAt = performance.now(); // GSAP may jump after a shader-compile stall; never exit before this has really elapsed
    let coreReady = location.pathname !== "/";
    const onCore = () => { coreReady = true; };
    window.addEventListener("nx:core-ready", onCore);
    const stopScroll = setInterval(() => window.__lenis?.stop(), 50);

    const counter = { v: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.to(counter, {
        v: 100, duration: 1.9, ease: "power2.inOut",
        onUpdate: () => {
          if (num.current) num.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
          if (bar.current) bar.current.style.transform = `scaleX(${counter.v / 100})`;
        },
      })
        .from(".pl-line", { opacity: 0, x: -10, duration: 0.4, stagger: 0.24, ease: "power2.out" }, 0.15)
        .to(".pl-ok", { opacity: 1, duration: 0.01, stagger: 0.24 }, 0.45);

      const exit = () => {
        clearInterval(stopScroll);
        const out = gsap.timeline({ onComplete: () => { window.__lenis?.start(); setGone(true); } });
        out.to(".pl-content", { opacity: 0, duration: 0.35, ease: "power2.in" })
          .add(ready, "-=0.05")
          .to(".pl-col", { yPercent: -100, duration: 1, ease: "expo.inOut", stagger: 0.07 }, "<");
      };
      tl.call(() => {
        const t0 = performance.now();
        const wait = () => ((coreReady || performance.now() - t0 > 1400) && performance.now() - mountedAt > 2100 ? exit() : requestAnimationFrame(wait));
        wait();
      });
    }, el);

    return () => { ctx.revert(); clearInterval(stopScroll); window.removeEventListener("nx:core-ready", onCore); };
  }, []);

  if (gone) return null;
  return (
    <div ref={root} className="preloader fixed inset-0 z-[180] text-fg" aria-hidden="true">
      <div className="absolute inset-0 grid grid-cols-5">
        {Array.from({ length: 5 }, (_, i) => <div key={i} className="pl-col bg-bg shadow-[inset_-1px_0_0_var(--rule)]" />)}
      </div>
      <div className="pl-content wrap relative flex h-full flex-col justify-between py-7">
        <div className="hud flex items-center justify-between text-fg-2">
          <span className="flex items-center gap-3"><Logo className="h-4 w-4" />NEXORA — boot sequence</span>
          <span>Sys 2.0</span>
        </div>
        <ul className="hud space-y-1.5 text-fg-2">
          <li className="pl-line">&gt; Mounting core<span className="pl-ok opacity-0 text-ice"> ........ ok</span></li>
          {disciplines.map((d, i) => (
            <li key={d.k} className="pl-line">&gt; Module 0{i + 1} / {d.k}<span className="pl-ok opacity-0 text-ice"> ........ ok</span></li>
          ))}
        </ul>
        <div>
          <div className="flex items-end justify-between gap-6">
            <span className="hud text-fg-3">Calibrating 5 / 5</span>
            <span ref={num} className="num t-hero leading-none text-fg">000</span>
          </div>
          <span className="mt-5 block h-px w-full bg-rule"><span ref={bar} className="block h-px w-full origin-left bg-ice" style={{ transform: "scaleX(0)" }} /></span>
        </div>
      </div>
    </div>
  );
}
