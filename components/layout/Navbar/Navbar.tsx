import { getDictionary, getLocale } from "@/i18n/getDictionary";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";
import { NAV_ITEMS } from "./navbar.data";

export const Navbar = async () => {
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);
  const items = NAV_ITEMS.map(({ key, href }) => ({ href, label: t.nav[key] }));

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <nav
        aria-label={t.nav.mainNavigation}
        className="relative mx-auto flex h-16 max-w-300 items-center justify-between px-6"
      >
        <a href="#home" aria-label={t.nav.home}>
          <span className="text-xl font-bold">
            RP11<span className="text-accent">.</span>
          </span>
        </a>

        <div className="flex items-center gap-4 md:gap-8">
          {/* Desktop links */}
          <ul key={locale} className="hidden items-center gap-8 text-sm text-text-secondary md:flex motion-safe:animate-fade-in">
            {items.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="relative py-1 transition-colors duration-300 hover:text-accent after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100 focus-visible:after:scale-x-100 motion-reduce:transition-none motion-reduce:after:transition-none"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <LanguageSwitcher locale={locale} label={t.nav.language} />

          <MobileMenu
            items={items}
            openLabel={t.nav.openMenu}
            closeLabel={t.nav.closeMenu}
          />
        </div>
      </nav>
    </header>
  );
};
