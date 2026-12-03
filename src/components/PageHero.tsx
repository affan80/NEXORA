import { Headline, Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function PageHero({ eyebrow, lines, lead, index = "00", children }: { eyebrow: string; lines: React.ReactNode[]; lead?: string; index?: string; children?: React.ReactNode }) {
  return (
    <section data-section={`${index} / ${eyebrow}`} className="relative pb-16 pt-32 md:pb-24 md:pt-40">
      <div className="wrap">
        <SectionHead index={index} label={eyebrow} note={`Nexora / ${eyebrow}`} />
        <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:items-end">
          <Headline as="h1" delay={0.1} className="t-h1 lg:col-span-8" lines={lines} />
          {lead && <Reveal delay={0.35} className="lg:col-span-4"><p className="t-body max-w-[36ch]">{lead}</p></Reveal>}
        </div>
        {children}
      </div>
    </section>
  );
}
