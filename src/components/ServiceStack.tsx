import Link from "next/link";
import { services } from "@/content/services";
import { Glyph } from "./Glyph";
import { Headline, Reveal } from "./Reveal";

/**
 * Capabilities as a vertically drifting stack of glowing cards (after Katana's
 * "Trade the market" list). Pauses on hover; every card links to its spec sheet.
 */
export function ServiceStack() {
  const Card = ({ i, hidden }: { i: number; hidden?: boolean }) => {
    const s = services[i];
    return (
      <Link
        href={`/services/${s.slug}/`}
        tabIndex={hidden ? -1 : undefined}
        aria-hidden={hidden || undefined}
        className="glow-card flex items-center gap-4 px-5 py-4"
      >
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-rule-2 bg-bg-2 text-fg"><Glyph index={i} className="h-6 w-6" /></span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            <span className="truncate text-[1.05rem] font-medium tracking-[-0.01em]">{s.title}</span>
            <span className="tag shrink-0 !px-1.5 !py-0.5 text-fg-3">{String(i + 1).padStart(2, "0")}</span>
          </span>
          <span className="mt-0.5 block truncate text-[0.85rem] text-fg-3">{s.stack.slice(0, 3).join(" · ")}</span>
        </span>
        <span className="hidden text-right sm:block">
          <span className="block text-[0.95rem] font-medium">{s.what.length} scopes</span>
          <span className="hud block text-ice">View spec →</span>
        </span>
      </Link>
    );
  };

  return (
    <div className="grid items-center gap-14 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <Headline className="t-h1" lines={["Eight disciplines.", <span key="r" className="text-fg-3">One roof.</span>]} />
        <Reveal delay={0.15}>
          <p className="t-body mt-6 max-w-[36ch]">Pick one, or combine several. Most projects need more than one, and that’s the point of being a team.</p>
          <Link href="/services/" className="hb mt-8">Full capability index <span className="arr">→</span></Link>
        </Reveal>
      </div>
      <div className="vstack relative h-[34rem] overflow-hidden lg:col-span-7">
        <ul className="vstack-track space-y-3 px-2 py-2">
          {[0, 1].map((rep) => services.map((s, i) => <li key={`${rep}-${s.slug}`}><Card i={i} hidden={rep === 1} /></li>))}
        </ul>
      </div>
    </div>
  );
}
