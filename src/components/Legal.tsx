import { site } from "@/content/site";
import { Headline, Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function Legal({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <section data-section={`00 / ${title}`} className="pb-28 pt-32 md:pt-40">
      <div className="wrap">
        <SectionHead index="00" label={title} note={`Updated ${updated}`} />
        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Headline as="h1" delay={0.1} className="t-h1" lines={[title]} />
              <p className="hud mt-6 text-fg-3">Last updated {updated}</p>
            </div>
          </div>
          <Reveal delay={0.2} className="prose-nx lg:col-span-7 lg:col-start-6">
            <p className="hud border border-dashed border-rule-2 p-4 !text-fg-2">
              Draft for review. This text is a starting point written for {site.name}. Have it reviewed by a qualified professional and fill in the bracketed details before launch.
            </p>
            {children}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
