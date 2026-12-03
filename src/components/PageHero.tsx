import { Headline, Reveal } from "./Reveal";

export function PageHero({ eyebrow, lines, lead, dark = false, children }: { eyebrow: string; lines: React.ReactNode[]; lead?: string; dark?: boolean; children?: React.ReactNode }) {
  return (
    <section className={`${dark ? "on-ink bg-ink text-paper" : ""} relative pb-16 pt-36 md:pb-24 md:pt-48`}>
      <div className="wrap">
        <Reveal><p className="mono mb-8 flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-ember" aria-hidden="true" />{eyebrow}</p></Reveal>
        <Headline as="h1" delay={0.4} className="display h-mega" lines={lines} />
        {lead && <Reveal delay={0.8}><p className="lead mt-10 max-w-2xl">{lead}</p></Reveal>}
        {children}
      </div>
    </section>
  );
}
