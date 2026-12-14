import { SectionHeader } from "@/components/ui/SectionHeader";
import { getDictionary } from "@/i18n/getDictionary";
import { FeaturedProject } from "./FeaturedProject";
import { ProjectCard } from "./ProjectCard";
import { CHALLENGES, PROJECTS } from "./projects.data";

export const Projects = async () => {
  const { projects: t, common } = await getDictionary();

  return (
    <section id="projects" className="flex flex-col gap-14 py-(--section-spacing)">
      <SectionHeader
        index="02"
        label={t.label}
        title={t.title}
        description={t.description}
      />

      <FeaturedProject />

      <ul className="grid gap-6 md:grid-cols-2">
        {PROJECTS.map((project, i) => (
          <li key={project.id}>
            <ProjectCard project={project} text={t.items[project.id]} labels={common} index={i} />
          </li>
        ))}
      </ul>

      {/* Frontend Mentor */}
      <div className="flex flex-col gap-8 pt-6">
        <div className="flex flex-col gap-2">
          <h3 className="text-2xl font-semibold tracking-tight">
            {t.challenges.title}<span className="text-accent">.</span>
          </h3>
          <p className="max-w-xl text-text-secondary">{t.challenges.description}</p>
        </div>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CHALLENGES.map((project, i) => (
            <li key={project.id}>
              <ProjectCard
                project={project}
                text={t.challenges.items[project.id]}
                labels={common}
                index={i}
                compact
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
