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
      <PageHero eyebrow="Team" lines={["The", <span key="f" className="text-fg-3">five.</span>]} lead="Five specialists. You’ll talk to all of them if your project needs it.">
        {site.showPlaceholderNotices && <p className="hud mt-10 inline-block border border-dashed border-rule-2 px-3 py-2 text-fg-3">Placeholder profiles · edit src/content/team.ts</p>}
      </PageHero>

      <section aria-label="Team members">
        {team.map((m, i) => (
          <article key={m.id} data-section={`0${i + 1} / ${m.name}`} className="border-t border-rule py-16 md:py-24">
            <div className="wrap grid gap-10 md:grid-cols-12">
              <div className="md:col-span-4">
                <Reveal className="group md:sticky md:top-28">
                  <div className="hud flex justify-between text-fg-3"><span>Dossier ID—{m.id}</span><span>{i + 1} / 5</span></div>
                  <div className="overflow-hidden rounded-[1.2rem] relative mt-3 aspect-[4/5] overflow-hidden"><Portrait m={m} /><span className="scanline" /></div>
                </Reveal>
              </div>
              <div className="md:col-span-7 md:col-start-6">
                <Reveal><p className="hud text-fg-3">{m.role}</p></Reveal>
                <Reveal delay={0.08}><h2 className="t-h2 mt-6">{m.name}</h2></Reveal>
                <Reveal delay={0.14}><p className="t-lead mt-6">{m.specialization}</p></Reveal>
                <Reveal delay={0.2}><p className="t-body mt-6 max-w-[54ch]">{m.bio}</p></Reveal>
                <Reveal delay={0.26}>
                  <dl className="mt-10 border-t border-rule">
                    <div className="grid gap-3 border-b border-rule py-5 sm:grid-cols-[9rem_1fr]">
                      <dt className="hud text-fg-3">Stack</dt>
                      <dd className="flex flex-wrap gap-2">{m.tech.map((t) => <span key={t} className="hud border border-rule-2 px-2.5 py-1.5">{t}</span>)}</dd>
                    </div>
                    <div className="grid gap-3 border-b border-rule py-5 sm:grid-cols-[9rem_1fr]">
                      <dt className="hud text-fg-3">Links</dt>
                      <dd><SocialLinks m={m} /></dd>
                    </div>
                  </dl>
                </Reveal>
              </div>
            </div>
          </article>
        ))}
      </section>
      <CtaBand index="06" />
    </>
  );
}
