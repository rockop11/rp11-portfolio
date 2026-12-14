import { SectionHeader } from "@/components/ui/SectionHeader";
import { getDictionary } from "@/i18n/getDictionary";
import { Portrait } from "./Portrait";

export const About = async () => {
  const { about: t } = await getDictionary();

  return (
    <section id="about" className="flex flex-col gap-14 py-(--section-spacing)">
      <SectionHeader index="03" label={t.label} title={t.title} />

      {/* Mobile: photo → text → skills. Desktop: text on the left, photo + skills on the right. */}
      <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-x-20">
        <div className="lg:col-start-2 lg:row-start-1">
          <Portrait alt={t.photoAlt} caption={t.location} />
        </div>

        <div className="flex flex-col gap-10 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <div className="flex flex-col gap-5 text-lg leading-relaxed text-text-secondary">
            {t.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="grid grid-cols-3 gap-4 border-t border-border pt-8">
            {t.facts.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-sm text-text-secondary">{label}</dt>
                <dd className="text-4xl font-bold tracking-tight text-accent sm:text-5xl">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col gap-8 lg:col-start-2">
          {t.skillGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <h3 className="font-mono text-xs tracking-wider text-accent">
                {group.title.toUpperCase()}
              </h3>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-3">
                {group.items.map((item) => (
                  <li key={item} className="text-foreground/85">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
