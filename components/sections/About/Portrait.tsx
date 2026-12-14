import Image from "next/image";
import photo from "@/public/rodrigo-ponce.jpg";

interface PortraitProps {
  alt: string;
  caption: string;
}

/**
 * Circular portrait with a slowly orbiting dashed ring.
 * Grayscale + lime tint on devices with hover; full color on hover / on touch screens.
 */
export const Portrait = ({ alt, caption }: PortraitProps) => {
  return (
    <figure className="group flex w-fit flex-col items-center gap-5">
      <div className="relative size-56 sm:size-64">
        {/* Glow */}
        <div
          aria-hidden="true"
          className="absolute inset-6 rounded-full bg-accent/20 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
        />

        {/* Orbiting ring + dot */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="absolute inset-0 size-full text-accent motion-safe:animate-[spin_40s_linear_infinite]"
        >
          <circle cx="50" cy="50" r="49" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="0.4" strokeDasharray="1.5 2.5" />
          <circle cx="50" cy="1" r="1.6" fill="currentColor" />
        </svg>

        {/* Photo (the source has black corners, so the circular crop is slightly inset) */}
        <div className="absolute inset-4 overflow-hidden rounded-full border border-border bg-surface">
          <Image
            src={photo}
            alt={alt}
            placeholder="blur"
            sizes="(min-width: 640px) 224px, 192px"
            className="size-full scale-[1.04] object-cover transition-[filter] duration-500 [@media(hover:hover)]:grayscale [@media(hover:hover)]:group-hover:grayscale-0"
          />
          {/* Lime tint that fades out on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-accent opacity-0 mix-blend-color transition-opacity duration-500 [@media(hover:hover)]:opacity-25 [@media(hover:hover)]:group-hover:opacity-0"
          />
        </div>
      </div>

      <figcaption className="flex items-center gap-2 font-mono text-xs tracking-wider text-text-secondary">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
        {caption.toUpperCase()}
      </figcaption>
    </figure>
  );
};
