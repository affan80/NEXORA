import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { serviceIcons } from "./serviceIcons";
import { SpotlightGrid } from "./SpotlightGrid";
import { Reveal } from "./Reveal";

/** Bento grid of all services. First two cards are featured (wider) and show a deliverable list. */
export function ServicesBento() {
  const span = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];
  return (
    <SpotlightGrid as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
      {services.map((s, i) => {
        const Icon = serviceIcons[s.slug];
        const feature = span[i] === "lg:col-span-4";
        return (
          <li key={s.slug} className={`${span[i]} ${feature ? "sm:col-span-2" : ""}`}>
            <Reveal delay={(i % 3) * 0.07} className="h-full">
              <Link href={`/services/${s.slug}/`} className="card group flex h-full min-h-[15rem] flex-col justify-between p-6 sm:p-7">
                <div className="flex items-start justify-between">
                  <span className="icon-tile transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"><Icon size={20} aria-hidden="true" /></span>
                  <ArrowUpRight size={20} className="opacity-40 transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-ember group-hover:opacity-100" aria-hidden="true" />
                </div>
                <div className={feature ? "mt-10 grid gap-6 sm:grid-cols-2 sm:items-end" : "mt-10"}>
                  <div>
                    <h3 className="display h-md">{s.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed opacity-65">{s.short}</p>
                  </div>
                  {feature && (
                    <ul className="flex flex-wrap gap-2 sm:justify-end">
                      {s.stack.slice(0, 5).map((t) => <li key={t} className="mono rounded-full border border-line bg-ink/[0.03] px-3 py-1.5">{t}</li>)}
                    </ul>
                  )}
                </div>
              </Link>
            </Reveal>
          </li>
        );
      })}
    </SpotlightGrid>
  );
}
