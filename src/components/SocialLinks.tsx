import type { Member } from "@/content/team";

export function SocialLinks({ m, className = "" }: { m: Member; className?: string }) {
  const cls = "hud lnk text-fg-2 transition-colors hover:text-fg";
  return (
    <div className={`flex gap-6 ${className}`}>
      <a className={cls} href={m.github} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on GitHub`}>GitHub ↗</a>
      <a className={cls} href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`}>LinkedIn ↗</a>
    </div>
  );
}
