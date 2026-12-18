import type { Dictionary } from "@/i18n/dictionaries/en";

/** Translatable text (role, location, highlights) lives in the dictionaries under `experience.items[id]`. */
export interface ExperienceItem {
  id: keyof Dictionary["experience"]["items"];
  company: string;
  /** "YYYY-MM" */
  start: string;
  end: string;
  stack: string[];
}

// Most recent first. Source: CV 2027.
export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "absti",
    company: "ABSTI S.A.",
    start: "2026-07",
    end: "2026-12",
    stack: ["Next.js 16", "React 19", "TypeScript", "NestJS (BFF)", "Jest", "Claude Code"],
  },
  {
    id: "tsoft",
    company: "TSOFT S.A.",
    start: "2023-11",
    end: "2026-05",
    stack: ["React", "TypeScript", "Redux Toolkit", "Material UI", "AWS Cognito", "Figma"],
  },
  {
    id: "niucore",
    company: "Niucore",
    start: "2025-07",
    end: "2025-12",
    stack: ["Next.js", "TypeScript", "Redux Toolkit", "Material UI", "WordPress"],
  },
  {
    id: "casaDeMoneda",
    company: "Casa de Moneda Argentina S.E.",
    start: "2022-04",
    end: "2023-11",
    stack: ["React", "Next.js", "JavaScript", "Node.js", "Express", "Strapi"],
  },
  {
    id: "digitalHouse",
    company: "Digital House",
    start: "2021-07",
    end: "2023-01",
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MySQL", "React"],
  },
  {
    id: "ihsa",
    company: "IHSA Emergencias",
    start: "2021-06",
    end: "2022-03",
    stack: ["React", "Next.js", "TypeScript", "HTML Email", "Figma", "Scrum"],
  },
];
