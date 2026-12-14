import { FiArrowUp } from "react-icons/fi";
import { getDictionary, getLocale } from "@/i18n/getDictionary";

export const Footer = async () => {
  const [locale, { footer: t }] = await Promise.all([getLocale(), getDictionary()]);

  return (
    <footer className="w-full border-t border-border">
      <div key={locale} className="mx-auto flex max-w-300 motion-safe:animate-fade-in flex-col items-center justify-between gap-3 px-6 py-8 font-mono text-xs text-text-secondary sm:flex-row">
        <span>
          © 2026 Rodrigo Ponce
          <span className="text-accent">.</span>
        </span>
        <span>{t.builtWith}</span>
        <a href="#home" className="inline-flex items-center gap-1.5 transition-colors hover:text-accent">
          {t.backToTop} <FiArrowUp aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
};
