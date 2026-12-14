"use client";

import { useEffect, useId, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

interface MobileMenuProps {
  items: { href: string; label: string }[];
  openLabel: string;
  closeLabel: string;
}

export const MobileMenu = ({ items, openLabel, closeLabel }: MobileMenuProps) => {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  // While open: close with Escape, and lock the page scroll behind the panel.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((v) => !v)}
        className="flex size-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-accent hover:text-accent"
      >
        {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
      </button>

      {/* Full-height panel under the sticky header.
          (absolute, not fixed: the header's backdrop-filter makes it the containing block) */}
      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100svh-4rem)] overflow-y-auto bg-background"
      >
        <ul className="mx-auto flex max-w-300 flex-col px-6 py-4">
          {items.map(({ href, label }, i) => (
            <li key={href} className="border-b border-border/60 last:border-0">
              <a
                href={href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 py-4 text-2xl font-semibold tracking-tight transition-colors hover:text-accent"
              >
                <span className="font-mono text-xs font-normal text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
