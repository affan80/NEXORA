"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Activity, GitBranch, Lock, ShieldCheck, Zap } from "lucide-react";

/** Illustrative product UI for the hero: pointer-driven 3D tilt + parallax floating cards. Not real data. */
export function HeroDashboard() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rx = gsap.quickTo(el.querySelector(".tilt"), "rotationX", { duration: 0.8, ease: "power3.out" });
    const ry = gsap.quickTo(el.querySelector(".tilt"), "rotationY", { duration: 0.8, ease: "power3.out" });
    const layers = [...el.querySelectorAll<HTMLElement>("[data-depth]")].map((n) => ({
      x: gsap.quickTo(n, "x", { duration: 1, ease: "power3.out" }), y: gsap.quickTo(n, "y", { duration: 1, ease: "power3.out" }), d: Number(n.dataset.depth),
    }));
    const move = (e: PointerEvent) => {
      const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
      rx(-ny * 6); ry(nx * 8);
      layers.forEach((l) => { l.x(nx * l.d); l.y(ny * l.d); });
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const rows = [
    { name: "web-app", env: "production", time: "2m ago", ok: true },
    { name: "api-gateway", env: "production", time: "14m ago", ok: true },
    { name: "auth-service", env: "staging", time: "1h ago", ok: true },
  ];

  return (
    <div ref={root} className="relative mx-auto w-full max-w-[62rem] [perspective:1600px]" aria-hidden="true">
      <div className="absolute inset-x-[8%] -bottom-6 top-10 -z-10 rounded-[3rem] bg-[var(--ember)] opacity-25 blur-3xl" />
      <div className="tilt [transform-style:preserve-3d]">
        <div className="card !rounded-2xl !bg-[var(--paper)] !shadow-[0_40px_120px_-30px_rgba(79,70,229,0.55)] hover:!transform-none">
          {/* window chrome */}
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="mono mx-auto rounded-md bg-ink/[0.05] px-10 py-1 opacity-70">nexora / delivery</span>
          </div>
          <div className="grid md:grid-cols-[11rem_1fr]">
            <aside className="hidden border-r border-line p-4 md:block">
              {["Overview", "Deployments", "Security", "Automations", "Design"].map((t, i) => (
                <div key={t} className={`mb-1 rounded-lg px-3 py-2 text-[0.82rem] font-medium ${i === 0 ? "bg-[color-mix(in_srgb,var(--ember)_14%,transparent)] text-ember" : "opacity-55"}`}>{t}</div>
              ))}
            </aside>
            <div className="p-4 sm:p-6">
              <div className="grid grid-cols-3 gap-3">
                {[["Build", "Passing", Zap], ["Security", "0 critical", ShieldCheck], ["Uptime", "99.99%", Activity]].map(([l, v, Icon]) => {
                  const I = Icon as typeof Zap;
                  return (
                    <div key={l as string} className="rounded-xl border border-line bg-ink/[0.025] p-3 sm:p-4">
                      <div className="flex items-center justify-between opacity-60"><span className="mono">{l as string}</span><I size={14} /></div>
                      <p className="mt-2 text-[1.05rem] font-semibold tracking-tight sm:text-xl">{v as string}</p>
                    </div>
                  );
                })}
              </div>
              <div className="mt-3 rounded-xl border border-line bg-ink/[0.025] p-4">
                <div className="flex items-center justify-between"><span className="mono opacity-60">Response time · p95</span><span className="flex items-center gap-2 text-xs font-medium text-[#16a34a]"><span className="live-dot" />Live</span></div>
                <svg viewBox="0 0 600 140" className="mt-3 h-28 w-full sm:h-36" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="hd-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="var(--ember)" stopOpacity="0.35" /><stop offset="1" stopColor="var(--ember)" stopOpacity="0" /></linearGradient>
                    <linearGradient id="hd-line" x1="0" x2="1"><stop offset="0" stopColor="var(--ember)" /><stop offset="1" stopColor="var(--ember-2)" /></linearGradient>
                  </defs>
                  {[35, 70, 105].map((y) => <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="var(--line)" />)}
                  <path d="M0 100 C60 90 90 110 140 86 S230 60 280 76 S380 40 430 52 S530 22 600 30 V140 H0Z" fill="url(#hd-fill)" />
                  <path className="spark" d="M0 100 C60 90 90 110 140 86 S230 60 280 76 S380 40 430 52 S530 22 600 30" fill="none" stroke="url(#hd-line)" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
              <ul className="mt-3 divide-y divide-[var(--line)] rounded-xl border border-line bg-ink/[0.025]">
                {rows.map((r) => (
                  <li key={r.name} className="flex items-center gap-3 px-4 py-3 text-[0.85rem]">
                    <GitBranch size={14} className="opacity-50" /><span className="font-medium">{r.name}</span>
                    <span className="mono opacity-50">{r.env}</span>
                    <span className="ml-auto opacity-50">{r.time}</span>
                    <span className="rounded-full bg-[#22c55e]/15 px-2.5 py-0.5 text-[0.72rem] font-semibold text-[#16a34a]">Deployed</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* floating cards */}
        <div data-depth="26" className="absolute -left-3 bottom-10 hidden md:block lg:-left-12">
          <div className="float card !rounded-xl !bg-[var(--paper)] p-4 [transform:translateZ(60px)]">
            <div className="flex items-center gap-3"><span className="icon-tile !h-9 !w-9"><Lock size={16} /></span><div><p className="text-[0.82rem] font-semibold">Dependency scan</p><p className="mono opacity-55">No known vulnerabilities</p></div></div>
          </div>
        </div>
        <div data-depth="-22" className="absolute -right-3 -bottom-6 hidden md:block lg:-right-12">
          <div className="float-2 card !rounded-xl !bg-[var(--paper)] p-4 [transform:translateZ(80px)]">
            <p className="mono opacity-55">Release</p>
            <p className="mt-1 text-[0.95rem] font-semibold">v2.4.0 shipped</p>
            <div className="mt-2 h-1.5 w-40 overflow-hidden rounded-full bg-ink/10"><div className="h-full w-full rounded-full bg-gradient-to-r from-ember to-[var(--ember-2)]" /></div>
          </div>
        </div>
      </div>
      <p className="mono mt-5 text-center opacity-45">Illustrative interface · not real client data</p>
    </div>
  );
}
