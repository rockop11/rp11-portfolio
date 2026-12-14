import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en").then((m) => m.en),
  es: () => import("./dictionaries/es").then((m) => m.es),
};

/** Current locale, read from the `[lang]` root segment (Server Components only). */
export const getLocale = async (): Promise<Locale> => {
  const locale = await lang();
  if (!hasLocale(locale)) notFound();
  return locale;
};

/** Dictionary for the current locale — no need to pass `lang` around. */
export const getDictionary = async (): Promise<Dictionary> =>
  dictionaries[await getLocale()]();

/** "2026-12" → "Dec 2026" (en) / "Dic 2026" (es) using the dictionary's month names. */
export const formatMonth = (yearMonth: string, months: Dictionary["months"]) => {
  const [year, month] = yearMonth.split("-");
  return `${months[Number(month) - 1]} ${year}`;
};
