import { Reveal } from "./Reveal";

const stack = ["Next.js", "TypeScript", "Python", "Go", "PostgreSQL", "AWS", "Terraform", "Kubernetes", "React Native", "Figma"];

/** In place of a "Trusted by" logo wall (we have no clients to show yet): the tools we build with. */
export function StackGrid() {
  return (
    <section data-section="02 / Stack" aria-labelledby="stack-h" className="py-20 md:py-28">
      <div className="wrap text-center">
        <h2 id="stack-h" className="hud text-fg-3">Built with</h2>
        <ul className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-5">
          {stack.map((t, i) => (
            <li key={t}>
              <Reveal delay={(i % 5) * 0.05}>
                <span className="text-[clamp(1.2rem,1.9vw,1.75rem)] font-medium tracking-[-0.03em] text-fg-3 transition-colors duration-500 hover:text-fg">{t}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
