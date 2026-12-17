export const Tag = ({ children }: { children: React.ReactNode }) => {
  return (
    <li className="rounded-full border border-border px-3 py-1 font-mono text-xs text-text-secondary transition-[color,border-color,background-color,translate] duration-200 hover:border-accent/60 hover:bg-accent/10 hover:text-foreground motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none">
      {children}
    </li>
  );
};
