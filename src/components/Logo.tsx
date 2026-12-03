/** NEXORA mark: the core seen from above. A ten-sided crystal cut into five wedges. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
      <path d="M12 2 17.88 3.91 21.51 8.91 21.51 15.09 17.88 20.09 12 22 6.12 20.09 2.49 15.09 2.49 8.91 6.12 3.91Z" />
      <path d="M12 12 12 2M12 12 21.51 8.91M12 12 17.88 20.09M12 12 6.12 20.09M12 12 2.49 8.91" strokeWidth="1" />
    </svg>
  );
}
