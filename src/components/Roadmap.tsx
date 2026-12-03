"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { labItems, statusMeaning, type LabStatus } from "@/content/lab";
import { site } from "@/content/site";

const stages = Object.keys(statusMeaning) as LabStatus[];

/**
 * The Lab as a roadmap (after Katana's "roadmap" scroll element): a stage line that fills
 * as you scroll, with each entry placed at its real status. Empty stages say so.
 */
export function Roadmap() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    if (!el) return;
    const dots = Array.from(el.querySelectorAll<HTMLElement>("[data-stage]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(el.querySelectorAll(".rm-fill"), { scaleX: 1, scaleY: 1 });
      dots.forEach((d) => d.classList.add("is-on"));
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(".rm-fill", { scaleX: 0, scaleY: 0 }, {
        scaleX: 1, scaleY: 1, ease: "none",
        scrollTrigger: {
          trigger: el, start: "top 75%", end: "bottom 65%", scrub: 0.5,
          onUpdate: (self) => dots.forEach((d, i) => d.classList.toggle("is-on", self.progress >= i / (stages.length - 1) - 0.02)),
        },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative">
      {/* the line: horizontal on desktop, vertical on mobile */}
      <span className="absolute left-[7px] top-2 bottom-2 w-px bg-rule-2 lg:left-0 lg:right-0 lg:top-[7px] lg:bottom-auto lg:h-px lg:w-auto" aria-hidden="true" />
      <span className="rm-fill absolute left-[7px] top-2 bottom-2 w-px origin-top bg-ice lg:left-0 lg:right-0 lg:top-[7px] lg:bottom-auto lg:h-px lg:w-auto lg:origin-left" aria-hidden="true" />
      <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-[var(--gutter)]">
        {stages.map((st, i) => {
          const items = labItems.filter((x) => x.status === st);
          return (
            <li key={st} data-stage={i} className="relative pl-9 lg:pl-0 [&.is-on_.rm-dot]:border-ice [&.is-on_.rm-dot]:bg-ice [&.is-on_.rm-name]:text-fg">
              <span className="rm-dot absolute left-0 mt-0.5 block h-[15px] w-[15px] rounded-full border border-rule-2 bg-bg transition-colors duration-500 lg:static lg:mt-0" aria-hidden="true" />
              <p className="hud mt-0 text-fg-3 lg:mt-6">Stage 0{i + 1}</p>
              <h3 className="rm-name t-h3 mt-2 text-fg-3 transition-colors duration-500">{st}</h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-fg-3">{statusMeaning[st]}</p>
              <ul className="mt-5 space-y-2">
                {items.length ? items.map((x) => (
                  <li key={x.slug} className="surface p-3.5">
                    <p className="text-[0.95rem] font-medium leading-snug">{x.title}</p>
                    <p className="hud mt-1.5 flex justify-between gap-2 text-fg-3"><span>{x.kind}</span>{site.showPlaceholderNotices && x.sample && <span>Sample</span>}</p>
                  </li>
                )) : <li className="rounded-[1rem] border border-dashed border-rule-2 p-3.5 text-[0.88rem] text-fg-3">Nothing here yet. We only list what exists.</li>}
              </ul>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
