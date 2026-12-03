import { site } from "@/content/site";
import { Headline, Reveal } from "./Reveal";

export function Legal({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <section className="pb-24 pt-36 md:pt-48">
      <div className="wrap grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <Headline as="h1" delay={0.3} className="display h-xl" lines={[title]} />
          <Reveal delay={0.6}><p className="mono mt-6">Last updated {updated}</p></Reveal>
        </div>
        <Reveal delay={0.4} className="max-w-2xl space-y-8 text-lg leading-relaxed md:col-span-7 [&_h2]:display [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:leading-none [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6">
          <p className="rounded-xl border border-dashed border-ink p-4 text-base">
            <strong>Draft for review.</strong> This text is a starting point written for {site.name}. Have it reviewed by a qualified professional and fill in the bracketed details before launch.
          </p>
          {children}
        </Reveal>
      </div>
    </section>
  );
}
