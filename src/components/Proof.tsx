import Link from "next/link";
import { Headline, Reveal } from "./Reveal";

/** Katana's "Institutional-grade" block, rebuilt on promises we actually make (no invented metrics). */
const big = [
  { v: "100%", k: "Code & IP you own", s: "Delivered in your repositories" },
  { v: "Weekly", k: "Visible progress", s: "Small, reviewed increments" },
  { v: "Written", k: "Scope before work", s: "Including permission for any testing" },
];
const small = [
  { t: "Security by default", d: "Threat modelling and review are part of delivery, not a checklist bolted on at the end.", href: "/services/cybersecurity/", l: "Security approach" },
  { t: "Documented handover", d: "Runbooks, documentation and a walkthrough, so you are never locked in to us.", href: "/studio/", l: "How we behave" },
  { t: "Direct access", d: "The people you speak to are the people doing the work. No account layers.", href: "/team/", l: "Meet the five" },
];

export function Proof() {
  return (
    <div>
      <Headline className="t-h1" lines={["Built properly,", <span key="p" className="text-fg-3">and built to prove it.</span>]} />
      <ul className="mt-12 grid gap-4 md:grid-cols-3">
        {big.map((b, i) => (
          <li key={b.k}>
            <Reveal delay={i * 0.08} className="h-full">
              <div className="beam grid h-full min-h-[15rem] place-items-center px-6 py-10 text-center text-white">
                <div>
                  <p className="text-[clamp(2.8rem,4.6vw,4.2rem)] font-normal leading-none tracking-[-0.05em]">{b.v}</p>
                  <p className="hud mt-5 text-white/90">{b.k}</p>
                  <p className="mt-2 text-[0.9rem] text-white/60">{b.s}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
        {small.map((c, i) => (
          <li key={c.t}>
            <Reveal delay={i * 0.08} className="h-full">
              <div className="surface flex h-full min-h-[15rem] flex-col justify-between rounded-[1.4rem] p-7">
                <div>
                  <p className="text-[clamp(1.5rem,2.2vw,2rem)] leading-tight tracking-[-0.03em]">{c.t}</p>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-fg-2">{c.d}</p>
                </div>
                <Link href={c.href} className="mt-8 text-[0.92rem] text-ice transition-opacity hover:opacity-80">{c.l}</Link>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
