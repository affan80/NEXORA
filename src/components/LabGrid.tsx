"use client";
import { useState } from "react";
import { labItems, type LabKind } from "@/content/lab";
import { site } from "@/content/site";
import { LabArt } from "./LabArt";
import { StatusBadge } from "./StatusBadge";
import { Reveal } from "./Reveal";

const kinds: ("All" | LabKind)[] = ["All", "Internal project", "Experiment", "Prototype", "Open source", "Concept"];
// Editorial placement for the home-page selection (asymmetric on purpose)
const editorial = ["md:col-span-7", "md:col-span-4 md:col-start-9 md:mt-48", "md:col-span-5 md:col-start-3 md:-mt-10"];

export function LabGrid({ limit }: { limit?: number }) {
  const [kind, setKind] = useState<"All" | LabKind>("All");
  const base = limit ? labItems.slice(0, limit) : labItems;
  const items = base.filter((x) => kind === "All" || x.kind === kind);

  return (
    <div>
      {!limit && (
        <div role="group" aria-label="Filter by type" className="mb-12 flex flex-wrap gap-2">
          {kinds.map((k) => (
            <label key={k} className="chip">
              <input type="radio" name="lab-kind" checked={kind === k} onChange={() => setKind(k)} />
              <span>{k}</span>
            </label>
          ))}
        </div>
      )}
      <ul className={limit ? "grid gap-x-[var(--gutter)] gap-y-16 md:grid-cols-12" : "grid gap-x-[var(--gutter)] gap-y-16 md:grid-cols-2 lg:grid-cols-3"}>
        {items.map((x, i) => {
          const idx = labItems.indexOf(x);
          const Wrap = x.href ? "a" : "div";
          return (
            <li key={x.slug} className={limit ? editorial[i] ?? "md:col-span-4" : ""}>
              <Reveal delay={(i % 3) * 0.08}>
                <Wrap {...(x.href ? { href: x.href, target: "_blank", rel: "noopener noreferrer" } : {})} className="group block">
                  <div className="hud mb-3 flex justify-between text-fg-3"><span>Specimen {String(idx + 1).padStart(2, "0")}</span><span>{x.kind}</span></div>
                  <div className="overflow-hidden rounded-[1.2rem] relative aspect-[4/3] overflow-hidden border border-rule bg-bg-2">
                    <div className="h-full w-full transition-transform duration-[1.4s] [transition-timing-function:var(--ease)] group-hover:scale-[1.05]"><LabArt i={idx} /></div>
                    <span className="scanline" />
                    <div className="absolute left-3 top-3"><StatusBadge status={x.status} /></div>
                    {site.showPlaceholderNotices && x.sample && <span className="hud absolute bottom-3 right-3 bg-bg/85 px-2 py-1 text-fg-3">Sample entry</span>}
                  </div>
                  <h3 className="t-h3 mt-5">{x.title}</h3>
                  <p className="t-body mt-2 max-w-[46ch]">{x.summary}</p>
                  <p className="hud mt-3 text-fg-3">{x.tags.join(" · ")}</p>
                </Wrap>
              </Reveal>
            </li>
          );
        })}
      </ul>
      {items.length === 0 && <p className="t-body">Nothing in this category yet. We only list what exists.</p>}
    </div>
  );
}
