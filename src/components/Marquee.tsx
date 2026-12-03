export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = (k: string) => (
    <div key={k} className="flex shrink-0 items-center" aria-hidden={k === "b" ? true : undefined}>
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="display px-6 text-[clamp(2.4rem,7vw,6.5rem)]">{t}</span>
          <span className="text-ember text-[clamp(1.5rem,4vw,3.5rem)]" aria-hidden="true">✺</span>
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
