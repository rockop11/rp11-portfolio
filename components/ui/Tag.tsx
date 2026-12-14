export const Tag = ({ children }: { children: React.ReactNode }) => {
  return (
    <li className="rounded-full border border-border px-3 py-1 font-mono text-xs text-text-secondary">
      {children}
    </li>
  );
};
