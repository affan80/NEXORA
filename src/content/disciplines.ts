/** The five disciplines that make up the NEXORA "core". Used by the hero system view and the Studio page. */
export const disciplines = [
  { k: "Build", t: "Software, web and mobile engineering. Clean architecture, readable code, things that stay maintainable." },
  { k: "Secure", t: "Security thinking from the first sketch, plus focused testing before anything reaches users." },
  { k: "Automate", t: "AI and automation where it removes real work, with measurement so we know it helps." },
  { k: "Ship", t: "Cloud and delivery pipelines so releases are boring, repeatable and observable." },
  { k: "Design", t: "Interfaces, identity and motion with intent, designed alongside the engineers who build them." },
] as const;
