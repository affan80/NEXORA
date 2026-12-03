import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Headline, Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { ScrollText } from "@/components/ScrollText";
import { HeroVisual } from "@/components/HeroVisual";
import { CtaBand } from "@/components/CtaBand";
import { disciplines } from "@/content/disciplines";

export const metadata: Metadata = { title: "Studio", description: "How five engineers and designers with different strengths work as one team." };

const principles = [
  ["Say what’s true", "We are new. We say so. We would rather earn trust with honest work than borrow it with big claims."],
  ["Own the whole thing", "From the first conversation to the production server, the people who started the work are the people finishing it."],
  ["Keep it simple", "The simplest solution that solves the problem usually wins. Complexity has to justify itself."],
  ["Leave it better", "Documentation, tests and handover are part of the job, so you are never locked in to us."],
];

export default function Studio() {
  return (
    <>
      <PageHero eyebrow="Studio" lines={["Five of us.", <span key="a" className="text-fg-3">One team.</span>]} lead="A small studio on purpose. Everyone you speak to is someone who will work on your project." />

      <section data-section="01 / Origin" className="border-t border-rule py-24 md:py-36">
        <div className="wrap">
          <SectionHead index="01" label="Origin" note="Why we exist" />
          <div className="mt-16 grid lg:grid-cols-12">
            <ScrollText
              className="text-[clamp(1.6rem,3.2vw,3.3rem)] font-light leading-[1.07] tracking-[-0.035em] lg:col-span-10 lg:col-start-2"
              text="Most technology projects pass through a chain of specialists who never speak. The designer hands off to the developer, who hands off to a tester, who hands off to whoever runs the servers. Context gets lost at every step. We started NEXORA to *take the walls down.*"
            />
          </div>
        </div>
      </section>

      <section data-section="02 / Core" className="border-t border-rule py-24 md:py-32">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHead index="02" label="Five strengths, one core" />
              <Headline className="t-h2 mt-10" lines={["Different skills.", <span key="s" className="text-fg-3">Same room.</span>]} />
              <HeroVisual className="mx-auto mt-10 w-full max-w-sm text-fg" />
            </div>
          </div>
          <ol className="self-center border-t border-rule lg:col-span-6 lg:col-start-7">
            {disciplines.map((s, i) => (
              <li key={s.k} className="border-b border-rule">
                <Reveal className="grid grid-cols-[3.5rem_1fr] gap-4 py-9 md:py-12">
                  <span className="hud num pt-2 text-ice">0{i + 1}</span>
                  <div>
                    <h3 className="t-h2">{s.k}</h3>
                    <p className="t-body mt-4 max-w-[40ch]">{s.t}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section data-section="03 / Today" className="border-t border-rule py-24 md:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead index="03" label="Where we are today" />
            <Headline className="t-h2 mt-10" lines={["Brand new.", <span key="h" className="text-fg-3">Honestly.</span>]} />
          </div>
          <Reveal className="space-y-6 lg:col-span-5 lg:col-start-8 lg:pt-16">
            <p className="t-lead">NEXORA is a new studio. We don’t have a long client list or a trophy cabinet, and we won’t pretend otherwise.</p>
            <p className="t-body">What we do have is a team that builds things seriously, a transparent process, and <a href="/lab/" className="lnk text-fg">a Lab</a> where you can see how we think. Early clients get direct access to the people doing the work.</p>
          </Reveal>
        </div>
      </section>

      <section data-section="04 / Principles" className="border-t border-rule py-24 md:py-32">
        <div className="wrap">
          <SectionHead index="04" label="Principles" note="How we behave" />
          <ul className="mt-14 grid gap-px border border-rule bg-rule md:grid-cols-2">
            {principles.map(([t, d], i) => (
              <li key={t} className="bg-bg p-7 md:p-12">
                <Reveal delay={(i % 2) * 0.1}>
                  <span className="hud text-fg-3">Rule {String(i + 1).padStart(2, "0")}</span>
                  <h3 className="t-h3 mt-10">{t}</h3>
                  <p className="t-body mt-4 max-w-[42ch]">{d}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand index="05" />
    </>
  );
}
