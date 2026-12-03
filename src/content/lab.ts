/**
 * EDIT ME — Lab entries. `status` is a closed set so a concept can never be
 * shown as a finished product. Only use "Open source" for contributions that
 * really exist, and link them with `href`.
 */
export type LabStatus = "Concept" | "Prototype" | "In progress" | "Internal use" | "Open source";
export type LabKind = "Internal project" | "Experiment" | "Prototype" | "Open source" | "Concept";

export type LabItem = {
  slug: string;
  title: string;
  kind: LabKind;
  status: LabStatus;
  summary: string;
  tags: string[];
  href?: string; // link to repo / write-up, only when it exists
  sample: boolean; // true = illustrative placeholder entry
};

export const statusMeaning: Record<LabStatus, string> = {
  Concept: "An idea we have designed or sketched. Nothing is built yet.",
  Prototype: "A rough working version to test an idea. Not production-ready.",
  "In progress": "Actively being built. Incomplete and may change.",
  "Internal use": "Built and used by us. Not offered as a product.",
  "Open source": "Public code, contributed or published by us.",
};

export const labItems: LabItem[] = [
  {
    slug: "studio-site",
    title: "This website",
    kind: "Internal project",
    status: "In progress",
    summary: "The NEXORA site itself: static Next.js, GSAP motion and an editable content layer. It is how we test our own design system.",
    tags: ["Next.js", "GSAP", "Tailwind"],
    sample: false,
  },
  {
    slug: "threat-model-kit",
    title: "Threat-model starter kit",
    kind: "Concept",
    status: "Concept",
    summary: "A lightweight template for running a one-hour threat-modelling session with a product team. Currently an outline only.",
    tags: ["Security", "Process"],
    sample: true,
  },
  {
    slug: "doc-qa",
    title: "Document Q&A experiment",
    kind: "Experiment",
    status: "Prototype",
    summary: "Testing retrieval over a small set of PDFs, with an evaluation set to measure answer quality honestly.",
    tags: ["AI", "Python", "Evaluation"],
    sample: true,
  },
  {
    slug: "deploy-templates",
    title: "Deployment templates",
    kind: "Internal project",
    status: "Internal use",
    summary: "Our own reusable pipeline and infrastructure templates, refined project by project. Not published.",
    tags: ["DevOps", "Terraform"],
    sample: true,
  },
  {
    slug: "motion-kit",
    title: "Motion & scroll patterns",
    kind: "Experiment",
    status: "In progress",
    summary: "A set of reduced-motion-safe interaction patterns we reuse in design work: reveals, transitions, scroll storytelling.",
    tags: ["Motion", "Design", "GSAP"],
    sample: true,
  },
  {
    slug: "oss-contribution",
    title: "Open-source contribution",
    kind: "Open source",
    status: "Concept",
    summary: "Placeholder slot. We will list real upstream contributions here, with links, once they exist.",
    tags: ["Open source"],
    sample: true,
  },
];
