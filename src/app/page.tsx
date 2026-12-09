import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Labs } from "@/components/Labs";
import { Experience } from "@/components/Experience";
import { EarlierWork } from "@/components/EarlierWork";
import { Skills } from "@/components/Skills";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="dot-grid flex flex-1 flex-col">
      <a
        href="#main"
        className="sr-only rounded-lg bg-accent px-4 py-2 font-medium text-accent-ink focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-20"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" className="flex-1">
        <Hero />
        <About />
        <Labs />
        <Experience />
        <EarlierWork />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
