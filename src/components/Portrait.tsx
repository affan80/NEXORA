import type { Member } from "@/content/team";

/** Photo slot. Shows member.photo when set (monochrome, ice on hover), otherwise a "photo pending" dossier plate. */
export function Portrait({ m, className = "" }: { m: Member; className?: string }) {
  if (m.photo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={m.photo} alt={`Portrait of ${m.name}`} className={`h-full w-full object-cover grayscale ${className}`} loading="lazy" />;
  }
  return (
    <svg viewBox="0 0 300 400" role="img" aria-label={`Photo placeholder for ${m.name}`} className={`h-full w-full text-fg ${className}`} preserveAspectRatio="xMidYMid slice">
      <rect width="300" height="400" fill="var(--bg-2)" />
      <g opacity="0.07">{Array.from({ length: 40 }, (_, k) => <line key={k} x1="0" y1={k * 10} x2="300" y2={k * 10} stroke="currentColor" />)}</g>
      <circle cx="150" cy="150" r="56" fill="currentColor" opacity="0.12" />
      <path d="M40 400c0-88 50-136 110-136s110 48 110 136z" fill="currentColor" opacity="0.12" />
      <path d="M150 94v-22M150 206v22M94 150H72M206 150h22" stroke="var(--ice)" strokeWidth="1" />
      <circle cx="150" cy="150" r="70" fill="none" stroke="var(--ice)" strokeWidth="1" strokeDasharray="2 6" />
      <text x="16" y="384" fontSize="10" fill="currentColor" opacity="0.5" fontFamily="var(--f-mono)" letterSpacing="1.5">PHOTO PENDING — ID {m.id}</text>
    </svg>
  );
}
