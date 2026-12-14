import type { Dictionary } from "@/i18n/dictionaries/en";

type NavKey = keyof Pick<Dictionary["nav"], "experience" | "projects" | "about" | "contact">;

export interface NavItem {
  key: NavKey;
  href: `#${string}`;
}

export const NAV_ITEMS: NavItem[] = [
  { key: "experience", href: "#experience" },
  { key: "projects", href: "#projects" },
  { key: "about", href: "#about" },
  { key: "contact", href: "#contact" },
];
