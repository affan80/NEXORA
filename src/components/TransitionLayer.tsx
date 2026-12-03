"use client";
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";
import { scrambleTo } from "./Scramble";

const label = (path: string) => {
  const seg = path.split(/[?#]/)[0].split("/").filter(Boolean);
  return seg.length ? `/ ${seg.join(" / ").replace(/-/g, " ")}` : "/ index";
};

/**
 * Page transitions: five shutters (one per discipline) close, the destination
 * decodes in the centre, the route changes underneath, shutters open again.
 * Intercepts plain left-clicks on internal links; everything else is native.
 */
export function TransitionLayer() {
  const router = useRouter();
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const txt = useRef<HTMLSpanElement>(null);
  const covered = useRef(false);
  const busy = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cols = () => root.current?.querySelectorAll("i") ?? [];

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download") || a.dataset.native !== undefined) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      e.preventDefault();
      if (busy.current) return;
      busy.current = true;
      const to = url.pathname + url.search + url.hash;
      if (txt.current) { txt.current.textContent = ""; scrambleTo(txt.current, label(to), 500); }
      window.__lenis?.stop();
      gsap.timeline({ onComplete: () => { covered.current = true; router.push(to); } })
        .set(cols(), { transformOrigin: "50% 100%" })
        .to(cols(), { scaleY: 1, duration: 0.6, ease: "expo.inOut", stagger: 0.05 })
        .to(txt.current, { opacity: 1, duration: 0.2 }, 0.3);
      setTimeout(() => { if (busy.current && !covered.current) busy.current = false; }, 4000);
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router]);

  useEffect(() => {
    if (!covered.current) return;
    covered.current = false;
    const cols = root.current?.querySelectorAll("i") ?? [];
    gsap.timeline({ delay: 0.12, onComplete: () => { busy.current = false; window.__lenis?.start(); } })
      .to(txt.current, { opacity: 0, duration: 0.2 })
      .set(cols, { transformOrigin: "50% 0%" })
      .to(cols, { scaleY: 0, duration: 0.75, ease: "expo.inOut", stagger: 0.05 }, 0.05);
  }, [pathname]);

  return (
    <div ref={root} aria-hidden="true">
      <div className="shutters">{Array.from({ length: 5 }, (_, i) => <i key={i} />)}</div>
      <span ref={txt} className="hud pointer-events-none fixed left-1/2 top-1/2 z-[171] -translate-x-1/2 -translate-y-1/2 text-fg opacity-0" />
    </div>
  );
}
