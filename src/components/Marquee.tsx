/** Infinite, edge-faded chip marquee. Duplicated row is aria-hidden. */
export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = (k: string) => (
    <ul key={k} className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={k === "b" ? true : undefined}>
      {items.map((t, i) => (
        <li key={i} className="rounded-full border border-line bg-[var(--card)] px-5 py-2.5 text-[0.95rem] font-medium tracking-tight backdrop-blur">{t}</li>
      ))}
    </ul>
  );
  return (
    <div className={`marquee overflow-hidden ${className}`}>
      <div className="marquee-track">{row("a")}{row("b")}</div>
    </div>
  );
}
