export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = (k: string) => (
    <div key={k} className="flex shrink-0 items-center" aria-hidden={k === "b" ? true : undefined}>
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="display px-6 text-[clamp(1.73rem,4.06vw,3.25rem)]">{t}</span>
          <span className="text-ember text-[clamp(1.55rem,2.32vw,1.75rem)]" aria-hidden="true">✺</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee overflow-hidden ${className}`}>
      <div className="marquee-track">{row("a")}{row("b")}</div>
    </div>
  );
}
