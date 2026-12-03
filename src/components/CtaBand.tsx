import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Headline, Reveal } from "./Reveal";
import { site } from "@/content/site";

/** Closing call-to-action. `tone` kept for API compatibility with existing pages. */
export function CtaBand(_props: { tone?: "ember" | "ink" } = {}) {
  void _props;
  return (
    <section className="px-3 pb-3 pt-10 sm:px-5 md:pt-16">
      <div className="on-ink noise relative mx-auto max-w-[1280px] overflow-hidden rounded-[2rem] bg-ink px-6 py-20 text-center text-paper md:py-28">
        <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
        <div className="grid-bg" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl">
          <Reveal><p className="eyebrow mb-8">Ready when you are</p></Reveal>
          <Headline className="display h-xl" lines={["Let’s build something", <span key="m" className="serif">worth shipping.</span>]} />
          <Reveal delay={0.3}><p className="lead mx-auto mt-6 max-w-xl">Tell us what you’re trying to build. We read every enquiry, and if we’re not the right fit we’ll say so.</p></Reveal>
          <Reveal delay={0.4} className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact/" className="btn btn-solid">Start a project <ArrowRight size={16} aria-hidden="true" /></Link>
            <a href={`mailto:${site.email}`} className="btn">{site.email}</a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
