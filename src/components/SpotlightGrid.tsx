"use client";
import type { ElementType, ReactNode } from "react";

/** Wrapper that feeds the pointer position to every `.card` inside it (CSS vars --mx/--my) for the spotlight-border effect. */
export function SpotlightGrid({ children, className, as: Tag = "div" }: { children: ReactNode; className?: string; as?: ElementType }) {
  return (
    <Tag
      className={className}
      onPointerMove={(e: React.PointerEvent<HTMLElement>) => {
        if (e.pointerType !== "mouse") return;
        for (const el of e.currentTarget.querySelectorAll<HTMLElement>(".card")) {
          const r = el.getBoundingClientRect();
          el.style.setProperty("--mx", `${e.clientX - r.left}px`);
          el.style.setProperty("--my", `${e.clientY - r.top}px`);
        }
      }}
    >
      {children}
    </Tag>
  );
}
