import { About, Contact, Experience, Footer, Hero, Navbar, Projects } from "@/components";
import { getLocale } from "@/i18n/getDictionary";

export default async function Home() {
  const locale = await getLocale();

  return (
    <main className="flex min-h-screen flex-col items-center bg-background text-foreground">
      <Navbar />

      {/* key={locale}: remounts on language change so the content fades in */}
      <div key={locale} className="flex w-full max-w-300 flex-1 flex-col px-6 motion-safe:animate-fade-in">
        <Hero />
        <Experience />
        <Projects />
        <About />
        <Contact />
      </div>

      <Footer />
    </main>
  );
}
