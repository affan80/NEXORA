import { team } from "@/content/team";
import { Portrait } from "./Portrait";
import { Reveal } from "./Reveal";
import { SpotlightGrid } from "./SpotlightGrid";

/** Home-page team teaser: portrait cards with role + specialisation. */
export function TeamRoster() {
  return (
    <SpotlightGrid as="ul" className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
      {team.map((m, i) => (
        <li key={m.id}>
          <Reveal delay={i * 0.06} className="h-full">
            <div className="card h-full p-3">
              <div className="aspect-[4/5] overflow-hidden rounded-xl"><Portrait m={m} /></div>
              <div className="px-2 pb-2 pt-4">
                <h3 className="text-[0.98rem] font-semibold tracking-tight">{m.name}</h3>
                <p className="mono mt-1 opacity-60">{m.role.split("·")[1]?.trim() ?? m.role}</p>
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </SpotlightGrid>
  );
}
