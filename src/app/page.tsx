import Link from "next/link";
import { ArrowRight, BadgeCheck, FileText, Handshake, Layers, ShieldCheck, Users } from "lucide-react";
import { HeroDashboard } from "@/components/HeroDashboard";
import { Headline, Reveal } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";
import { ServicesBento } from "@/components/ServicesBento";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { LabGrid } from "@/components/LabGrid";
import { TeamRoster } from "@/components/TeamRoster";
import { SpotlightGrid } from "@/components/SpotlightGrid";
import { Faq, type FaqItem } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";

const stack = ["Next.js", "React", "TypeScript", "Node.js", "Python", "Go", "PostgreSQL", "Redis", "AWS", "Google Cloud", "Docker", "Terraform", "Kubernetes", "React Native", "Figma"];

const pillars = [
  { icon: Layers, title: "One team, whole lifecycle", text: "Design, engineering, security and infrastructure sit at the same table, so nothing gets lost in a hand-off." },
  { icon: ShieldCheck, title: "Security from the first sketch", text: "Threat modelling and review are part of delivery, not a checklist bolted on before launch." },
  { icon: FileText, title: "Written scope, no surprises", text: "Goals, architecture and trade-offs are documented with reasoning so you can challenge them early." },
  { icon: Users, title: "Direct access to the builders", text: "The people you speak to are the people doing the work. No account layers, no relay." },
];

const models = [
  { name: "Fixed-scope project", tag: "Most common", text: "A clearly defined product, site or system with agreed milestones, delivered and handed over with documentation.", points: ["Written scope and plan", "Weekly demos", "Full handover"] },
  { name: "Dedicated squad", tag: "Ongoing", text: "A cross-functional slice of the team embedded with yours for continuous product development.", points: ["Design + engineering together", "Flexible priorities", "Monthly review"], featured: true },
  { name: "Advisory & review", tag: "Short engagement", text: "Independent architecture, security or technology review when a decision is expensive to get wrong.", points: ["Written assessment", "Prioritised roadmap", "Walkthrough session"] },
];

const faqs: FaqItem[] = [
  { q: "We’re a new studio. Why should we trust you?", a: "You shouldn’t take it on faith. We show our thinking in the Lab, put scope and reasoning in writing, and give early clients direct access to the people doing the work. We would rather earn trust with honest work than borrow it with big claims." },
  { q: "What kinds of projects do you take on?", a: "Websites and web apps, custom software and APIs, mobile apps, security reviews, AI and automation features, cloud infrastructure, product design and technical consulting. Most projects combine several of these." },
  { q: "How does a project start?", a: "Send us a short brief through the contact form. We reply with questions, then a short discovery to agree on goals and constraints before any estimate is given." },
  { q: "Do we own the code and designs?", a: "Yes. Work is delivered in your repositories with documentation and a handover session, so you are never locked in to us." },
  { q: "Can you work with our existing team or codebase?", a: "Yes. We regularly audit, modernise and extend existing systems, and can embed alongside your engineers." },
  { q: "How do you handle security testing?", a: "Only on systems you own or have given written permission to test, with a defined scope agreed up front. Findings are ranked by real risk and come with clear fixes." },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
        <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
        <div className="grid-bg" aria-hidden="true" />
        <div className="wrap relative">
          <div className="mx-auto max-w-4xl text-center">
            <Reveal>
              <Link href="/studio/" className="eyebrow group mb-8 transition-colors hover:border-[var(--ember)]">
                Five disciplines · one team <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </Reveal>
            <Headline as="h1" delay={0.15} className="display h-mega" lines={["Ideas deserve", <span key="b">better <span className="serif">engineering.</span></span>]} />
            <Reveal delay={0.55}>
              <p className="lead mx-auto mt-7 max-w-2xl">
                Five engineers and designers working as one team. We build software, secure it, automate it and ship it, so your idea gets the engineering it deserves.
              </p>
            </Reveal>
            <Reveal delay={0.7} className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link href="/contact/" className="btn btn-solid px-6 py-3.5 text-base">Start a project <ArrowRight size={16} aria-hidden="true" /></Link>
              <Link href="/services/" className="btn px-6 py-3.5 text-base">Explore services</Link>
            </Reveal>
            <Reveal delay={0.85}>
              <ul className="mono mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 opacity-60">
                {["Written scope", "Direct access to engineers", "Handover included"].map((t) => <li key={t} className="flex items-center gap-2"><BadgeCheck size={14} aria-hidden="true" />{t}</li>)}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.9} className="mt-16 md:mt-20"><HeroDashboard /></Reveal>
        </div>
      </section>

      {/* TECH */}
      <section aria-label="Technology we work with" className="border-y border-line py-10">
        <p className="mono mb-6 text-center opacity-50">Technology we work with</p>
        <Marquee items={stack} />
      </section>

      {/* PILLARS */}
      <section className="py-24 md:py-32">
        <div className="wrap">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <Reveal><p className="eyebrow mb-6">Why NEXORA</p></Reveal>
            <Headline className="display h-xl" lines={["A small team that", <span key="w" className="serif">owns the outcome.</span>]} />
          </div>
          <SpotlightGrid as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 0.07} className="h-full">
                  <div className="card h-full p-6">
                    <span className="icon-tile"><p.icon size={20} aria-hidden="true" /></span>
                    <h3 className="display h-md mt-8">{p.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed opacity-65">{p.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </SpotlightGrid>
        </div>
      </section>

      {/* SERVICES */}
      <section className="pb-24 md:pb-32" id="services">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Reveal><p className="eyebrow mb-6">What we do</p></Reveal>
              <Headline className="display h-xl" lines={["Eight disciplines.", <span key="s" className="serif">One roof.</span>]} />
            </div>
            <Reveal><p className="lead max-w-sm">Pick one, or combine several. Most projects need more than one, and that’s the point of being a team.</p></Reveal>
          </div>
          <ServicesBento />
        </div>
      </section>

      {/* PROCESS */}
      <section className="relative overflow-hidden border-y border-line bg-mist py-24 md:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal><p className="eyebrow mb-6">How we work</p></Reveal>
              <Headline className="display h-xl" lines={["Six steps.", <span key="p" className="serif">No surprises.</span>]} />
              <Reveal delay={0.2}><p className="lead mt-6 max-w-md">A transparent process from first conversation to production, with something you can see every week.</p></Reveal>
              <Reveal delay={0.3}><Link href="/contact/" className="btn btn-solid mt-8">Start with discovery <ArrowRight size={16} aria-hidden="true" /></Link></Reveal>
            </div>
          </div>
          <div className="lg:col-span-7"><ProcessTimeline /></div>
        </div>
      </section>

      {/* ENGAGEMENT */}
      <section className="py-24 md:py-32">
        <div className="wrap">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <Reveal><p className="eyebrow mb-6">Ways to work together</p></Reveal>
            <Headline className="display h-xl" lines={["Engagement that", <span key="e" className="serif">fits your stage.</span>]} />
          </div>
          <SpotlightGrid as="ul" className="grid gap-4 lg:grid-cols-3">
            {models.map((m, i) => (
              <li key={m.name}>
                <Reveal delay={i * 0.08} className="h-full">
                  <div className={`card flex h-full flex-col p-7 ${m.featured ? "!border-[color-mix(in_srgb,var(--ember)_50%,var(--line))] shadow-[0_30px_80px_-30px_var(--ember)]" : ""}`}>
                    <div className="flex items-center justify-between"><span className="icon-tile"><Handshake size={20} aria-hidden="true" /></span><span className={`mono rounded-full px-3 py-1 ${m.featured ? "bg-ember text-[var(--on-accent)]" : "border border-line-strong"}`}>{m.tag}</span></div>
                    <h3 className="display h-md mt-8">{m.name}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed opacity-65">{m.text}</p>
                    <ul className="mt-6 space-y-2.5 border-t border-line pt-6 text-[0.92rem]">
                      {m.points.map((p) => <li key={p} className="flex items-center gap-3"><BadgeCheck size={16} className="text-ember" aria-hidden="true" />{p}</li>)}
                    </ul>
                    <Link href="/contact/" className={`btn mt-8 w-full ${m.featured ? "btn-solid" : ""}`}>Talk to us <ArrowRight size={15} aria-hidden="true" /></Link>
                  </div>
                </Reveal>
              </li>
            ))}
          </SpotlightGrid>
        </div>
      </section>

      {/* LAB */}
      <section className="border-t border-line py-24 md:py-32">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Reveal><p className="eyebrow mb-6">The Lab</p></Reveal>
              <Headline className="display h-xl" lines={["Things we’re", <span key="l" className="serif">trying.</span>]} />
            </div>
            <Reveal className="max-w-sm">
              <p className="lead">We’re a new studio with no client portfolio yet, so this is where we show our thinking. Every entry says exactly what stage it is at.</p>
              <Link href="/lab/" className="btn mt-6">All experiments <ArrowRight size={15} aria-hidden="true" /></Link>
            </Reveal>
          </div>
          <LabGrid limit={3} />
        </div>
      </section>

      {/* TEAM */}
      <section className="border-t border-line bg-mist py-24 md:py-32">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Reveal><p className="eyebrow mb-6">The team</p></Reveal>
              <Headline className="display h-xl" lines={["Five people.", <span key="t" className="serif">One table.</span>]} />
            </div>
            <Reveal><Link href="/team/" className="btn">Meet the team <ArrowRight size={15} aria-hidden="true" /></Link></Reveal>
          </div>
          <TeamRoster />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 md:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal><p className="eyebrow mb-6">FAQ</p></Reveal>
            <Headline className="display h-xl" lines={["Questions,", <span key="f" className="serif">answered.</span>]} />
            <Reveal delay={0.2}><p className="lead mt-6 max-w-xs">Something else? <Link href="/contact/" className="ul font-semibold text-ember">Ask us directly</Link>.</p></Reveal>
          </div>
          <Reveal className="lg:col-span-8"><Faq items={faqs} /></Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
