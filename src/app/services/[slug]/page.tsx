import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, services } from "@/content/services";
import { Headline, Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { Glyph } from "@/components/Glyph";
import { CtaBand } from "@/components/CtaBand";

export const dynamicParams = false;
export function generateStaticParams() { return services.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? { title: s.title, description: s.short, alternates: { canonical: `/services/${s.slug}/` } } : {};
}

/** Each service is presented as an engineering spec sheet. */
export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const i = services.indexOf(s);
  const nn = String(i + 1).padStart(2, "0");
  const next = services[(i + 1) % services.length];
  const words = s.title.split(" ");

  return (
    <>
      <section data-section={`${nn} / ${s.title}`} className="pb-20 pt-32 md:pt-40">
        <div className="wrap">
          <div className="hud flex items-center gap-4 text-fg-3">
            <Link href="/services/" className="lnk text-fg-2">Capabilities</Link>
            <span>/</span>
            <span>Spec sheet {nn} of 08</span>
            <span className="h-px flex-1 bg-rule" aria-hidden="true" />
            <span className="hidden sm:inline">Rev. A</span>
          </div>
          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Headline as="h1" delay={0.1} className="t-h1" lines={words.length > 2 ? [words.slice(0, -1).join(" "), words.at(-1)!] : words} />
              <Reveal delay={0.35}><p className="t-lead mt-10 max-w-[44ch] text-fg-2">{s.intro}</p></Reveal>
            </div>
            <Reveal delay={0.25} className="lg:col-span-4">
              <figure className="group">
                <div className="hud flex justify-between text-fg-3"><span>Fig.{nn}</span><span>Schematic</span></div>
                <div className="overflow-hidden rounded-[1.2rem] relative mt-3 grid aspect-square place-items-center overflow-hidden border border-rule bg-bg-2 text-fg">
                  <Glyph index={i} className="h-1/2 w-1/2" />
                  <span className="scanline scan-on" />
                </div>
                <figcaption className="hud mt-3 text-fg-3">Illustrative · not a client diagram</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <section data-section="01 / Scope" className="border-t border-rule py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHead index="01" label="Scope" /><h2 className="t-h2 mt-8">What we do</h2></div>
          <ol className="grid gap-x-[var(--gutter)] lg:col-span-7 lg:col-start-6 md:grid-cols-2">
            {s.what.map((w, k) => (
              <li key={w}>
                <Reveal delay={(k % 2) * 0.08} className="flex gap-5 border-t border-rule py-5">
                  <span className="hud num pt-1 text-ice">{String(k + 1).padStart(2, "0")}</span>
                  <span className="text-[1.08rem] leading-snug">{w}</span>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section data-section="02 / Approach" className="border-t border-rule py-20 md:py-28">
        <div className="wrap">
          <SectionHead index="02" label="Approach" note="Three principles" />
          <ul className="mt-12 grid md:grid-cols-3">
            {s.approach.map((a, k) => (
              <li key={a.title} className="border-rule py-8 md:border-l md:px-8 md:py-2 md:first:border-l-0 md:first:pl-0">
                <Reveal delay={k * 0.1}>
                  <span className="hud text-fg-3">P.{String(k + 1).padStart(2, "0")}</span>
                  <h3 className="t-h3 mt-8">{a.title}</h3>
                  <p className="t-body mt-3">{a.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-section="03 / Data" className="border-t border-rule py-20 md:py-28">
        <div className="wrap">
          <SectionHead index="03" label="Data sheet" />
          <dl className="mt-12 border-t border-rule">
            <Reveal className="grid gap-4 border-b border-rule py-7 md:grid-cols-12">
              <dt className="hud text-fg-3 md:col-span-3">Tools & stack</dt>
              <dd className="flex flex-wrap gap-2 md:col-span-9">{s.stack.map((t) => <span key={t} className="hud border border-rule-2 px-3 py-2">{t}</span>)}</dd>
            </Reveal>
            <Reveal className="grid gap-4 border-b border-rule py-7 md:grid-cols-12">
              <dt className="hud text-fg-3 md:col-span-3">You receive</dt>
              <dd className="md:col-span-9"><ul className="space-y-2.5">{s.deliverables.map((t) => <li key={t} className="flex gap-4 text-[1.05rem]"><span className="text-ice" aria-hidden="true">■</span>{t}</li>)}</ul></dd>
            </Reveal>
            <Reveal className="grid gap-4 border-b border-rule py-7 md:grid-cols-12">
              <dt className="hud text-fg-3 md:col-span-3">A good fit when</dt>
              <dd className="md:col-span-9"><ul className="space-y-2.5">{s.fit.map((t) => <li key={t} className="flex gap-4 text-[1.05rem]"><span className="text-fg-3" aria-hidden="true">→</span>{t}</li>)}</ul></dd>
            </Reveal>
          </dl>
        </div>
      </section>

      <Link href={`/services/${next.slug}/`} className="row group relative isolate block border-t border-rule py-20 md:py-28" data-cursor="Next">
        <span className="row-fill" aria-hidden="true" />
        <div className="wrap">
          <p className="hud text-fg-3">Next spec — {String(((i + 1) % services.length) + 1).padStart(2, "0")} / 08</p>
          <p className="row-t t-h1 mt-6">{next.title} <span className="row-a inline-block">→</span></p>
        </div>
      </Link>
      <CtaBand index="04" />
    </>
  );
}
