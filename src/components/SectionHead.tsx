/** Instrument rule that opens every section: [ index ] label ───────── note */
export function SectionHead({ index, label, note }: { index: string; label: string; note?: string }) {
  return (
    <div className="hud flex items-center gap-4 text-fg-3">
      <span className="text-fg-2">[ {index} ]</span>
      <span>{label}</span>
      <span className="h-px flex-1 bg-rule" aria-hidden="true" />
      {note && <span className="hidden sm:inline">{note}</span>}
    </div>
  );
}
