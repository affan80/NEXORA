"use client";
import { useState } from "react";
import { team } from "@/content/team";
import { Portrait } from "./Portrait";
import { SocialLinks } from "./SocialLinks";
import { Reveal } from "./Reveal";

/** Accordion roster: names are the interface, portrait + details open beneath. */
export function TeamRoster() {
  const [open, setOpen] = useState(0);
  return (
    <ul className="border-t border-paper/30">
      {team.map((m, i) => {
        const isOpen = open === i;
        return (
          <li key={m.id} className="border-b border-paper/30">
            <Reveal delay={i * 0.05}>
              <h3>
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  onPointerEnter={(e) => { if (e.pointerType === "mouse") setOpen(i); }}
                  aria-expanded={isOpen}
                  aria-controls={`m-${m.id}`}
                  className="group flex w-full items-baseline justify-between gap-4 py-5 text-left md:py-7"
                >
                  <span className="flex min-w-0 items-baseline gap-4 md:gap-10">
                    <span className="mono w-7 shrink-0 text-paper/60">{m.id}</span>
                    <span className={`display text-[clamp(1.55rem,3.77vw,3.25rem)] transition-colors duration-500 ${isOpen ? "text-ember" : "group-hover:text-ember"}`}>{m.name}</span>
                  </span>
                  <span className="serif hidden shrink-0 text-xl text-paper/70 md:block lg:text-3xl">{m.specialization}</span>
                </button>
              </h3>
            </Reveal>
            <div id={`m-${m.id}`} className={`grid transition-[grid-template-rows] duration-700 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`} inert={!isOpen}>
              <div className="overflow-hidden">
                <div className="grid gap-8 pb-10 md:grid-cols-12 md:pb-14">
                  <div className="aspect-[4/5] w-48 overflow-hidden rounded-2xl md:col-span-3 md:w-full"><Portrait m={m} /></div>
                  <div className="md:col-span-5 md:col-start-5">
                    <p className="mono text-ember">{m.role}</p>
                    <p className="lead mt-4">{m.bio}</p>
                  </div>
                  <div className="md:col-span-3 md:col-start-10">
                    <ul className="mono flex flex-wrap gap-2">{m.tech.map((t) => <li key={t} className="rounded-full border border-paper/40 px-3 py-1.5">{t}</li>)}</ul>
                    <SocialLinks m={m} className="mt-6" />
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
