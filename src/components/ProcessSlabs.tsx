"use client";
import { useEffect, useRef, useState } from "react";
import { process_ } from "@/content/process";

/**
 * Process as isometric glass slabs (after Katana's revenue-flow diagram):
 * six slabs, the active one lifts and glows; caption + dot pagination below.
 * Auto-advances while visible, pauses on hover/focus, and respects reduced motion.
 */
export function ProcessSlabs() {
  const [a, setA] = useState(0);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const visible = useRef(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; }, { threshold: 0.35 });
    io.observe(el);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => io.disconnect();
    const id = setInterval(() => { if (visible.current && !paused) setA((x) => (x + 1) % process_.length); }, 3600);
    return () => { clearInterval(id); io.disconnect(); };
  }, [paused]);

  const s = process_[a];
  return (
    <div ref={root} onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {/* phase brackets */}
      <div className="mx-auto grid max-w-[46rem] grid-cols-2 gap-6" aria-hidden="true">
        {["Plan", "Deliver"].map((t) => (
          <div key={t} className="text-center">
            <p className="hud text-fg-3">{t}</p>
            <span className="mt-2 block h-2 border-x border-t border-rule-2" />
          </div>
        ))}
      </div>

      {/* slabs */}
      <div className="relative mx-auto mt-6 flex h-[15rem] max-w-[46rem] items-center justify-center sm:h-[19rem]" aria-hidden="true">
        {process_.map((p, i) => {
          const on = i === a, past = i < a;
          return (
            <button
              key={p.n}
              tabIndex={-1}
              onClick={() => setA(i)}
              className="relative -ml-[4.2%] first:ml-0 h-[78%] w-[17%] cursor-pointer rounded-[1.1rem] border transition-all duration-700 [transition-timing-function:var(--ease)]"
              style={{
                transform: `skewY(-24deg) translateY(${on ? -14 : 0}px)`,
                zIndex: 10 - Math.abs(i - a),
                borderColor: on ? "var(--ice)" : "color-mix(in srgb, var(--ice-2) 55%, transparent)",
                background: on
                  ? "linear-gradient(160deg, color-mix(in srgb, var(--ice-2) 95%, #fff), var(--ice-2))"
                  : past
                    ? "linear-gradient(160deg, color-mix(in srgb, var(--ice-2) 60%, transparent), color-mix(in srgb, var(--ice-2) 30%, transparent))"
                    : "linear-gradient(160deg, color-mix(in srgb, var(--ice-2) 32%, transparent), color-mix(in srgb, var(--ice-2) 10%, transparent))",
                boxShadow: on ? "0 0 60px -8px var(--ice-2)" : "0 0 30px -14px var(--ice-2)",
                backdropFilter: "blur(6px)",
              }}
            >
              <span className={`hud absolute left-3 top-3 ${on ? "text-white/90" : "text-ice"}`} style={{ transform: "skewY(24deg)" }}>{p.n}</span>
            </button>
          );
        })}
      </div>

      {/* caption */}
      <div className="mx-auto mt-10 max-w-[34rem] text-center" aria-live="polite">
        <p className="hud text-fg-3">Step {s.n} / 0{process_.length}</p>
        <h3 className="t-h3 mt-3">{s.title}</h3>
        <p className="t-body mt-3">{s.text}</p>
      </div>
      <div className="mt-8 flex justify-center gap-2.5" role="tablist" aria-label="Process steps">
        {process_.map((p, i) => (
          <button
            key={p.n}
            role="tab"
            aria-selected={i === a}
            aria-label={`Step ${p.n}: ${p.title}`}
            onClick={() => setA(i)}
            className={`h-2 rounded-full transition-all duration-500 ${i === a ? "w-6 bg-ice-2" : "w-2 bg-rule-2 hover:bg-fg-3"}`}
          />
        ))}
      </div>
    </div>
  );
}
