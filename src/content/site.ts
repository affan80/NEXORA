/**
 * EDIT ME — company-wide settings. Every value marked PLACEHOLDER must be
 * replaced before launch (see README "Information still required").
 */
export const site = {
  name: "NEXORA", // PLACEHOLDER: confirm final company name
  legalName: "NEXORA (legal entity to be confirmed)", // PLACEHOLDER
  tagline: "A multidisciplinary technology & engineering studio.",
  description:
    "NEXORA is a five-person studio combining software development, cybersecurity, AI, design and infrastructure to build digital products that hold up.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nexora.example", // PLACEHOLDER
  email: "hello@nexora.example", // PLACEHOLDER
  location: "", // PLACEHOLDER: e.g. "India · working worldwide". Hidden when empty.
  socials: [
    { label: "GitHub", href: "https://github.com/your-org" }, // PLACEHOLDER
    { label: "LinkedIn", href: "https://www.linkedin.com/company/your-company" }, // PLACEHOLDER
  ],
  /** Shows a small "sample entry" note on Lab + Team placeholders. Set false at launch. */
  showPlaceholderNotices: true,
  /** Form delivery endpoint (e.g. Formspree). Empty = demo mode (nothing is sent). */
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",
} as const;

export const nav = [
  { href: "/", label: "Home", hint: "Start" },
  { href: "/studio/", label: "Studio", hint: "Who we are" },
  { href: "/services/", label: "Services", hint: "What we build" },
  { href: "/lab/", label: "Lab", hint: "Experiments" },
  { href: "/team/", label: "Team", hint: "The five" },
  { href: "/contact/", label: "Contact", hint: "Say hello" },
] as const;
