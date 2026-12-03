import Link from "next/link";
import { Reveal } from "./Reveal";
import { CopyEmail } from "./CopyEmail";

/** Closing call to action: rounded panel with chevron light beams (after Katana's closing block). */
export function CtaBand({ index = "07" }: { index?: string }) {
  return (
    <section data-section={`${index} / Next step`} className="py-20 md:py-28">
      <div className="wrap">
        <Reveal>
          <div className="beam !rounded-[2rem] px-6 py-24 text-center before:!hidden md:py-36">
            <div className="chevrons" aria-hidden="true" />
            <p className="hud text-[var(--beam-fg-2)]">Enquiries open</p>
            <h2 className="t-h1 mx-auto mt-6 max-w-[16ch]">Let’s build something worth shipping.</h2>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Link href="/contact/" className="hb hb-ice">Start a project</Link>
              <Link href="/services/" className="hb !border-[var(--beam-line)] !bg-transparent !text-[var(--beam-fg)]">Capabilities</Link>
            </div>
            <div className="mt-8 text-[0.95rem] text-[var(--beam-fg-2)] [&_button]:!text-[var(--beam-fg-2)]"><CopyEmail /></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
