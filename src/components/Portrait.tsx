import type { Member } from "@/content/team";

/** Photo slot. Shows member.photo when set, otherwise a branded placeholder. */
export function Portrait({ m, className = "" }: { m: Member; className?: string }) {
  if (m.photo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={m.photo} alt={`Portrait of ${m.name}`} className={`h-full w-full object-cover ${className}`} loading="lazy" />;
  }
  const light = m.tone === "#0B0F17" ? "#f4f6f9" : "#0b0f17";
  return (
    <svg viewBox="0 0 400 500" role="img" aria-label={`Photo placeholder for ${m.name}`} className={`h-full w-full ${className}`} preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="500" fill={m.tone} />
      <circle cx="200" cy="190" r="78" fill={light} opacity="0.92" />
      <path d="M40 500c0-110 70-170 160-170s160 60 160 170z" fill={light} opacity="0.92" />
      <text x="24" y="86" fontSize="64" fontWeight="800" fill={light} opacity="0.35" fontFamily="var(--f-display)">{m.id}</text>
      <text x="200" y="484" textAnchor="middle" fontSize="11" fill={m.tone} fontFamily="var(--f-mono)" letterSpacing="2">PHOTO PLACEHOLDER</text>
    </svg>
  );
}
