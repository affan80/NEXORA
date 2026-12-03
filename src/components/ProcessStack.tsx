import { process_ } from "@/content/process";

/** Sticky, stacking cards. Pure CSS: no scroll handlers, mobile-safe. */
export function ProcessStack() {
  const tones = ["bg-paper text-ink", "bg-ember on-ember", "bg-[#1a2233] text-white", "bg-mist text-ink", "bg-paper text-ink", "bg-ember on-ember"];
  return (
    <ol className="space-y-4 pb-[10vh]">
      {process_.map((s, i) => (
        <li key={s.n} className={`stack-card rounded-3xl p-6 shadow-[0_-12px_40px_rgba(0,0,0,0.25)] md:p-12 ${tones[i]}`} style={{ "--top": `${5.5 + i * 1.1}rem`, minHeight: "clamp(13rem,38vh,20rem)" } as React.CSSProperties}>
          <div className="flex h-full flex-col justify-between gap-10">
            <div className="flex items-start justify-between gap-6">
              <span className="display text-[clamp(3.6rem,9.28vw,7.5rem)] leading-[0.8]">{s.n}</span>
              <span className="mono">Step {i + 1} / {process_.length}</span>
            </div>
            <div className="grid gap-4 md:grid-cols-2 md:items-end">
              <h3 className="display h-md md:text-[clamp(1.55rem,2.61vw,2.25rem)]">{s.title}</h3>
              <p className="lead max-w-md">{s.text}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
