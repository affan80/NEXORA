"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { process_ } from "@/content/process";

/** Vertical timeline: the gradient line fills with scroll and each step lights up as it is reached. */
export function ProcessTimeline() {
  const root = useRef<HTMLOListElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const steps = gsap.utils.toArray<HTMLElement>("[data-step]");
      if (reduce) { gsap.set(".tl-fill", { scaleY: 1 }); steps.forEach((s) => s.classList.add("is-on")); return; }
      gsap.to(".tl-fill", { scaleY: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 60%", end: "bottom 70%", scrub: 0.4 } });
      steps.forEach((s) => ScrollTrigger.create({ trigger: s, start: "top 62%", onEnter: () => s.classList.add("is-on"), onLeaveBack: () => s.classList.remove("is-on") }));
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <ol ref={root} className="relative space-y-6 pl-14 sm:pl-20">
      <span className="tl-track absolute bottom-3 left-[1.15rem] top-3 w-px sm:left-[1.65rem]" aria-hidden="true" />
      <span className="tl-fill absolute bottom-3 left-[1.15rem] top-3 w-px sm:left-[1.65rem]" aria-hidden="true" />
      {process_.map((s) => (
        <li key={s.n} data-step className="group relative [&.is-on_.dot]:scale-100 [&.is-on_.dot]:border-ember [&.is-on_.dot]:bg-ember [&.is-on_.dot]:text-[var(--on-accent)] [&.is-on_.panel]:border-[color-mix(in_srgb,var(--ember)_45%,var(--line))] [&.is-on_.panel]:opacity-100">
          <span className="dot absolute -left-14 top-5 grid h-10 w-10 scale-90 place-items-center rounded-full border border-line-strong bg-paper text-xs font-semibold transition-all duration-500 sm:-left-20 sm:h-12 sm:w-12 [border-color:var(--line-strong)]">{s.n}</span>
          <div className="panel card !shadow-none p-6 opacity-60 transition-all duration-500 sm:p-8">
            <h3 className="display h-md">{s.title}</h3>
            <p className="mt-3 max-w-xl text-[0.98rem] leading-relaxed opacity-75">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
