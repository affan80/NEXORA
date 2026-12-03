"use client";
import { useState } from "react";
import { Plus } from "lucide-react";

export type FaqItem = { q: string; a: string };

export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="divide-y divide-[var(--line)] rounded-2xl border border-line bg-[var(--card)] backdrop-blur">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <li key={it.q} className={isOpen ? "faq-open" : ""}>
            <h3>
              <button onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} aria-controls={`faq-${i}`} className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-[1.05rem] font-medium tracking-tight">
                {it.q}
                <span className="faq-icon grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line-strong transition-transform duration-500"><Plus size={16} aria-hidden="true" /></span>
              </button>
            </h3>
            <div id={`faq-${i}`} className="faq-body" role="region" inert={!isOpen}>
              <div className="overflow-hidden"><p className="max-w-2xl px-6 pb-6 leading-relaxed opacity-70">{it.a}</p></div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
