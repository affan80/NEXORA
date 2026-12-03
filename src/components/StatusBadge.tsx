import type { LabStatus } from "@/content/lab";

const tone: Record<LabStatus, string> = {
  Concept: "border-dashed border-ink/60 bg-paper text-ink/80",
  Prototype: "border-ink bg-paper text-ink",
  "In progress": "border-ember bg-paper text-ink shadow-[inset_0_0_0_99px_color-mix(in_srgb,var(--ember)_14%,transparent)]",
  "Internal use": "border-ink bg-ink text-paper",
  "Open source": "border-[#1a2233] bg-[#1a2233] text-white",
};

export function StatusBadge({ status }: { status: LabStatus }) {
  return <span className={`mono inline-flex items-center rounded-full border px-3 py-1.5 ${tone[status]}`}>{status}</span>;
}
