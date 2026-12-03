"use client";
import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";
const read = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");
function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

/** NIGHT / DAY instrument switch. The new theme is revealed as a circle expanding from the switch. */
export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, read, () => "dark" as Theme);
  const dark = theme === "dark";

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const next: Theme = dark ? "light" : "dark";
    const apply = () => { document.documentElement.dataset.theme = next; try { localStorage.setItem("theme", next); } catch {} };
    const start = (document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } }).startViewTransition;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !start) return apply();
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    start.call(document, apply).ready.then(() =>
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
        { duration: 900, easing: "cubic-bezier(0.76, 0, 0.24, 1)", pseudoElement: "::view-transition-new(root)" },
      ),
    );
  }

  return (
    <button onClick={toggle} role="switch" aria-checked={dark} aria-label="Night mode" className="hud flex h-[2.9rem] items-center gap-2 px-1">
      <span className={`transition-opacity duration-500 ${dark ? "opacity-100" : "opacity-40"}`}>Ngt</span>
      <span className="relative block h-[11px] w-[24px] border border-current" aria-hidden="true">
        <span className="absolute left-0 top-[2px] h-[5px] w-[8px] bg-current transition-transform duration-700 [transition-timing-function:var(--ease)]" style={{ transform: dark ? "translateX(2px)" : "translateX(12px)" }} />
      </span>
      <span className={`transition-opacity duration-500 ${dark ? "opacity-40" : "opacity-100"}`}>Day</span>
    </button>
  );
}
