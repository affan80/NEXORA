import Link from "next/link";
import { team } from "@/content/team";
import { Portrait } from "./Portrait";
import { Reveal } from "./Reveal";

/** Home-page team strip: five dossier cards. */
export function TeamRoster() {
  return (
    <ul className="grid grid-cols-2 gap-x-[var(--gutter)] gap-y-12 md:grid-cols-3 lg:grid-cols-5">
      {team.map((m, i) => (
        <li key={m.id}>
          <Reveal delay={i * 0.07}>
            <Link href="/team/" className="group block" data-cursor="Profile">
              <div className="hud flex justify-between text-fg-3"><span>ID—{m.id}</span><span>{i + 1}/5</span></div>
              <div className="overflow-hidden rounded-[1.2rem] relative mt-3 aspect-[3/4] overflow-hidden">
                <Portrait m={m} className="transition-transform duration-[1.4s] [transition-timing-function:var(--ease)] group-hover:scale-[1.05]" />
                <span className="scanline" />
              </div>
              <h3 className="mt-4 text-[1.02rem] font-normal tracking-[-0.01em]">{m.name}</h3>
              <p className="hud mt-1 text-fg-3">{m.role.split("·")[1]?.trim() ?? m.role}</p>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
