export type Service = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  what: string[];
  approach: { title: string; text: string }[];
  stack: string[];
  deliverables: string[];
  fit: string[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    short: "Fast, accessible sites and web apps that are a pleasure to maintain.",
    intro:
      "Websites and web applications built on solid foundations: semantic HTML, sensible architecture, real performance budgets. We care as much about the editor who will update it in a year as the visitor who lands on it today.",
    what: [
      "Marketing and brand sites with real motion and craft",
      "Web applications and dashboards",
      "Headless CMS and content workflows",
      "E-commerce and payment integrations",
      "Performance, SEO and accessibility audits",
      "Migrations from legacy stacks",
    ],
    approach: [
      { title: "Performance is a feature", text: "We set a budget up front and measure against it, not after launch." },
      { title: "Accessible by default", text: "Keyboard, screen reader and reduced-motion support are built in, not bolted on." },
      { title: "Content you can own", text: "Structured so your team can edit without calling us." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Headless CMS"],
    deliverables: ["Production code in your repository", "Deployment pipeline", "Documentation and handover session"],
    fit: ["You need a site that feels designed, not templated", "Your current site is slow or hard to change", "You are launching a web product"],
  },
  {
    slug: "software-development",
    title: "Software Development",
    short: "Custom software, APIs and internal tools engineered for the long run.",
    intro:
      "Custom software for the problems off-the-shelf tools don't solve: internal platforms, APIs, integrations and back-office systems. We favour boring, well-understood technology and clear boundaries so the system stays understandable as it grows.",
    what: [
      "Custom business applications",
      "REST and GraphQL APIs",
      "System integrations and data pipelines",
      "Internal tools and admin platforms",
      "Legacy modernisation",
      "Automated testing and CI",
    ],
    approach: [
      { title: "Design the data first", text: "Good schemas outlive good code. We model carefully before we build." },
      { title: "Small, testable pieces", text: "Clear interfaces and automated tests so change stays cheap." },
      { title: "Boring technology", text: "Proven tools unless there is a real reason to choose otherwise." },
    ],
    stack: ["TypeScript", "Python", "Go", "Node.js", "PostgreSQL", "Redis", "Docker"],
    deliverables: ["Source code and tests", "API documentation", "Runbook for operating the system"],
    fit: ["A spreadsheet or manual process has outgrown itself", "You need systems to talk to each other", "You are replacing something brittle"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    short: "iOS and Android apps with native feel and one maintainable codebase.",
    intro:
      "Mobile apps that feel at home on the phone: responsive, offline-aware and considerate of battery and bandwidth. We choose between cross-platform and native based on what the product actually needs.",
    what: [
      "Cross-platform apps for iOS and Android",
      "Native modules where performance demands it",
      "Offline-first data sync",
      "Push notifications and deep links",
      "App store preparation and release",
      "Backend and API for your app",
    ],
    approach: [
      { title: "Right tool for the product", text: "We recommend cross-platform or native with reasons, not habit." },
      { title: "Designed for thumbs", text: "Layouts, gestures and states tested on real devices." },
      { title: "Ready for review", text: "We handle store requirements so release is not a surprise." },
    ],
    stack: ["React Native", "Expo", "Swift", "Kotlin", "TypeScript", "Firebase", "REST / GraphQL"],
    deliverables: ["Signed builds and store listings", "Source code and CI for releases", "Analytics and crash reporting setup"],
    fit: ["You want one team across design, app and backend", "You need iOS and Android without doubling the cost", "You are validating a mobile idea"],
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    short: "Security testing and hardening, built into delivery rather than added at the end.",
    intro:
      "Security woven into how things are built, plus focused assessments of what already exists. We explain findings in plain language, rank them by real risk and help you fix them. All testing is carried out only on systems you own or have given written permission for.",
    what: [
      "Web application security reviews",
      "Secure design and threat modelling",
      "Infrastructure and configuration review",
      "Dependency and supply-chain checks",
      "Secure code review",
      "Security guidance for your team",
    ],
    approach: [
      { title: "Authorised scope only", text: "Written scope and permission before any testing begins." },
      { title: "Risk, not noise", text: "Findings ranked by impact with a clear fix, not a thousand-line scanner dump." },
      { title: "Fix alongside you", text: "Because we also build, we can remediate and not only report." },
    ],
    stack: ["OWASP ASVS", "Burp Suite", "Semgrep", "Trivy", "Threat modelling", "IAM review"],
    deliverables: ["Written report with prioritised findings", "Remediation guidance or fixes", "Re-test of fixed issues"],
    fit: ["You are about to launch and want a second pair of eyes", "You handle customer data", "You want security in the build process"],
  },
  {
    slug: "ai-automation",
    title: "AI & Automation",
    short: "Practical AI features and automations that remove real work.",
    intro:
      "We look for the repetitive, error-prone work in your business and automate it, using AI where it earns its place and plain code where it does not. Every system we build has evaluation, fallbacks and a human in the loop where the stakes call for it.",
    what: [
      "Workflow and document automation",
      "LLM-powered features and assistants",
      "Retrieval over your own documents",
      "Data extraction and classification",
      "Integrations with the tools you already use",
      "Evaluation and monitoring of AI behaviour",
    ],
    approach: [
      { title: "Automate the boring first", text: "The best return is usually a well-chosen script, not a model." },
      { title: "Measure the output", text: "We build evaluations so quality is tested, not assumed." },
      { title: "Humans stay in charge", text: "Review steps and clear failure modes for anything consequential." },
    ],
    stack: ["Python", "TypeScript", "LLM APIs", "Vector search", "n8n / workflow tools", "PostgreSQL"],
    deliverables: ["Working automation or feature", "Evaluation set and results", "Cost and usage guidance"],
    fit: ["Your team repeats the same task daily", "You want AI features without the hype", "You have documents or data nobody can search"],
  },
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    short: "Reliable infrastructure, automated delivery and costs you can predict.",
    intro:
      "Infrastructure that is described in code, deployed by pipelines and observable when something goes wrong. We aim for the simplest setup that meets your reliability needs, so you are not paying for complexity you do not use.",
    what: [
      "Cloud architecture and migration",
      "CI/CD pipelines",
      "Infrastructure as code",
      "Containers and orchestration",
      "Monitoring, logging and alerting",
      "Cost review and optimisation",
    ],
    approach: [
      { title: "Simplest thing that works", text: "Right-sized infrastructure, scaled when evidence says so." },
      { title: "Everything in code", text: "Reproducible environments, reviewed like any other change." },
      { title: "Observable by default", text: "Logs, metrics and alerts so problems are found by us, not users." },
    ],
    stack: ["AWS", "Google Cloud", "Docker", "Terraform", "GitHub Actions", "Kubernetes", "Prometheus / Grafana"],
    deliverables: ["Infrastructure code", "Automated deployment pipeline", "Monitoring dashboards and runbook"],
    fit: ["Deployments are manual or scary", "Your cloud bill is a mystery", "You are preparing to scale"],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    short: "Interfaces designed with intent: clear flows, strong identity, real craft.",
    intro:
      "Design that starts from how people actually use the thing. We map flows, prototype quickly and build a visual language that is distinctive and consistent. Because designers sit beside engineers here, what we draw is what ships.",
    what: [
      "Product and interface design",
      "User flows and prototyping",
      "Design systems and component libraries",
      "Brand and visual identity for digital",
      "Motion and interaction design",
      "Usability reviews",
    ],
    approach: [
      { title: "Flows before pixels", text: "We settle structure and journeys before polishing surfaces." },
      { title: "Prototype early", text: "Clickable prototypes so you react to something real." },
      { title: "Designed to be built", text: "Systems and tokens that map directly to code." },
    ],
    stack: ["Figma", "Design systems", "Prototyping", "Motion design", "Accessibility (WCAG)"],
    deliverables: ["Design files and prototype", "Design system and tokens", "Developer-ready specifications"],
    fit: ["You have an idea but no interface yet", "Your product works but feels dated", "You need a consistent design language"],
  },
  {
    slug: "it-consulting",
    title: "IT Consulting",
    short: "Independent technical advice for decisions that are expensive to get wrong.",
    intro:
      "A clear, independent view on technology choices: what to build, what to buy, what to leave alone. We bring engineering, security and infrastructure perspectives to the same table and give you a recommendation, with the reasoning shown.",
    what: [
      "Technology and architecture review",
      "Build-versus-buy analysis",
      "Technical due diligence",
      "Roadmap and team-structure advice",
      "Vendor and tool selection",
      "Second opinions on proposals",
    ],
    approach: [
      { title: "Independent advice", text: "We recommend what fits you, including when that is not us." },
      { title: "Reasoning shown", text: "You get the trade-offs, not just a verdict." },
      { title: "Actionable output", text: "A plan your team can execute with or without us." },
    ],
    stack: ["Architecture review", "Risk assessment", "Cost modelling", "Roadmapping"],
    deliverables: ["Written assessment and recommendation", "Prioritised roadmap", "Walkthrough session"],
    fit: ["You are choosing between technical options", "You inherited a system nobody understands", "You want a sanity check before committing budget"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
