import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getDictionary, getLocale } from "@/i18n/getDictionary";
import { LOCALES } from "@/i18n/config";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Pre-render /en and /es at build time (required by Cache Components for root params).
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

/**
 * Absolute base for canonical/hreflang/OG URLs.
 * Priority: NEXT_PUBLIC_SITE_URL (set it if you add a custom domain) →
 * Vercel's production URL (provided automatically on Vercel) → localhost.
 */
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export async function generateMetadata(): Promise<Metadata> {
  const [locale, { meta }] = await Promise.all([getLocale(), getDictionary()]);
  const ogImage = { url: `/og/${locale}.png`, width: 1200, height: 630, alt: meta.ogImageAlt };

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: meta.title,
      template: "%s | Rodrigo Ponce",
    },
    description: meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...Object.fromEntries(LOCALES.map((l) => [l, `/${l}`])),
        "x-default": "/",
      },
    },
    // Preview card for LinkedIn, WhatsApp, Slack, etc.
    openGraph: {
      type: "website",
      url: `/${locale}`,
      siteName: "Rodrigo Ponce",
      title: meta.title,
      description: meta.description,
      locale: meta.ogLocale,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [ogImage],
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
