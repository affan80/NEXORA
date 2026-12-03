import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Portrait } from "@/components/Portrait";
import { SocialLinks } from "@/components/SocialLinks";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { team } from "@/content/team";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Team", description: "The five people behind NEXORA and what each of them is best at." };

export default function Team() {
  return (
    <>
      <PageHero eyebrow="Team" lines={["The", <span key="f" className="serif lowercase text-ember">five.</span>]} lead="Five specialists. You’ll talk to all of them if your project needs it." />
      {site.showPlaceholderNotices && (
        <div className="wrap"><p className="mono mb-10 inline-block rounded-full border border-dashed border-ink px-4 py-2">Placeholder profiles · edit src/content/team.ts</p></div>
      )}
      <section aria-label="Team members">
        {team.map((m, i) => (
          <article key={m.id} className={`${i % 2 ? "on-ink bg-ink text-paper" : "bg-paper"} border-t border-current/20 py-16 md:py-28`}>
            <div className={`wrap grid gap-10 md:grid-cols-12 ${i % 2 ? "" : ""}`}>
              <div className={`md:col-span-4 ${i % 2 ? "md:order-2 md:col-start-9" : ""}`}>
                <Reveal className="md:sticky md:top-28"><div className="aspect-[4/5] overflow-hidden rounded-3xl"><Portrait m={m} /></div></Reveal>
              </div>
              <div className={`md:col-span-7 ${i % 2 ? "md:order-1" : "md:col-start-6"}`}>
                <Reveal><span className="display text-[clamp(3.6rem,9.28vw,7.5rem)] leading-[0.8] text-ember">{m.id}</span></Reveal>
                <Reveal delay={0.1}><h2 className="display h-lg mt-6">{m.name}</h2></Reveal>
                <Reveal delay={0.15}><p className="mono mt-5">{m.role}</p><p className="serif mt-3 text-3xl md:text-4xl">{m.specialization}</p></Reveal>
                <Reveal delay={0.2}><p className="lead mt-8 max-w-xl">{m.bio}</p></Reveal>
                <Reveal delay={0.25}>
                  <ul className="mono mt-8 flex flex-wrap gap-2">{m.tech.map((t) => <li key={t} className="rounded-full border border-current/50 px-3 py-1.5">{t}</li>)}</ul>
                  <SocialLinks m={m} className="mt-8" />
                </Reveal>
              </div>
            </div>
          </article>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
