export const en = {
  meta: {
    title: "Rodrigo Ponce | Frontend Developer",
    description:
      "Frontend Developer with 5+ years of experience building web applications with React, TypeScript and Next.js.",
    ogImageAlt: "Rodrigo Ponce — Frontend Developer. React, TypeScript, Next.js.",
    ogLocale: "en_US",
  },

  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],

  nav: {
    experience: "Experience",
    projects: "Projects",
    about: "About",
    contact: "Contact",
    home: "Go to homepage",
    mainNavigation: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
  },

  hero: {
    availability: "Available for new opportunities",
    role: "Frontend Developer",
    description:
      "5+ years building web applications with React, TypeScript and Next.js across insurance, document management and AI-powered SaaS products. I turn Figma designs into pixel-perfect, maintainable interfaces.",
    cta: "Explore my projects",
  },

  common: {
    techStack: "Tech stack",
    liveDemo: "Live demo",
    source: "Source",
  },

  experience: {
    label: "Experience",
    title: "Where I've worked",
    description:
      "Building products end-to-end with a focus on performance, accessibility and maintainable UI architecture.",
    items: {
      absti: {
        role: "Frontend Developer",
        location: "Buenos Aires",
        highlights: [
          "Built two Next.js 16 / React 19 / TypeScript applications for a white-label insurance platform: a public microsite with dynamic per-producer theming and a private configurator for brand, product and link management.",
          "Delivered 4 screens reusing the corporate component library and shared SDKs, integrating BFF and microservice APIs through contracts defined ahead of implementation.",
          "Worked in a spec-driven workflow using Claude Code across the spec, testing and implementation cycle.",
        ],
      },
      tsoft: {
        role: "Frontend Developer",
        location: "Buenos Aires",
        highlights: [
          "Sole frontend developer in a team of three (frontend, backend, DevOps) on a role-based document management microfrontend, integrated into an energy company's portal and used by 20–30 users.",
          "Designed in Figma and built 10–12 screens with Material UI, turning client requirements into interfaces and establishing reusable component patterns.",
          "Implemented complex document workflows with role-based permissions for 5 user roles, plus AWS Cognito authentication flows.",
        ],
      },
      niucore: {
        role: "Frontend Developer (Part-time)",
        location: "Remote · Colombia",
        highlights: [
          "Implemented a pixel-perfect Figma redesign of ~15 screens of a B2B SaaS platform with AI-powered document chat.",
          "Improved chat scrolling with Intersection Observer to load previous and new messages, handling histories of ~200 messages with Markdown and Excel files.",
          "Contributed to integrating third-party cloud document providers and reviewed pull requests.",
          "Built the FAQ and Terms & Privacy pages of the marketing site in WordPress.",
        ],
      },
      casaDeMoneda: {
        role: "Frontend Team Lead",
        location: "Buenos Aires",
        highlights: [
          "Led the frontend of an 80-question national survey app for the Ministry of Women, Genders and Diversity, delivered in under 3 months on Strapi: coordinated two developers, ran code reviews, defined the architecture and mentored the team.",
          "Built the frontend of an internal tool that sealed documents on the Argentine Federal Blockchain, so they could be quickly proven authentic.",
          "Contributed backend work with Node.js and Express on a payment button for municipalities and a white-label virtual wallet.",
        ],
      },
      digitalHouse: {
        role: "Instructor",
        location: "Buenos Aires",
        highlights: [
          "Taught the Full Stack Web Developer course to 4 cohorts of 50+ students each — 200+ students in total.",
          "Graded student projects and gave individual feedback and mentoring.",
        ],
      },
      ihsa: {
        role: "Frontend Developer",
        location: "Buenos Aires",
        highlights: [
          "Built reusable components for a healthcare SaaS platform, implementing pixel-perfect interfaces from Figma designs within a Scrum team.",
          "Built the HTML templates for the transactional emails that users received in their inbox.",
        ],
      },
    },
  },

  projects: {
    label: "Projects",
    title: "Selected work",
    description:
      "Side projects where I own everything end-to-end — from an open-source npm package to full-stack apps in production.",
    featured: {
      badge: "Featured · npm package",
      description:
        "A lightweight, fully typed ID generator for JavaScript and TypeScript, published on npm. One tiny API for every kind of identifier you need — user IDs, product tags, order numbers.",
      highlights: [
        "UUID v4 generated with the native Web Crypto API",
        "Compact, URL-friendly Nano IDs with configurable size",
        "Custom IDs with prefix, suffix and length",
        "Tested with Vitest, linted, conventional commits enforced with Husky",
      ],
      npmCta: "View on npm",
    },
    items: {
      comandaDigital: {
        description:
          "A multi-tenant QR menu platform for restaurants. Each restaurant gets its own public menu under a unique slug, managed from a private dashboard.",
        highlights: [
          "Role-based access: a superadmin controls which restaurants are visible; owners manage their own menu.",
          "Full product CRUD with a one-click out-of-stock toggle.",
          "Auth with Auth.js, data in PostgreSQL via Prisma, images on Vercel Blob.",
        ],
      },
      netflixClone: {
        description:
          "A streaming UI clone built with Next.js, consuming real movie data from the TMDB API, with user login and a personal favorites list.",
        highlights: [
          "Popular, top-rated and search results from the TMDB API, with a detail page per movie.",
          "Authentication with Auth0; each user's favorites list is persisted in Cloud Firestore.",
          "Global state with React Context and CSS Modules for styling.",
        ],
      },
    },
    challenges: {
      title: "Pixel-perfect challenges",
      description:
        "Frontend Mentor designs rebuilt to match the original Figma files, detail by detail, across breakpoints.",
      items: {
        loopstudios: { description: "Responsive multi-section landing page." },
        productPreview: { description: "Responsive card with art-directed images." },
        rating: { description: "Stateful rating component with a thank-you state." },
      },
    },
  },

  about: {
    label: "About",
    title: "A bit about me",
    photoAlt: "Portrait of Rodrigo Ponce",
    location: "Buenos Aires, AR · GMT-3",
    paragraphs: [
      "I'm a frontend developer from Buenos Aires with 5+ years of experience building web applications with React, TypeScript and Next.js — across insurance, document management, healthcare and AI-powered SaaS products.",
      "I'm strongest at turning Figma designs into pixel-perfect, maintainable interfaces. I come from a full stack background (Node.js), which makes it easy for me to work closely with backend teams and reason about the whole product.",
      "I've led a small frontend team, mentored developers and taught 200+ students at Digital House. Today I use Claude Code daily in a spec-driven workflow — from specification and tests to implementation.",
    ],
    facts: [
      { value: "5+", label: "Years building for the web" },
      { value: "200+", label: "Students taught" },
      { value: "6", label: "Companies worked with" },
    ],
    skillGroups: [
      { title: "Core", items: ["React", "TypeScript", "JavaScript", "Next.js", "HTML", "CSS"] },
      { title: "UI & State", items: ["Tailwind CSS", "Material UI", "Redux Toolkit", "Figma"] },
      { title: "Backend & Data", items: ["Node.js", "Express", "REST APIs", "Strapi", "PostgreSQL", "AWS"] },
      { title: "Workflow", items: ["Git", "Jest", "Vite", "Scrum", "Claude Code"] },
      { title: "Languages", items: ["Spanish (native)", "English (B2)"] },
    ],
  },

  contact: {
    label: "Contact",
    title: "Let's build something",
    titleAccent: "together.",
    description:
      "I'm currently open to new frontend roles. Whether you have an opportunity or just want to say hi, my inbox is always open.",
    cta: "Get in touch",
    resume: "Resume",
    resumeHref: "/cv-rodrigo-ponce-en.pdf",
  },

  footer: {
    builtWith: "Built with Next.js & Tailwind CSS",
    backToTop: "Back to top",
  },

  notFound: {
    title: "Page not found",
    cta: "Back to home",
  },
};

export type Dictionary = typeof en;
