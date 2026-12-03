import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Headline, Reveal } from "@/components/Reveal";
import { ScrollText } from "@/components/ScrollText";
import { HeroVisual } from "@/components/HeroVisual";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = { title: "Studio", description: "How five engineers and designers with different strengths work as one team." };

const strengths = [
  { k: "Build", t: "Software, web and mobile engineering. Clean architecture, readable code, things that stay maintainable." },
  { k: "Secure", t: "Security thinking from the first sketch, plus focused testing before anything reaches users." },
  { k: "Automate", t: "AI and automation where it removes real work, with measurement so we know it helps." },
  { k: "Ship", t: "Cloud and delivery pipelines so releases are boring, repeatable and observable." },
  { k: "Design", t: "Interfaces, identity and motion with intent, designed alongside the engineers who build them." },
];

const principles = [
  ["Say what’s true", "We are new. We say so. We would rather earn trust with honest work than borrow it with big claims."],
  ["Own the whole thing", "From the first conversation to the production server, the people who started the work are the people finishing it."],
  ["Keep it simple", "The simplest solution that solves the problem usually wins. Complexity has to justify itself."],
  ["Leave it better", "Documentation, tests and handover are part of the job, so you are never locked in to us."],
];

export default function Studio() {
  return (
    <>
      <PageHero eyebrow="Studio" lines={["Five of us.", <span key="a" className="serif lowercase text-ember">One</span>, "team."]} lead="A small studio on purpose. Everyone you speak to is someone who will work on your project." />

      <section className="py-20 md:py-28">
        <div className="wrap max-w-6xl">
          <ScrollText
            className="display text-[clamp(1.55rem,2.9vw,2.6rem)] leading-[1] tracking-[-0.035em]"
            text="Most technology projects pass through a chain of specialists who never speak. The designer hands off to the developer, who hands off to a tester, who hands off to whoever runs the servers. Context gets lost at every step. We started NEXORA to take the walls down."
          />
        </div>
      </section>

      <section className="on-ink bg-ink py-24 text-paper md:py-28">
        <div className="wrap grid gap-16 lg:grid-cols-2">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal><p className="mono mb-6">Five strengths, one core</p></Reveal>
            <Headline className="display h-lg" lines={["Different", "skills.", <span key="s" className="serif lowercase text-ember">Same room.</span>]} />
            <HeroVisual className="mx-auto mt-10 w-full max-w-md text-paper" />
          </div>
          <ol className="divide-y divide-paper/20 border-y border-paper/20 self-center">
            {strengths.map((s, i) => (
              <li key={s.k}>
                <Reveal className="grid grid-cols-[3rem_1fr] gap-4 py-8 md:py-10">
                  <span className="mono text-ember">0{i + 1}</span>
                  <div><h3 className="display h-md">{s.k}</h3><p className="lead mt-3 text-paper/80">{s.t}</p></div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal><p className="mono mb-6">Where we are today</p></Reveal>
            <Headline className="display h-lg" lines={["Brand new.", <span key="h" className="serif lowercase">Honestly.</span>]} />
          </div>
          <Reveal className="space-y-6 md:col-span-6 md:col-start-7">
            <p className="lead">NEXORA is a new studio. We don’t have a long client list or a trophy cabinet, and we won’t pretend otherwise.</p>
            <p className="lead">What we do have is a team that builds things seriously, a transparent process, and <a href="/lab/" className="ul font-bold">a Lab</a> where you can see how we think. Early clients get direct access to the people doing the work.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-20 md:py-28">
        <div className="wrap">
          <Headline className="display h-xl mb-16" lines={["How we", <span key="p" className="serif lowercase">behave</span>]} />
          <ul className="grid gap-px bg-ink/80 md:grid-cols-2">
            {principles.map(([t, d], i) => (
              <li key={t} className="bg-mist p-6 md:p-12">
                <Reveal delay={(i % 2) * 0.1}>
                  <span className="mono">0{i + 1}</span>
                  <h3 className="display h-md mt-8">{t}</h3>
                  <p className="lead mt-4 max-w-md">{d}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand tone="ink" />
    </>
  );
}
