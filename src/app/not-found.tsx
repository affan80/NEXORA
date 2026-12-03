import Link from "next/link";
import { Scramble } from "@/components/Scramble";
import { Logo } from "@/components/Logo";

export default function NotFound() {
  return (
    <section data-section="404 / Signal lost" className="grid min-h-[100svh] place-items-center px-6 text-center">
      <div>
        <Logo className="mx-auto h-10 w-10 text-fg-3" />
        <p className="hud mt-8 text-fg-3">Error 404 — no route</p>
        <h1 className="t-hero mt-6"><Scramble text="Signal" /><br /><span className="text-fg-3"><Scramble text="lost." delay={0.25} /></span></h1>
        <p className="t-body mx-auto mt-8 max-w-[34ch]">The page you were looking for isn’t here. It may have moved, or it never existed.</p>
        <Link href="/" className="hb mt-10">Return to index <span className="arr">→</span></Link>
      </div>
    </section>
  );
}
