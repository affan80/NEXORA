import { ArrowUpRight } from "lucide-react";
import type { Member } from "@/content/team";

export function SocialLinks({ m, className = "" }: { m: Member; className?: string }) {
  const cls = "mono inline-flex items-center gap-2 border-b border-current pb-0.5 transition-colors hover:text-ember";
  return (
    <div className={`flex gap-6 ${className}`}>
      <a className={cls} href={m.github} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on GitHub`}>GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
      <a className={cls} href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`}>LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
    </div>
  );
}
