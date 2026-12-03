import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/content/services";
import { PageHero } from "@/components/PageHero";
import { Glyph } from "@/components/Glyph";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Services", description: "Web, software, mobile, cybersecurity, AI, cloud, design and consulting from one multidisciplinary team." };

const tones = ["bg-paper text-ink", "bg-ember on-ember", "on-ink bg-ink text-paper", "on-ink bg-[#1a2233] text-paper", "bg-mist text-ink", "bg-ember on-ember", "on-ink bg-ink text-paper", "bg-paper text-ink"];

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" lines={["Eight ways", "we can", <span key="h" className="serif lowercase text-ember">help.</span>]} lead="Most projects need more than one. That’s the point of being a team, not a menu." />
      <section className="pb-24" aria-label="All services">
        {services.map((s, i) => (
          <article key={s.slug} className={`stack-card ${tones[i]} rounded-t-[2rem] border-t border-current/20`} style={{ "--top": `${i * 0.6}rem` } as React.CSSProperties}>
            <div className="wrap grid min-h-[60svh] gap-8 py-10 md:grid-cols-12 md:py-14">
              <div className="flex flex-col justify-between md:col-span-7">
                <span className="mono">{String(i + 1).padStart(2, "0")} / 08</span>
                <div className="my-10">
                  <h2 className="display h-xl"><Link href={`/services/${s.slug}/`} className="ul">{s.title}</Link></h2>
                  <p className="lead mt-6 max-w-xl">{s.short}</p>
                </div>
                <ul className="mono grid gap-2 sm:grid-cols-2">{s.what.slice(0, 4).map((w) => <li key={w} className="flex gap-2"><span aria-hidden="true">+</span>{w}</li>)}</ul>
              </div>
              <div className="flex flex-col items-start justify-between gap-8 md:col-span-4 md:col-start-9 md:items-end">
                <Glyph index={i} className="h-40 w-40 md:h-72 md:w-72" />
                <Link href={`/services/${s.slug}/`} className="btn text-lg">Explore {s.title.split(" ")[0]} →</Link>
              </div>
            </div>
          </article>
        ))}
      </section>
      <Reveal className="sr-only"><p>End of services</p></Reveal>
      <CtaBand tone="ink" />
    </>
  );
}
