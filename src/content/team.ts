/**
 * EDIT ME — placeholder team. Replace every field, and set `photo`
 * to a file in /public/team (e.g. "/team/asha.jpg").
 */
export type Member = {
  id: string;
  name: string;
  role: string;
  specialization: string;
  bio: string;
  tech: string[];
  github: string;
  linkedin: string;
  photo?: string;
  tone: string;
};

const gh = "https://github.com/your-handle"; // PLACEHOLDER
const li = "https://www.linkedin.com/in/your-handle"; // PLACEHOLDER

export const team: Member[] = [
  {
    id: "01",
    name: "Team Member 01",
    role: "Co-founder · Full-stack Engineer",
    specialization: "Web & software architecture",
    bio: "Placeholder biography. Replace with two or three honest sentences about what this person builds, what they care about and what they are like to work with.",
    tech: ["TypeScript", "React", "Node.js", "PostgreSQL"],
    github: gh,
    linkedin: li,
    tone: "#44516F",
  },
  {
    id: "02",
    name: "Team Member 02",
    role: "Co-founder · Security Engineer",
    specialization: "Application & infrastructure security",
    bio: "Placeholder biography. Replace with two or three honest sentences about what this person builds, what they care about and what they are like to work with.",
    tech: ["OWASP", "Python", "Burp Suite", "Linux"],
    github: gh,
    linkedin: li,
    tone: "#2A3550",
  },
  {
    id: "03",
    name: "Team Member 03",
    role: "Co-founder · AI & Automation Engineer",
    specialization: "AI features & workflow automation",
    bio: "Placeholder biography. Replace with two or three honest sentences about what this person builds, what they care about and what they are like to work with.",
    tech: ["Python", "LLM APIs", "Vector search", "n8n"],
    github: gh,
    linkedin: li,
    tone: "#121826",
  },
  {
    id: "04",
    name: "Team Member 04",
    role: "Co-founder · Cloud & DevOps Engineer",
    specialization: "Infrastructure, delivery & reliability",
    bio: "Placeholder biography. Replace with two or three honest sentences about what this person builds, what they care about and what they are like to work with.",
    tech: ["AWS", "Terraform", "Docker", "GitHub Actions"],
    github: gh,
    linkedin: li,
    tone: "#8A94AB",
  },
  {
    id: "05",
    name: "Team Member 05",
    role: "Co-founder · Product & UI/UX Designer",
    specialization: "Interface, brand & motion",
    bio: "Placeholder biography. Replace with two or three honest sentences about what this person builds, what they care about and what they are like to work with.",
    tech: ["Figma", "Design systems", "Motion", "Prototyping"],
    github: gh,
    linkedin: li,
    tone: "#6B7794",
  },
];
