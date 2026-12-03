import { MARK, markPath } from "@/content/mark";

/** NEXORA mark: a segmented N built from five parts (one per discipline). */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" fill="currentColor">
      {MARK.map((_, i) => <path key={i} d={markPath(i)} />)}
    </svg>
  );
}

/** Mark + wordmark lockup. Mark height matches the cap height of the wordmark. */
export function Lockup({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-[0.62em] ${className}`}>
      <Logo className="h-[0.95em] w-[0.95em]" />
      <span className="font-semibold leading-none tracking-[0.16em]">NEXORA</span>
    </span>
  );
}
