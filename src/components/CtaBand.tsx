import Link from "next/link";
import { Headline, Reveal } from "./Reveal";
import { site } from "@/content/site";

export function CtaBand({ tone = "ember" }: { tone?: "ember" | "ink" }) {
  const cls = tone === "ember" ? "bg-ember text-ink" : "on-ink bg-ink text-paper";
  return (
    <section className={`${cls} py-20 md:py-28`}>
      <div className="wrap">
        <Headline className="display h-xl" lines={["Let’s make", "something", <span key="m" className="serif lowercase">matter.</span>]} />
        <Reveal className="mt-12 flex flex-wrap items-center gap-6">
          <Link href="/contact/" className={`btn text-lg ${tone === "ember" ? "btn-solid" : "btn-ember"}`}>Start a project →</Link>
          <a href={`mailto:${site.email}`} className="ul text-xl font-semibold">{site.email}</a>
        </Reveal>
      </div>
    </section>
  );
}
