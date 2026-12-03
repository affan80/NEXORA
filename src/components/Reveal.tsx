"use client";
import type { CSSProperties, ElementType, ReactNode } from "react";
import { cn, useInView } from "@/lib/useInView";

export function Reveal({ children, delay = 0, as: Tag = "div", className }: { children: ReactNode; delay?: number; as?: ElementType; className?: string }) {
  const [ref, inView] = useInView<HTMLElement>();
  return (
    <Tag ref={ref} className={cn("rv", inView && "in", className)} style={{ "--d": `${delay}s` } as CSSProperties}>
      {children}
    </Tag>
  );
}

/** Masked line-by-line headline reveal. Each entry in `lines` is one visual line. */
export function Headline({ lines, as: Tag = "h2", className, delay = 0 }: { lines: ReactNode[]; as?: ElementType; className?: string; delay?: number }) {
  const [ref, inView] = useInView<HTMLElement>(0.2);
  return (
    <Tag ref={ref} className={cn(className, inView && "in")}>
      {lines.map((l, i) => (
        <span key={i} className="ln">
          <span style={{ "--d": `${delay + i * 0.09}s` } as CSSProperties}>{l}</span>
        </span>
      ))}
    </Tag>
  );
}
