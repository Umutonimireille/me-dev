import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
// Browser-only effects (cursor, particles, chatbot) are bundled in this
// client component which owns the ssr:false dynamic imports.
import { ClientEffects } from "@/components/ui/ClientEffects";

export default function Home() {
  return (
    // cursor-none hides the OS cursor so the custom two-part cursor takes over
    <div className="cursor-none">
      <ClientEffects />

      <Navbar />

      <main className="flex-1">
        <Hero />

        <div
          aria-hidden
          className="h-px w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(99,102,241,0.3), transparent)",
          }}
        />

        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
