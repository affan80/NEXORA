"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { site } from "@/content/site";

/** Re-mounts on every navigation: ink curtain wipes away, content rises in. */
export default function Template({ children }: { children: React.ReactNode }) {
  const curtain = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.scrollTo(0, 0);
    const tl = gsap.timeline();
    tl.to(curtain.current, { yPercent: -100, duration: 0.8, ease: "expo.inOut", delay: 0.15 })
      .fromTo(page.current, { y: 40 }, { y: 0, duration: 0.9, ease: "expo.out" }, "<0.1")
      .set(curtain.current, { display: "none" });
    return () => { tl.kill(); };
  }, []);

  return (
    <>
      <div ref={curtain} className="on-ink curtain fixed inset-0 z-[90] place-items-center bg-ink text-paper" aria-hidden="true">
        <span className="display text-4xl tracking-tight">{site.name}<span className="text-ember">.</span></span>
      </div>
      <div ref={page}>{children}</div>
    </>
  );
}
