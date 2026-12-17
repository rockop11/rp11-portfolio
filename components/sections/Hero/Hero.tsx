import { FiArrowUpRight } from "react-icons/fi";
import { getDictionary } from "@/i18n/getDictionary";
import { STACK } from "./hero.data";
import { Availability } from "./Availability";
import { HeroMark } from "./HeroMark";

export const Hero = async () => {
  const { hero } = await getDictionary();

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-4rem)] w-full items-center overflow-hidden py-20"
    >
      {/* Background visual */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 select-none lg:block"
      >
        <HeroMark />
      </div>

      <div className="relative z-10 flex w-full flex-col gap-10">

        {/* Availability */}
        <Availability label={hero.availability} />

        {/* Introduction */}
        <div className="flex max-w-4xl flex-col gap-4">
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-8xl">
            Rodrigo{" "}
            <span className="text-accent">Ponce.</span>
          </h1>

          <h2 className="text-3xl font-medium tracking-tight text-text-secondary sm:text-4xl lg:text-5xl">
            {hero.role}
          </h2>

          <p className="mt-3 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {hero.description}
          </p>
        </div>

        {/* CTA */}
        <div>
          <a
            href="#projects"
            className="inline-flex items-center gap-4 rounded-full bg-accent px-7 py-4 font-semibold text-background transition-all hover:bg-accent-hover hover:gap-6"
          >
            {hero.cta}
            <FiArrowUpRight aria-hidden="true" className="size-5" />
          </a>
        </div>

        {/* Stack */}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-6">
          {STACK.map((technology) => (
            <span
              key={technology}
              className="font-mono text-sm text-text-secondary"
            >
              {technology}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
};
