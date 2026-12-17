import { FiChevronDown } from "react-icons/fi";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tag } from "@/components/ui/Tag";
import { formatMonth, getDictionary } from "@/i18n/getDictionary";
import { EXPERIENCE } from "./experience.data";

/** Desktop: the right column starts after the 220px meta column + 3rem gap. */
const CONTENT_OFFSET = "md:pl-[calc(220px+3rem)]";

export const Experience = async () => {
  const { experience: t, common, months } = await getDictionary();

  return (
    <section id="experience" className="flex flex-col gap-14 py-(--section-spacing)">
      <SectionHeader
        index="01"
        label={t.label}
        title={t.title}
        description={t.description}
      />

      <ol className="experience-list relative flex flex-col border-t border-border pl-5 md:pl-10">
        {EXPERIENCE.map((job, i) => {
          const { role, location, highlights } = t.items[job.id];
          return (
            <li key={job.id} className="flex flex-col gap-5 border-b border-border py-10">
              {/* Native disclosure: accessible, no JS, and Ctrl+F opens it. Most recent job starts open. */}
              <details open={i === 0} className="job-details group">
                <summary className="grid cursor-pointer list-none gap-6 rounded-lg outline-offset-8 md:grid-cols-[220px_1fr_auto] md:gap-12 [&::-webkit-details-marker]:hidden">
                  {/* Meta */}
                  <div className="flex flex-col gap-1 font-mono text-xs tracking-wider text-text-secondary">
                    <span className="text-accent">
                      {formatMonth(job.start, months)} — {formatMonth(job.end, months)}
                    </span>
                    <span>{location.toUpperCase()}</span>
                  </div>

                  {/* Title + chevron (chevron sits next to the title on mobile) */}
                  <div className="flex items-start justify-between gap-6 md:contents">
                    <div className="flex flex-col gap-1">
                      <h3 className="text-2xl font-semibold tracking-tight transition-[color,translate] duration-300 group-hover:text-accent motion-safe:group-hover:translate-x-1.5 motion-reduce:transition-none">
                        {role}
                      </h3>
                      <p className="text-text-secondary transition-[color,translate] duration-300 group-hover:text-foreground motion-safe:group-hover:translate-x-1.5 motion-reduce:transition-none">{job.company}</p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-text-secondary transition-[color,border-color,rotate] duration-300 group-hover:border-accent group-hover:text-accent group-open:rotate-180 motion-reduce:transition-none"
                    >
                      <FiChevronDown />
                    </span>
                  </div>
                </summary>

                <ul className={`flex max-w-2xl flex-col gap-2 pt-5 ${CONTENT_OFFSET} md:max-w-[calc(42rem+220px+3rem)]`}>
                  {highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3 leading-relaxed text-foreground/85"
                    >
                      <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </details>

              {/* Always visible: recruiters (and ATS-minded readers) scan for keywords */}
              <ul className={`flex flex-wrap gap-2 ${CONTENT_OFFSET}`} aria-label={common.techStack}>
                {job.stack.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </section>
  );
};
