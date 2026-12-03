import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionHead } from "@/components/SectionHead";
import { ServicesList } from "@/components/ServicesList";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = { title: "Services", description: "Web, software, mobile, cybersecurity, AI, cloud, design and consulting from one multidisciplinary team." };

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Capabilities" lines={["Eight ways", <span key="h" className="text-fg-3">we can help.</span>]} lead="Most projects need more than one. That’s the point of being a team, not a menu." />
      <section data-section="01 / Index" className="pb-28" aria-label="All services">
        <div className="wrap">
          <SectionHead index="01" label="Index" note="Select a spec sheet" />
          <div className="mt-10"><ServicesList /></div>
        </div>
      </section>
      <CtaBand index="02" />
    </>
  );
}
