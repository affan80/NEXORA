import Link from "next/link";
import { Headline, Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";
import { CopyEmail } from "./CopyEmail";
import { Magnetic } from "./Magnetic";

/** Closing call to action with the round "core" button (rotating label, magnetic). */
export function CtaBand({ index = "07" }: { index?: string }) {
  return (
    <section data-section={`${index} / Next step`} className="border-t border-rule py-24 md:py-36">
      <div className="wrap">
        <SectionHead index={index} label="Next step" note="Enquiries open" />
        <div className="mt-14 grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Headline className="t-h1" lines={["Let’s build", "something worth", <span key="s" className="text-ice">shipping.</span>]} />
            <Reveal delay={0.25} className="mt-10 flex flex-wrap items-baseline gap-x-8 gap-y-3">
              <CopyEmail className="text-[1.05rem]" />
              <span className="hud text-fg-3">We read every enquiry. If we’re not the right fit, we’ll say so.</span>
            </Reveal>
          </div>
          <div className="flex lg:col-span-4 lg:justify-end">
            <Magnetic>
              <Link href="/contact/" className="disc" data-cursor="hide">
                <svg className="disc-ring" viewBox="0 0 200 200" aria-hidden="true">
                  <defs><path id="nx-disc-path" d="M100,100 m-84,0 a84,84 0 1,1 168,0 a84,84 0 1,1 -168,0" /></defs>
                  <text fill="currentColor" fontSize="11" fontFamily="var(--f-mono)" letterSpacing="2">
                    <textPath href="#nx-disc-path" textLength="520" lengthAdjust="spacing">START A PROJECT · START A PROJECT · START A PROJECT ·</textPath>
                  </text>
                </svg>
                <svg className="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
                <span className="sr-only">Start a project</span>
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
