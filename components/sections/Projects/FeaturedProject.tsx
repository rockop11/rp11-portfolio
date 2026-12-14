import { FiArrowUpRight, FiGithub, FiPackage } from "react-icons/fi";
import { Tag } from "@/components/ui/Tag";
import { getDictionary } from "@/i18n/getDictionary";
import { FEATURED_PROJECT as P } from "./projects.data";

/* Tiny hand-rolled syntax colors, so the snippet matches the palette. */
const k = "text-[#c792ea]"; // keyword
const f = "text-accent"; // function
const s = "text-[#f0c674]"; // string
const c = "text-text-secondary/60"; // comment

const CodeWindow = () => (
  <div className="overflow-hidden rounded-xl border border-border bg-background font-mono text-[13px] leading-relaxed shadow-2xl shadow-black/40">
    <div className="flex items-center gap-2 border-b border-border px-4 py-3">
      <span className="size-2.5 rounded-full bg-border" />
      <span className="size-2.5 rounded-full bg-border" />
      <span className="size-2.5 rounded-full bg-border" />
      <span className="ml-3 text-xs text-text-secondary">index.ts</span>
    </div>

    <pre className="overflow-x-auto p-5 max-sm:text-xs">
      <code>
        <span className={c}>$ npm install {P.packageName}</span>
        {"\n\n"}
        <span className={k}>import</span> {"{ "}generateUUID, generateNanoId, generateCustomId{" }"}{"\n"}
        {"  "}<span className={k}>from</span> <span className={s}>&quot;{P.packageName}&quot;</span>;{"\n\n"}
        <span className={f}>generateUUID</span>();{"\n"}
        <span className={c}>{"// → \"550e8400-e29b-41d4-a716-446655440000\""}</span>{"\n\n"}
        <span className={f}>generateNanoId</span>(<span className={s}>16</span>);{"\n"}
        <span className={c}>{"// → \"f90sA2m1zH8KQcP0\""}</span>{"\n\n"}
        <span className={f}>generateCustomId</span>({"{ "}prefix: <span className={s}>&quot;user&quot;</span>, length: <span className={s}>8</span>{" }"});{"\n"}
        <span className={c}>{"// → \"user-A1b2C3d4\""}</span>
      </code>
    </pre>
  </div>
);

export const FeaturedProject = async () => {
  const { projects, common } = await getDictionary();
  const t = projects.featured;

  return (
    <article className="relative overflow-hidden rounded-3xl border border-accent/30 bg-surface p-6 sm:p-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -bottom-32 size-96 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/40 px-3 py-1 font-mono text-xs tracking-wider text-accent">
            <FiPackage aria-hidden="true" /> {t.badge.toUpperCase()}
          </span>

          <div className="flex flex-col gap-3">
            <h3 className="break-all font-mono text-2xl font-semibold tracking-tight sm:text-4xl sm:break-normal">
              {P.title}
            </h3>
            <p className="leading-relaxed text-text-secondary">{t.description}</p>
          </div>

          <ul className="flex flex-col gap-2">
            {t.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-foreground/85">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                {h}
              </li>
            ))}
          </ul>

          <ul className="flex flex-wrap gap-2" aria-label={common.techStack}>
            {P.stack.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={P.npmUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3 font-semibold text-background transition-all hover:gap-4 hover:bg-accent-hover"
            >
              {t.npmCta} <FiArrowUpRight aria-hidden="true" className="size-5" />
            </a>
            <a
              href={P.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-text-secondary transition-colors hover:border-foreground/40 hover:text-foreground"
            >
              <FiGithub aria-hidden="true" /> {common.source}
            </a>
          </div>
        </div>

        <CodeWindow />
      </div>
    </article>
  );
};
