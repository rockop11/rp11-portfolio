"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LOCALES, LOCALE_COOKIE, type Locale } from "@/i18n/config";

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
}

const ONE_YEAR = 60 * 60 * 24 * 365;

/** Remember the choice so `proxy.ts` sends the visitor to it next time they hit `/`. */
const rememberLocale = (locale: Locale) => {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
};

/**
 * Changing `[lang]` remounts the whole tree (it's the root layout's segment),
 * so this component can't keep the pill position in state across a switch.
 * This module-level value survives the remount and tells the new instance
 * where the pill was, so it can slide from there instead of jumping.
 * It's `null` on the first page load, so server and client render the same.
 */
let previousLocale: Locale | null = null;

export const LanguageSwitcher = ({ locale, label }: LanguageSwitcherProps) => {
  const [pillLocale, setPillLocale] = useState<Locale>(() => previousLocale ?? locale);

  useEffect(() => {
    previousLocale = locale;
    if (pillLocale === locale) return;

    // Wait for the old position to be painted, then move → CSS transition runs.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setPillLocale(locale));
    });
    return () => cancelAnimationFrame(frame);
  }, [locale, pillLocale]);

  return (
    <div
      role="group"
      aria-label={label}
      className="relative grid grid-cols-2 rounded-full border border-border p-0.5 font-mono text-xs"
    >
      {/* Sliding pill */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-accent shadow-[0_0_12px] shadow-accent/40 transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
        style={{ transform: `translateX(${LOCALES.indexOf(pillLocale) * 100}%)` }}
      />

      {LOCALES.map((l) => (
        <Link
          key={l}
          href={`/${l}`}
          hrefLang={l}
          scroll={false}
          aria-current={l === locale ? "true" : undefined}
          onClick={() => rememberLocale(l)}
          className={`relative z-10 rounded-full px-2.5 py-1 text-center uppercase transition-colors duration-300 motion-reduce:transition-none ${
            l === pillLocale ? "text-background" : "text-text-secondary hover:text-foreground"
          }`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
};
