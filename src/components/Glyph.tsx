/** Abstract line glyph per service (index 0-7). Uses currentColor + --ember. */
export function Glyph({ index, className = "" }: { index: number; className?: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  const e = "var(--ember)";
  const art = [
    <g key={0}><rect x="20" y="40" width="160" height="120" rx="8" {...p} /><path d="M20 70h160" {...p} /><circle cx="38" cy="55" r="4" fill={e} /><rect x="40" y="90" width="70" height="50" fill={e} stroke="none" /><path d="M125 95h35M125 115h35M125 135h25" {...p} /></g>,
    <g key={1}><path d="M70 60 30 100l40 40M130 60l40 40-40 40" {...p} /><path d="M115 50 85 150" stroke={e} strokeWidth="8" strokeLinecap="round" /></g>,
    <g key={2}><rect x="60" y="20" width="80" height="160" rx="16" {...p} /><path d="M90 36h20" {...p} /><circle cx="100" cy="85" r="22" fill={e} stroke="none" /><path d="M78 130h44M78 150h30" {...p} /></g>,
    <g key={3}><path d="M100 22 38 48v48c0 40 26 66 62 82 36-16 62-42 62-82V48z" {...p} /><circle cx="100" cy="92" r="14" fill={e} stroke="none" /><path d="M100 100v30" stroke={e} strokeWidth="8" strokeLinecap="round" /></g>,
    <g key={4}><path d="M40 60 100 100 160 50M40 140 100 100 160 150M100 100V30" {...p} /><circle cx="100" cy="100" r="20" fill={e} stroke="none" /><g fill="currentColor"><circle cx="40" cy="60" r="8" /><circle cx="160" cy="50" r="8" /><circle cx="40" cy="140" r="8" /><circle cx="160" cy="150" r="8" /><circle cx="100" cy="30" r="8" /></g></g>,
    <g key={5}><path d="M55 125a30 30 0 0 1 4-60 42 42 0 0 1 80 8 26 26 0 0 1 6 52z" {...p} /><path d="M70 150h60M85 170h30" stroke={e} strokeWidth="8" strokeLinecap="round" /></g>,
    <g key={6}><path d="M25 150C60 40 140 160 175 50" {...p} /><path d="M25 150 60 70M175 50 140 130" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" /><circle cx="25" cy="150" r="9" fill={e} stroke="none" /><circle cx="175" cy="50" r="9" fill={e} stroke="none" /><rect x="52" y="62" width="14" height="14" fill="currentColor" /><rect x="133" y="124" width="14" height="14" fill="currentColor" /></g>,
    <g key={7}><circle cx="100" cy="100" r="70" {...p} /><path d="m100 100 28-48-16 64z" fill={e} stroke="none" /><path d="m100 100-28 48 16-64z" {...p} /><circle cx="100" cy="100" r="5" fill="currentColor" /></g>,
  ];
  return <svg viewBox="0 0 200 200" aria-hidden="true" className={className}>{art[index % 8]}</svg>;
}
