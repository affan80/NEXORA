import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ServicesBento } from "@/components/ServicesBento";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = { title: "Services", description: "Web, software, mobile, cybersecurity, AI, cloud, design and consulting from one multidisciplinary team." };

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" lines={["Eight ways we", <span key="h" className="serif">can help.</span>]} lead="Most projects need more than one. That’s the point of being a team, not a menu." />
      <section className="pb-12" aria-label="All services"><div className="wrap"><ServicesBento /></div></section>
      <CtaBand />
    </>
  );
}
