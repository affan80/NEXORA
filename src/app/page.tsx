import Link from "next/link";
import { HeroVisual } from "@/components/HeroVisual";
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
      <section className="relative min-h-[100svh] overflow-hidden pb-16 pt-32 md:pt-40">
        <div className="wrap relative">
          <Reveal><p className="mono mb-8 flex items-center gap-3"><span className="h-2 w-2 animate-pulse rounded-full bg-ember" aria-hidden="true" />Technology &amp; engineering studio · Five people</p></Reveal>
          <div className="relative">
            <HeroVisual className="pointer-events-none mx-auto mt-4 block w-[88%] max-w-[34rem] text-ink lg:absolute lg:-right-[4vw] lg:top-0 lg:mt-0 lg:w-[40vw] lg:max-w-[44rem] lg:-translate-y-[12%]" />
            <Headline
              as="h1"
              delay={0.5}
              className="display h-mega relative z-10 mt-6 lg:mt-0"
              lines={["Ideas", "deserve", <span key="b" className="serif lowercase text-ember">better</span>, "engineering."]}
            />
          </div>
          <div className="relative z-10 mt-12 grid items-end gap-8 md:grid-cols-12">
            <Reveal delay={1.1} className="md:col-span-5">
              <p className="lead">NEXORA is five engineers and designers who work as one team. We build software, secure it, automate it and ship it, so your idea gets the engineering it deserves.</p>
            </Reveal>
            <Reveal delay={1.25} className="flex flex-wrap items-center gap-4 md:col-span-7 md:justify-end">
              <Link href="/contact/" className="btn btn-solid text-lg">Start a project →</Link>
              <Link href="/services/" className="btn text-lg">What we do</Link>
            </Reveal>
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
