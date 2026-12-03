"use client";
import { useState } from "react";
import { labItems, type LabKind } from "@/content/lab";
import { site } from "@/content/site";
import { LabArt } from "./LabArt";
import { StatusBadge } from "./StatusBadge";
import { Reveal } from "./Reveal";

const kinds: ("All" | LabKind)[] = ["All", "Internal project", "Experiment", "Prototype", "Open source", "Concept"];

export function LabGrid({ limit }: { limit?: number }) {
  const [kind, setKind] = useState<"All" | LabKind>("All");
  const base = limit ? labItems.slice(0, limit) : labItems;
  const items = base.filter((x) => kind === "All" || x.kind === kind);

  return (
    <div>
      {!limit && (
        <div role="group" aria-label="Filter by type" className="mb-10 flex flex-wrap gap-2">
          {kinds.map((k) => (
            <button key={k} onClick={() => setKind(k)} aria-pressed={kind === k} className={`mono rounded-full border px-4 py-2.5 transition-colors ${kind === k ? "border-ink bg-ink text-paper" : "border-ink/40 hover:border-ink"}`}>{k}</button>
          ))}
        </div>
      )}
      <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {items.map((x, i) => {
          const idx = labItems.indexOf(x);
          const Wrap = x.href ? "a" : "div";
          return (
            <li key={x.slug} className={limit && i === 0 ? "lg:col-span-2" : ""}>
              <Reveal delay={(i % 3) * 0.08}>
                <Wrap {...(x.href ? { href: x.href, target: "_blank", rel: "noopener noreferrer" } : {})} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"><LabArt i={idx} /></div>
                    <div className="absolute left-3 top-3"><StatusBadge status={x.status} /></div>
                    {site.showPlaceholderNotices && x.sample && <span className="mono absolute bottom-3 right-3 rounded-full bg-paper px-3 py-1.5 text-ink">Sample entry</span>}
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h3 className="display text-[clamp(1.5rem,2.4vw,2.4rem)] leading-none">{x.title}</h3>
                    <span className="mono shrink-0 text-ink/60">{x.kind}</span>
                  </div>
                  <p className="mt-3 max-w-prose font-medium text-ink/75">{x.summary}</p>
                  <ul className="mono mt-4 flex flex-wrap gap-2 text-ink/60">{x.tags.map((t) => <li key={t}>#{t}</li>)}</ul>
                </Wrap>
              </Reveal>
            </li>
          );
        })}
      </ul>
      {items.length === 0 && <p className="lead">Nothing in this category yet. We only list what exists.</p>}
    </div>
  );
}
