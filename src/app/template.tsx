"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/** Re-mounts on every navigation: reset scroll, soft fade/rise in. */
export default function Template({ children }: { children: React.ReactNode }) {
  const page = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true }); else window.scrollTo(0, 0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = gsap.fromTo(page.current, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", clearProps: "all" });
    return () => { t.kill(); };
  }, []);
  return <div ref={page}>{children}</div>;
}
