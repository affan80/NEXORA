import Link from "next/link";
import { Headline, Reveal } from "./Reveal";
import { Logo } from "./Logo";

/** Ways to work together, as Katana-style "vault" cards: name, mono caption, pill, one big figure. */
const models = [
  { name: "Fixed-scope project", kind: "Project", pill: "Most common", big: "Scoped", unit: "up front", text: "A defined product, site or system with agreed milestones, delivered and handed over with documentation." },
  { name: "Dedicated squad", kind: "Ongoing", pill: "Design + build", big: "Weekly", unit: "demos", text: "A cross-functional slice of the team working alongside yours on continuous product development." },
  { name: "Advisory & review", kind: "Short engagement", pill: "Independent", big: "Written", unit: "assessment", text: "Architecture, technology or build-versus-buy advice when a decision is expensive to get wrong." },
  { name: "Security assessment", kind: "Authorised scope", pill: "Risk-ranked", big: "Re-tested", unit: "fixes", text: "Focused testing of systems you own, findings ranked by real risk, with fixes or remediation guidance." },
];

export function Engagements() {
  return (
    <div>
      <Headline className="t-h1" lines={["Ways to work together."]} />
      <Reveal delay={0.1}><p className="t-body mt-5 max-w-[46ch]">Pick the shape that fits your stage. Every engagement starts with a short discovery.</p></Reveal>
      <ul className="mt-12 grid gap-4 md:grid-cols-2">
        {models.map((m, i) => (
          <li key={m.name}>
            <Reveal delay={(i % 2) * 0.08} className="h-full">
              <div className="surface flex h-full min-h-[15rem] flex-col justify-between rounded-[1.4rem] p-6 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-ice-2/15 text-ice ring-1 ring-ice-2/40"><Logo className="h-5 w-5" /></span>
                    <div>
                      <p className="text-[1.2rem] font-medium tracking-[-0.02em]">{m.name}</p>
                      <p className="hud mt-0.5 text-fg-3">{m.kind}</p>
                    </div>
                  </div>
                  <span className="tag shrink-0 bg-bg text-fg-2">{m.pill}</span>
                </div>
                <p className="mt-6 max-w-[42ch] text-[0.95rem] leading-relaxed text-fg-2">{m.text}</p>
                <p className="mt-8 flex items-baseline gap-3">
                  <span className="text-[clamp(2.6rem,4.4vw,4rem)] font-normal leading-none tracking-[-0.05em] text-ice">{m.big}</span>
                  <span className="hud text-fg-3">{m.unit}</span>
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
      <Reveal className="mt-6 text-right"><Link href="/contact/" className="text-[0.95rem] text-fg-2 transition-colors hover:text-fg">Discuss your project →</Link></Reveal>
    </div>
  );
}
