import { Headline, Reveal } from "./Reveal";

export function PageHero({ eyebrow, lines, lead, dark = false, children }: { eyebrow: string; lines: React.ReactNode[]; lead?: string; dark?: boolean; children?: React.ReactNode }) {
  return (
    <section className={`${dark ? "on-ink bg-ink text-paper" : ""} relative overflow-hidden pb-16 pt-36 md:pb-20 md:pt-44`}>
      <div className="aurora opacity-70" aria-hidden="true"><i /><i /></div>
      <div className="grid-bg" aria-hidden="true" />
      <div className="wrap relative">
        <Reveal><p className="eyebrow mb-7">{eyebrow}</p></Reveal>
        <Headline as="h1" delay={0.2} className="display h-mega max-w-4xl" lines={lines} />
        {lead && <Reveal delay={0.5}><p className="lead mt-8 max-w-2xl">{lead}</p></Reveal>}
        {children}
      </div>
    </section>
  );
}
