import type { LabStatus } from "@/content/lab";

const tone: Record<LabStatus, string> = {
  Concept: "border-dashed border-ink/60 text-ink/70",
  Prototype: "border-ink text-ink",
  "In progress": "border-ember bg-ember/15 text-ink",
  "Internal use": "border-ink bg-ink text-paper",
  "Open source": "border-[#1a2233] bg-[#1a2233] text-white",
};

export function StatusBadge({ status }: { status: LabStatus }) {
  return <span className={`mono inline-flex items-center rounded-full border px-3 py-1.5 ${tone[status]}`}>{status}</span>;
}
