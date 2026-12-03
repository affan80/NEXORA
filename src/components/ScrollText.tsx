"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Split into words; words between *asterisks* are flagged for the ice highlight. */
function parse(text: string) {
  let hl = false;
  return text.split(" ").map((raw) => {
    let w = raw;
    if (w.startsWith("*")) { hl = true; w = w.slice(1); }
    const isHl = hl;
    if (/\*[.,]?$/.test(w)) { w = w.replace("*", ""); hl = false; }
    return { w, isHl };
  });
}

/**
 * Words light up as you scroll past. Wrap words in *asterisks* to mark them in ice.
 * Fully visible when motion is reduced.
 */
export function ScrollText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(el.querySelectorAll("[data-w]"), { opacity: 0.12 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 52%", scrub: true } });
    }, el);
    return () => ctx.revert();
  }, []);

  const words = parse(text);

  return (
    <p ref={ref} className={className} aria-label={text.replace(/\*/g, "")}>
      {words.map(({ w, isHl }, i) => (
        <span key={i} data-w aria-hidden="true" className={isHl ? "text-ice" : undefined}>{w} </span>
      ))}
    </p>
  );
}
