import Image from "next/image";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { Tag } from "@/components/ui/Tag";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Challenge, Project, ProjectText } from "./projects.data";

interface ProjectCardProps {
  project: Project | Challenge;
  text: ProjectText;
  labels: Dictionary["common"];
  index: number;
  compact?: boolean;
}

export const ProjectCard = ({ project, text, labels, index, compact = false }: ProjectCardProps) => {
  const { title, stack, image, liveUrl, repoUrl } = project;
  const { description, highlights } = text;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-accent/50">
      {/* Screenshot */}
      {image && (
        <a
          href={liveUrl ?? repoUrl}
          target="_blank"
          rel="noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className="relative block aspect-16/10 overflow-hidden border-b border-border bg-background"
        >
          <Image
            src={image}
            alt=""
            placeholder="blur"
            sizes={compact ? "(min-width: 1024px) 380px, 100vw" : "(min-width: 768px) 580px, 100vw"}
            className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="pointer-events-none absolute inset-0 bg-linear-to-t from-surface/60 to-transparent" />
        </a>
      )}

      <div className={`flex flex-1 flex-col gap-5 ${compact ? "p-6" : "p-8"}`}>
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className={`${compact ? "text-lg" : "text-2xl"} font-semibold tracking-tight`}>
            {title}
          </h3>
          <p className="leading-relaxed text-text-secondary">{description}</p>
        </div>

        {highlights && (
          <ul className="flex flex-col gap-2 text-sm">
            {highlights.map((h) => (
              <li key={h} className="flex gap-3 text-foreground/80">
                <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                {h}
              </li>
            ))}
          </ul>
        )}

        <ul className="mt-auto flex flex-wrap gap-2" aria-label={labels.techStack}>
          {stack.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </ul>

        <div className="flex items-center gap-6 border-t border-border pt-4 text-sm">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-accent transition-colors hover:text-accent-hover"
            >
              {labels.liveDemo} <FiArrowUpRight aria-hidden="true" />
              <span className="sr-only">— {title}</span>
            </a>
          )}
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-text-secondary transition-colors hover:text-foreground"
            >
              <FiGithub aria-hidden="true" /> {labels.source}
              <span className="sr-only">— {title}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
