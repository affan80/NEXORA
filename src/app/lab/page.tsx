import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { LabGrid } from "@/components/LabGrid";
import { StatusBadge } from "@/components/StatusBadge";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { CtaBand } from "@/components/CtaBand";
import { statusMeaning, type LabStatus } from "@/content/lab";

export const metadata: Metadata = { title: "The Lab", description: "Internal projects, experiments and prototypes from NEXORA, each labelled with its real status." };

export default function Lab() {
  return (
    <>
      <PageHero eyebrow="Lab" lines={["Work in", <span key="p" className="text-fg-3">progress.</span>]} lead="We don’t have client case studies yet. We have curiosity. Here’s what we’re building and testing, labelled honestly." />

      <section data-section="01 / Specimens" className="pb-24 md:pb-32">
        <div className="wrap">
          <SectionHead index="01" label="Specimens" note="Filter by type" />
          <div className="mt-10"><LabGrid /></div>
        </div>
      </section>

      <section data-section="02 / Labels" className="border-t border-rule py-24 md:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead index="02" label="Our promise" />
            <h2 className="t-h2 mt-10">What the labels mean</h2>
          </div>
          <dl className="border-t border-rule lg:col-span-7 lg:col-start-6">
            {(Object.keys(statusMeaning) as LabStatus[]).map((k) => (
              <Reveal key={k} className="grid gap-3 border-b border-rule py-6 sm:grid-cols-[12rem_1fr] sm:items-center">
                <dt><StatusBadge status={k} /></dt>
                <dd className="t-body">{statusMeaning[k]}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
      <CtaBand index="03" />
    </>
  );
}
