import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Headline, Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { CopyEmail } from "@/components/CopyEmail";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Contact", description: "Tell us about your project. We read every enquiry." };

const next = [
  ["We read it", "Every enquiry is read by the people who would do the work."],
  ["We reply with questions", "Usually about goals, users and constraints."],
  ["A short discovery", "We agree on the problem before anyone estimates."],
];

export default function Contact() {
  return (
    <section data-section="00 / Contact" className="pb-28 pt-32 md:pt-40">
      <div className="wrap">
        <SectionHead index="00" label="Contact" note="Form NX-01" />
        <div className="mt-14 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Headline as="h1" delay={0.1} className="t-h1 !text-[clamp(2.4rem,4.4vw,5rem)]" lines={["Let’s make", "something", <span key="m" className="text-ice">matter.</span>]} />
            <Reveal delay={0.35}>
              <p className="t-body mt-10 max-w-[38ch]">Tell us what you’re trying to build. We read every enquiry, and if we’re not the right fit we’ll say so.</p>
              <div className="mt-6 text-[1.1rem]"><CopyEmail /></div>
              {site.location && <p className="hud mt-3 text-fg-3">{site.location}</p>}
            </Reveal>
            <Reveal delay={0.45}>
              <p className="hud mt-16 text-fg-3">What happens next</p>
              <ol className="mt-4 border-t border-rule">
                {next.map(([t, d], i) => (
                  <li key={t} className="grid grid-cols-[3rem_1fr] gap-3 border-b border-rule py-5">
                    <span className="hud num pt-1 text-ice">0{i + 1}</span>
                    <div><p className="text-[1.05rem]">{t}</p><p className="t-body mt-1">{d}</p></div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
          <Reveal delay={0.3} className="lg:col-span-6 lg:col-start-7">
            <div className="overflow-hidden rounded-[1.2rem] border border-rule bg-bg-2 p-6 md:p-10">
              <div className="hud mb-8 flex justify-between text-fg-3"><span>Project enquiry</span><span><span className="text-ice">*</span> required</span></div>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
