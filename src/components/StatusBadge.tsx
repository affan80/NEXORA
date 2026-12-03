import type { LabStatus } from "@/content/lab";

const mark: Record<LabStatus, string> = {
  Concept: "border border-current",
  Prototype: "bg-fg-2",
  "In progress": "live !rounded-none",
  "Internal use": "bg-fg",
  "Open source": "bg-ice",
};

/** Status readout: [■ PROTOTYPE]. The mark encodes the stage; the word says it. */
export function StatusBadge({ status }: { status: LabStatus }) {
  return (
    <span className="hud inline-flex items-center gap-2 bg-bg/85 px-2.5 py-1.5 text-fg backdrop-blur-sm">
      <span className={`inline-block h-[6px] w-[6px] ${mark[status]}`} aria-hidden="true" />
      {status}
    </span>
  );
}
