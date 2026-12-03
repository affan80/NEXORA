import Link from "next/link";
import { Blueprint } from "@/components/Blueprint";
import { Scramble } from "@/components/Scramble";
import { Headline, Reveal } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";
import { ScrollText } from "@/components/ScrollText";
import { ServicesList } from "@/components/ServicesList";
import { ProcessStack } from "@/components/ProcessStack";
import { LabGrid } from "@/components/LabGrid";
import { TeamRoster } from "@/components/TeamRoster";
import { CtaBand } from "@/components/CtaBand";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[100svh] overflow-hidden pb-14 pt-28 md:pt-32">
        <div className="vignette pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="wrap relative flex min-h-[calc(100svh-9rem)] flex-col justify-between">
          <div className="flex items-start justify-between gap-6">
            <p className="hud"><Scramble text="NEXORA // SYS 5.0" delay={0.2} /><br /><Scramble text="STATUS: ONLINE" delay={0.5} /></p>
            <p className="hud hidden text-right sm:block"><Scramble text="01 BUILD · 02 SECURE" delay={0.4} /><br /><Scramble text="03 AUTOMATE · 04 SHIP" delay={0.6} /><br /><Scramble text="05 DESIGN" delay={0.8} /></p>
          </div>

          <Blueprint className="pointer-events-none mx-auto my-4 block w-full max-w-[40rem] text-ink lg:absolute lg:right-[-3vw] lg:top-1/2 lg:my-0 lg:w-[48vw] lg:max-w-[52rem] lg:-translate-y-[52%]" />

          <div className="relative z-10 mt-4">
            <Headline as="h1" delay={0.5} className="display h-mega" lines={["Ideas deserve", <span key="b">better <span className="text-ember">engineering.</span></span>]} />
            <div className="mt-8 grid items-end gap-8 md:grid-cols-12">
              <Reveal delay={1.1} className="md:col-span-5">
                <p className="lead">Five engineers and designers working as one team. We build software, secure it, automate it and ship it, so your idea gets the engineering it deserves.</p>
              </Reveal>
              <Reveal delay={1.25} className="flex flex-wrap items-center gap-4 md:col-span-7 md:justify-end">
                <Link href="/contact/" className="btn btn-solid text-lg">Start a project →</Link>
                <Link href="/services/" className="btn text-lg">What we do</Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <div className="on-ink border-y border-ink bg-ink py-4 text-paper">
        <Marquee items={["Web", "Software", "Mobile", "Security", "AI", "Cloud", "Design", "Consulting"]} />
      </div>

      {/* STUDIO */}
      <section className="py-20 md:py-28">
        <div className="wrap grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-3"><p className="mono">( 01 ) The studio</p></Reveal>
          <div className="md:col-span-9">
            <ScrollText
              className="display text-[clamp(1.55rem,2.67vw,2.4rem)] leading-[1] tracking-[-0.035em]"
              text="We are five people with five different strengths, and one rule: nobody throws work over a wall. The person who designs it talks to the person who builds it, who talks to the person trying to break it. That is how things end up both beautiful and solid."
            />
            <Reveal className="mt-10"><Link href="/studio/" className="btn text-lg">Read our story →</Link></Reveal>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="pb-24 md:pb-44">
        <div className="wrap">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <Headline className="display h-xl" lines={["What we", <span key="s" className="serif lowercase">make</span>]} />
            <Reveal><p className="lead max-w-sm">Eight disciplines under one roof. Pick one, or combine several.</p></Reveal>
          </div>
          <ServicesList />
        </div>
      </section>

      {/* PROCESS */}
      <section className="on-ink bg-ink pt-24 text-paper md:pt-40">
        <div className="wrap">
          <div className="mb-16 grid gap-8 md:grid-cols-12">
            <Reveal className="md:col-span-3"><p className="mono">( 03 ) How we work</p></Reveal>
            <Headline className="display h-xl md:col-span-9" lines={["Six steps.", <span key="p" className="serif lowercase text-ember">No surprises.</span>]} />
          </div>
          <ProcessStack />
        </div>
      </section>

      {/* LAB */}
      <section className="py-20 md:py-28">
        <div className="wrap">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Reveal><p className="mono mb-6">( 04 ) The Lab</p></Reveal>
              <Headline className="display h-xl" lines={["Things we’re", <span key="l" className="serif lowercase">trying</span>]} />
            </div>
            <Reveal className="max-w-sm">
              <p className="lead">We’re a new studio with no client portfolio yet, so this is where we show our thinking. Every entry says exactly what stage it is at.</p>
              <Link href="/lab/" className="btn mt-6">All experiments →</Link>
            </Reveal>
          </div>
          <LabGrid limit={3} />
        </div>
      </section>

      {/* TEAM */}
      <section className="on-ink bg-ink py-24 text-paper md:py-28">
        <div className="wrap">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <Headline className="display h-xl" lines={["Five people.", <span key="t" className="serif lowercase text-ember">One table.</span>]} />
            <Reveal><Link href="/team/" className="btn text-lg">Meet the team →</Link></Reveal>
          </div>
          <TeamRoster />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
