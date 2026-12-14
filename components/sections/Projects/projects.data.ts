import type { StaticImageData } from "next/image";
import type { Dictionary } from "@/i18n/dictionaries/en";

import comandaDigital from "@/public/projects/comanda-digital.jpg";
import netflixClone from "@/public/projects/netflix-clone.jpg";
import productPreview from "@/public/projects/product-preview.jpg";
import ratingComponent from "@/public/projects/rating-component.jpg";
import loopstudios from "@/public/projects/loopstudios.jpg";

const GITHUB = "https://github.com/rockop11";

type ProjectsDict = Dictionary["projects"];

/** Non-translatable project data. Descriptions/highlights live in the dictionaries. */
interface ProjectBase {
  title: string;
  stack: string[];
  image?: StaticImageData;
  liveUrl?: string;
  repoUrl?: string;
}

export interface Project extends ProjectBase {
  id: keyof ProjectsDict["items"];
}

export interface Challenge extends ProjectBase {
  id: keyof ProjectsDict["challenges"]["items"];
}

/** Text shown on a project card, already resolved for the current locale. */
export interface ProjectText {
  description: string;
  highlights?: string[];
}

/* ---------- Featured: npm library ---------- */

export const FEATURED_PROJECT = {
  title: "rp11-id-generator",
  packageName: "rp11-id-generator",
  stack: ["TypeScript", "Vite", "Vitest", "nanoid", "npm"],
  npmUrl: "https://www.npmjs.com/package/rp11-id-generator",
  repoUrl: `${GITHUB}/id-generator`,
};

/* ---------- Personal projects ---------- */

export const PROJECTS: Project[] = [
  {
    id: "comandaDigital",
    title: "Comanda Digital",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Auth.js", "Tailwind CSS"],
    image: comandaDigital,
    liveUrl: "https://comanda-digital-app.vercel.app/",
    repoUrl: `${GITHUB}/comanda-digital-app`,
  },
  {
    id: "netflixClone",
    title: "Netflix Clone",
    stack: ["Next.js", "React", "JavaScript", "Auth0", "Firestore", "TMDB API"],
    image: netflixClone,
    liveUrl: "https://netflix-nextjs-three.vercel.app/login",
    repoUrl: `${GITHUB}/netflix-nextjs`,
  },
];

/* ---------- Frontend Mentor: pixel-perfect challenges ---------- */

export const CHALLENGES: Challenge[] = [
  {
    id: "loopstudios",
    title: "Loopstudios Landing Page",
    stack: ["HTML", "CSS", "JavaScript"],
    image: loopstudios,
    liveUrl: "https://loopstudios-rp11.netlify.app/",
    repoUrl: `${GITHUB}/loop-studios-landing-page`,
  },
  {
    id: "productPreview",
    title: "Product Preview Card",
    stack: ["HTML", "CSS"],
    image: productPreview,
    liveUrl: "https://prod-prev-fem-challenge.netlify.app/",
    repoUrl: `${GITHUB}/product-preview-card-frontend-mentor`,
  },
  {
    id: "rating",
    title: "Interactive Rating",
    stack: ["React", "TypeScript", "Vite"],
    image: ratingComponent,
    liveUrl: "https://interactive-rating-component-rp11.netlify.app/",
    repoUrl: `${GITHUB}/interactive-rating-component-frontend-mentor`,
  },
];
