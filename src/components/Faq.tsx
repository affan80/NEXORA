"use client";
import { useState } from "react";

export type FaqItem = { q: string; a: string };

export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="border-t border-rule">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <li key={it.q} className={`border-b border-rule ${isOpen ? "faq-open" : ""}`}>
            <h3>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                className="grid w-full grid-cols-12 items-baseline gap-x-[var(--gutter)] py-6 text-left transition-colors hover:text-fg md:py-7"
              >
                <span className="hud num col-span-2 text-fg-3 md:col-span-1">Q.{String(i + 1).padStart(2, "0")}</span>
                <span className="t-h3 col-span-9 md:col-span-10">{it.q}</span>
                <span className="col-span-1 justify-self-end self-center"><span className="faq-x block" /></span>
              </button>
            </h3>
            <div id={`faq-${i}`} className="faq-body" role="region" inert={!isOpen}>
              <div className="overflow-hidden">
                <div className="grid grid-cols-12 gap-x-[var(--gutter)] pb-8">
                  <p className="t-body col-span-10 col-start-3 max-w-[62ch] md:col-span-9 md:col-start-2">{it.a}</p>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
