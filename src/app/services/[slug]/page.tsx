import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, services } from "@/content/services";
import { Headline, Reveal } from "@/components/Reveal";
import { Glyph } from "@/components/Glyph";
import { CtaBand } from "@/components/CtaBand";

export const dynamicParams = false;
export function generateStaticParams() { return services.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? { title: s.title, description: s.short, alternates: { canonical: `/services/${s.slug}/` } } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const i = services.indexOf(s);
  const next = services[(i + 1) % services.length];

  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-36 md:pt-48">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal><p className="mono mb-8"><Link href="/services/" className="ul">Services</Link> / {String(i + 1).padStart(2, "0")}</p></Reveal>
            <Headline as="h1" delay={0.4} className="display text-[clamp(1.55rem,5.8vw,5.25rem)]" lines={s.title.split(" ").reduce<string[]>((a, w) => (a.length && (a[a.length - 1] + " " + w).length < 13 ? [...a.slice(0, -1), a[a.length - 1] + " " + w] : [...a, w]), [])} />
            <Reveal delay={0.7}><p className="lead mt-10 max-w-2xl">{s.intro}</p></Reveal>
          </div>
          <Reveal delay={0.5} className="lg:col-span-4">
            <div className="grid aspect-square place-items-center rounded-[2rem] bg-ember text-ink"><Glyph index={i} className="h-3/4 w-3/4" /></div>
          </Reveal>
        </div>
      </section>

      <section className="on-ink bg-ink py-20 text-paper md:py-24">
        <div className="wrap grid gap-12 md:grid-cols-12">
          <Headline className="display h-lg md:col-span-4" lines={["What we", <span key="d" className="serif lowercase text-ember">do</span>]} />
          <ul className="grid gap-x-10 md:col-span-8 md:grid-cols-2">
            {s.what.map((w, k) => (
              <li key={w}><Reveal delay={(k % 2) * 0.08} className="flex gap-4 border-t border-paper/25 py-5 text-xl font-semibold leading-snug"><span className="mono pt-1.5 text-ember">0{k + 1}</span>{w}</Reveal></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="wrap">
          <Headline className="display h-lg mb-14" lines={["How we", <span key="a" className="serif lowercase">approach it</span>]} />
          <ul className="grid gap-6 md:grid-cols-3">
            {s.approach.map((a, k) => (
              <li key={a.title}><Reveal delay={k * 0.1} className="h-full rounded-3xl bg-mist p-8"><span className="mono">0{k + 1}</span><h3 className="display h-md mt-10">{a.title}</h3><p className="mt-4 font-medium text-ink/75">{a.text}</p></Reveal></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-ink py-16 md:py-24">
        <div className="wrap grid gap-12 md:grid-cols-3">
          <Reveal><h2 className="mono mb-5">Tools &amp; stack</h2><ul className="flex flex-wrap gap-2">{s.stack.map((t) => <li key={t} className="rounded-full border border-ink px-4 py-2 text-sm font-semibold">{t}</li>)}</ul></Reveal>
          <Reveal delay={0.1}><h2 className="mono mb-5">You receive</h2><ul className="space-y-3 font-semibold">{s.deliverables.map((t) => <li key={t} className="flex gap-3"><span className="text-ember" aria-hidden="true">●</span>{t}</li>)}</ul></Reveal>
          <Reveal delay={0.2}><h2 className="mono mb-5">A good fit when</h2><ul className="space-y-3 font-semibold">{s.fit.map((t) => <li key={t} className="flex gap-3"><span className="text-ember" aria-hidden="true">→</span>{t}</li>)}</ul></Reveal>
        </div>
      </section>

      <Link href={`/services/${next.slug}/`} className="group block bg-mist py-16 md:py-24">
        <div className="wrap">
          <p className="mono mb-4">Next service</p>
          <p className="display h-xl transition-transform duration-500 group-hover:translate-x-4">{next.title} →</p>
        </div>
      </Link>
      <CtaBand />
    </>
  );
}
