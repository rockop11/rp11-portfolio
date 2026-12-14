import { FiArrowUpRight } from "react-icons/fi";
import { getDictionary, getLocale } from "@/i18n/getDictionary";

export default async function NotFound() {
  const [locale, { notFound: t }] = await Promise.all([getLocale(), getDictionary()]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-center text-foreground">
      <span className="hero-mark font-bold leading-none" style={{ fontSize: "clamp(8rem, 25vw, 16rem)" }}>
        404
      </span>
      <h1 className="text-3xl font-bold tracking-tight">
        {t.title}
        <span className="text-accent">.</span>
      </h1>
      <a
        href={`/${locale}`}
        className="inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3 font-semibold text-background transition-colors hover:bg-accent-hover"
      >
        {t.cta} <FiArrowUpRight aria-hidden="true" className="size-5" />
      </a>
    </main>
  );
}
