import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Headline, Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { ScrollText } from "@/components/ScrollText";
import { ServiceStack } from "@/components/ServiceStack";
import { StackGrid } from "@/components/StackGrid";
import { Engagements } from "@/components/Engagements";
import { ProcessSlabs } from "@/components/ProcessSlabs";
import { Proof } from "@/components/Proof";
import { Roadmap } from "@/components/Roadmap";
import { TeamRoster } from "@/components/TeamRoster";
import { Faq, type FaqItem } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";

const faqs: FaqItem[] = [
  { q: "You’re a new studio. Why should we trust you?", a: "You shouldn’t take it on faith. We show our thinking in the Lab, put scope and reasoning in writing, and give early clients direct access to the people doing the work. We’d rather earn trust with honest work than borrow it with big claims." },
  { q: "What kinds of projects do you take on?", a: "Websites and web apps, custom software and APIs, mobile apps, security reviews, AI and automation features, cloud infrastructure, product design and technical consulting. Most projects combine several of these." },
  { q: "How does a project start?", a: "Send a short brief through the contact form. We reply with questions, then run a short discovery to agree on goals and constraints before any estimate is given." },
  { q: "Do we own the code and designs?", a: "Yes. Work is delivered in your repositories with documentation and a handover session, so you are never locked in to us." },
  { q: "Can you work with our existing team or codebase?", a: "Yes. We audit, modernise and extend existing systems, and can work alongside your engineers." },
  { q: "How do you handle security testing?", a: "Only on systems you own or have given written permission to test, with a scope agreed up front. Findings are ranked by real risk and come with clear fixes." },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* 01 — Manifesto */}
      <section data-section="01 / Studio" className="py-28 md:py-40">
        <div className="wrap">
          <SectionHead index="01" label="Studio" note="Manifesto" />
          <div className="mt-16 grid lg:grid-cols-12">
            <div className="lg:col-span-10 lg:col-start-2">
              <ScrollText
                className="text-[clamp(1.65rem,3.3vw,3.4rem)] font-normal leading-[1.1] tracking-[-0.035em]"
                text="We are five people with five different strengths, and one rule: *nobody throws work over a wall.* The person who designs it talks to the person who builds it, who talks to the person trying to break it. That is how things end up both beautiful and solid."
              />
              <Reveal className="mt-12"><Link href="/studio/" className="hb">Read our story <span className="arr">→</span></Link></Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — Capabilities (glowing stack) */}
      <section data-section="02 / Capabilities" className="border-t border-rule py-24 md:py-32">
        <div className="wrap">
          <SectionHead index="02" label="Capabilities" note="08 disciplines" />
          <div className="mt-14"><ServiceStack /></div>
        </div>
      </section>

      <StackGrid />

      {/* 03 — Engagements (vault cards) */}
      <section data-section="03 / Engage" className="py-24 md:py-32">
        <div className="wrap">
          <SectionHead index="03" label="Engagement" note="Four shapes" />
          <div className="mt-14"><Engagements /></div>
        </div>
      </section>

      {/* 04 — Process (glass slabs) */}
      <section data-section="04 / Process" className="relative overflow-hidden border-t border-rule py-24 md:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute -right-[10%] top-0 h-full w-[45%] -skew-x-[24deg] bg-gradient-to-l from-ice-2/25 via-ice-2/5 to-transparent blur-2xl" />
        <div className="wrap relative">
          <SectionHead index="04" label="Process" note="Six steps · no surprises" />
          <div className="mx-auto mt-14 max-w-3xl text-center">
            <Headline className="t-h1" lines={["Six steps.", <span key="n" className="text-fg-3">No surprises.</span>]} />
            <Reveal delay={0.1}><p className="t-body mx-auto mt-5 max-w-[46ch]">A transparent process from first conversation to production, with something you can see every week.</p></Reveal>
          </div>
          <div className="mt-16"><ProcessSlabs /></div>
        </div>
      </section>

      {/* 05 — Lab (roadmap) */}
      <section data-section="05 / Lab" className="border-t border-rule py-24 md:py-32">
        <div className="wrap">
          <SectionHead index="05" label="Lab" note="Honest status labels" />
          <div className="mb-16 mt-14 grid gap-8 lg:grid-cols-12 lg:items-end">
            <Headline className="t-h1 lg:col-span-7" lines={["Lab roadmap.", <span key="t" className="text-fg-3">Labelled honestly.</span>]} />
            <Reveal className="lg:col-span-4 lg:col-start-9">
              <p className="t-body">We’re a new studio with no client portfolio yet, so this is where we show our thinking. Every entry sits at the stage it has really reached.</p>
              <Link href="/lab/" className="hb mt-6">All specimens <span className="arr">→</span></Link>
            </Reveal>
          </div>
          <Roadmap />
        </div>
      </section>

      {/* 06 — Proof */}
      <section data-section="06 / Proof" className="border-t border-rule py-24 md:py-32">
        <div className="wrap"><Proof /></div>
      </section>

      {/* 07 — Team */}
      <section data-section="07 / Team" className="border-t border-rule py-24 md:py-32">
        <div className="wrap">
          <SectionHead index="07" label="Team" note="Five dossiers" />
          <div className="mb-14 mt-14 flex flex-wrap items-end justify-between gap-8">
            <Headline className="t-h1" lines={["Five people.", <span key="o" className="text-fg-3">One table.</span>]} />
            <Reveal><Link href="/team/" className="hb">Meet the team <span className="arr">→</span></Link></Reveal>
          </div>
          <TeamRoster />
        </div>
      </section>

      {/* 08 — FAQ */}
      <section data-section="08 / FAQ" className="border-t border-rule py-24 md:py-32">
        <div className="wrap">
          <SectionHead index="08" label="Questions" note={`${faqs.length} answers`} />
          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="t-h2">Questions,<br /><span className="text-fg-3">answered.</span></p>
              <p className="mt-6 text-[0.95rem] text-fg-2">Something else? <Link href="/contact/" className="text-ice">Ask us directly</Link></p>
            </div>
            <div className="lg:col-span-8"><Faq items={faqs} /></div>
          </div>
        </div>
      </section>

      <CtaBand index="09" />
    </>
  );
}
