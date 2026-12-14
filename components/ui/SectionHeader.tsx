interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
}

export const SectionHeader = ({
  index,
  label,
  title,
  description,
}: SectionHeaderProps) => {
  return (
    <header className="flex flex-col gap-4">
      <div className="flex items-center gap-4 font-mono text-xs tracking-wider text-accent">
        <span>{index}</span>
        <span aria-hidden="true" className="h-px w-12 bg-accent/40" />
        <span>{label.toUpperCase()}</span>
      </div>

      <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
        {title}
        <span className="text-accent">.</span>
      </h2>

      {description && (
        <p className="max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
          {description}
        </p>
      )}
    </header>
  );
};
