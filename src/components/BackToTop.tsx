"use client";

export function BackToTop({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => (window.__lenis ? window.__lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: "smooth" }))}
    >
      ↑ Back to top
    </button>
  );
}
