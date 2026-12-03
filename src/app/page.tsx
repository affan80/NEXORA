import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Headline, Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { ScrollText } from "@/components/ScrollText";
import { ServicesList } from "@/components/ServicesList";
import { ProcessStack } from "@/components/ProcessStack";
import { LabGrid } from "@/components/LabGrid";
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
      <section data-section="01 / Studio" className="py-28 md:py-44">
        <div className="wrap">
          <SectionHead index="01" label="Studio" note="Manifesto" />
          <div className="mt-16 grid lg:grid-cols-12">
            <div className="lg:col-span-10 lg:col-start-2">
              <ScrollText
                className="text-[clamp(1.65rem,3.4vw,3.6rem)] font-light leading-[1.06] tracking-[-0.035em]"
                text="We are five people with five different strengths, and one rule: *nobody throws work over a wall.* The person who designs it talks to the person who builds it, who talks to the person trying to break it. That is how things end up both beautiful and solid."
              />
              <Reveal className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link href="/studio/" className="hb">Read our story <span className="arr">→</span></Link>
                <span className="hud text-fg-3">Five people · one table · direct access to the builders</span>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — Capabilities index */}
      <section data-section="02 / Capabilities" className="border-t border-rule py-24 md:py-32">
        <div className="wrap">
          <SectionHead index="02" label="Capabilities" note="08 disciplines" />
          <div className="mb-14 mt-14 grid gap-8 lg:mb-20 lg:grid-cols-12 lg:items-end">
            <Headline className="t-h1 lg:col-span-8" lines={["Eight disciplines.", <span key="r" className="text-fg-3">One roof.</span>]} />
            <Reveal className="lg:col-span-4"><p className="t-body max-w-[34ch]">Pick one, or combine several. Most projects need more than one, and that’s the point of being a team.</p></Reveal>
          </div>
          <ServicesList />
        </div>
      </section>

      {/* 03 — Process */}
      <section data-section="03 / Process" className="border-t border-rule py-24 md:py-32">
        <div className="wrap">
          <SectionHead index="03" label="Process" note="Six steps · no surprises" />
          <div className="mt-14 lg:mt-20"><ProcessStack /></div>
        </div>
      </section>

      {/* 04 — Lab */}
      <section data-section="04 / Lab" className="border-t border-rule py-24 md:py-32">
        <div className="wrap">
          <SectionHead index="04" label="Lab" note="Honest status labels" />
          <div className="mb-16 mt-14 grid gap-8 lg:grid-cols-12 lg:items-end">
            <Headline className="t-h2 lg:col-span-7" lines={["Things we’re", <span key="t" className="text-fg-3">trying.</span>]} />
            <Reveal className="lg:col-span-4 lg:col-start-9">
              <p className="t-body">We’re a new studio with no client portfolio yet, so this is where we show our thinking. Every entry says exactly what stage it is at.</p>
              <Link href="/lab/" className="hb mt-6">All specimens <span className="arr">→</span></Link>
            </Reveal>
          </div>
          <LabGrid limit={3} />
        </div>
      </section>

      {/* 05 — Team */}
      <section data-section="05 / Team" className="border-t border-rule py-24 md:py-32">
        <div className="wrap">
          <SectionHead index="05" label="Team" note="Five dossiers" />
          <div className="mb-14 mt-14 flex flex-wrap items-end justify-between gap-8">
            <Headline className="t-h2" lines={["Five people.", <span key="o" className="text-fg-3">One table.</span>]} />
            <Reveal><Link href="/team/" className="hb">Meet the team <span className="arr">→</span></Link></Reveal>
          </div>
          <TeamRoster />
        </div>
      </section>

      {/* 06 — FAQ */}
      <section data-section="06 / FAQ" className="border-t border-rule py-24 md:py-32">
        <div className="wrap">
          <SectionHead index="06" label="Questions" note={`${faqs.length} answers`} />
          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <p className="t-h3">Questions,<br /><span className="text-fg-3">answered.</span></p>
              <p className="hud mt-6 text-fg-3">Something else? <Link href="/contact/" className="lnk text-fg-2">Ask us directly</Link></p>
            </div>
            <div className="lg:col-span-9"><Faq items={faqs} /></div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
