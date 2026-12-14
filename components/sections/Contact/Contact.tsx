import { FiArrowUpRight, FiFileText, FiGithub, FiLinkedin } from "react-icons/fi";
import { getDictionary } from "@/i18n/getDictionary";
import { CONTACT } from "./contact.data";

export const Contact = async () => {
  const { contact: t } = await getDictionary();

  const links = [
    { label: "LinkedIn", href: CONTACT.linkedin, Icon: FiLinkedin, external: true },
    { label: "GitHub", href: CONTACT.github, Icon: FiGithub, external: true },
    { label: t.resume, href: t.resumeHref, Icon: FiFileText, external: false },
  ];

  return (
    <section id="contact" className="py-(--section-spacing)">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-surface px-8 py-16 sm:px-14 sm:py-20">
        {/* Accent glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-accent/10 blur-3xl"
        />

        <div className="relative flex flex-col gap-8">
          <div className="flex items-center gap-4 font-mono text-xs tracking-wider text-accent">
            <span>04</span>
            <span aria-hidden="true" className="h-px w-12 bg-accent/40" />
            <span>{t.label.toUpperCase()}</span>
          </div>

          <h2 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
            {t.title} <span className="text-accent">{t.titleAccent}</span>
          </h2>

          <p className="max-w-xl text-lg leading-relaxed text-text-secondary">
            {t.description}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex items-center gap-4 rounded-full bg-accent px-7 py-4 font-semibold text-background transition-all hover:gap-6 hover:bg-accent-hover"
            >
              {t.cta}
              <FiArrowUpRight aria-hidden="true" />
            </a>

            <ul className="flex flex-wrap items-center gap-6">
              {links.map(({ label, href, Icon, external }) => (
                <li key={href}>
                  <a
                    href={href}
                    {...(external && { target: "_blank", rel: "noreferrer" })}
                    className="inline-flex items-center gap-2 text-text-secondary transition-colors hover:text-accent"
                  >
                    <Icon aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
