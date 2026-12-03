import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { LabGrid } from "@/components/LabGrid";
import { StatusBadge } from "@/components/StatusBadge";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { Marquee } from "@/components/Marquee";
import { statusMeaning, type LabStatus } from "@/content/lab";

export const metadata: Metadata = { title: "The Lab", description: "Internal projects, experiments and prototypes from NEXORA, each labelled with its real status." };

export default function Lab() {
  return (
    <>
      <PageHero eyebrow="The Lab" lines={["Work in", <span key="p" className="serif lowercase text-ember">progress.</span>]} lead="We don’t have client case studies yet. We have curiosity. Here’s what we’re building and testing, labelled honestly." />
      <div className="border-y border-ink py-3"><Marquee items={["Concept", "Prototype", "In progress", "Internal use", "Open source"]} /></div>

      <section className="py-20 md:py-24">
        <div className="wrap"><LabGrid /></div>
      </section>

      <section className="on-ink bg-ink py-20 text-paper md:py-28">
        <div className="wrap grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal><p className="mono mb-4">Our promise</p><h2 className="display h-lg">What the labels mean</h2></Reveal>
          </div>
          <dl className="md:col-span-8">
            {(Object.keys(statusMeaning) as LabStatus[]).map((k) => (
              <Reveal key={k} className="grid gap-3 border-t border-paper/20 py-5 sm:grid-cols-[11rem_1fr]">
                <dt><span className="bg-paper text-ink inline-block rounded-full"><StatusBadge status={k} /></span></dt>
                <dd className="lead">{statusMeaning[k]}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
